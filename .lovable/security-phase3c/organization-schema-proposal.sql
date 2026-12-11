-- NOT APPLIED. Requires Thomas' explicit approval before a live migration.
-- Additive metadata only; no bulk updates, no RLS activation, no history movement.
ALTER TABLE public.order_form_submissions ADD COLUMN department_id uuid REFERENCES public.departments(id);
CREATE INDEX order_form_submissions_department_idx ON public.order_form_submissions(department_id);
DO $$ DECLARE t text; BEGIN
  FOREACH t IN ARRAY ARRAY['events','planning_projects','offers','documents','calculations','leads','order_form_submissions'] LOOP
    EXECUTE format('ALTER TABLE public.%I ADD COLUMN resource_scope text',t);
    EXECUTE format('COMMENT ON COLUMN public.%I.resource_scope IS %L',t,'Explicit company_shared/department/unresolved; legacy NULL is unresolved unless an existing department is present. Never infer history from current employment.');
  END LOOP;
END $$;

CREATE OR REPLACE FUNCTION public.validate_resource_organization()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE module_key text;
BEGIN
  IF TG_OP='UPDATE' AND NEW.resource_scope IS NOT DISTINCT FROM OLD.resource_scope AND NEW.company_id IS NOT DISTINCT FROM OLD.company_id AND NEW.department_id IS NOT DISTINCT FROM OLD.department_id THEN RETURN NEW; END IF;
  -- Legacy writes may remain unresolved; no silent shared default or historical backfill.
  IF NEW.resource_scope IS NULL AND NEW.department_id IS NULL THEN RETURN NEW; END IF;
  IF NEW.company_id IS NULL THEN RAISE EXCEPTION 'organization_company_required' USING ERRCODE='23514'; END IF;
  IF NEW.resource_scope IS NOT NULL AND NEW.resource_scope NOT IN ('company_shared','department','unresolved') THEN RAISE EXCEPTION 'organization_scope_invalid' USING ERRCODE='23514'; END IF;
  IF NEW.resource_scope IN ('company_shared','unresolved') AND NEW.department_id IS NOT NULL THEN RAISE EXCEPTION 'organization_department_conflict' USING ERRCODE='23514'; END IF;
  IF NEW.resource_scope='department' AND NEW.department_id IS NULL THEN RAISE EXCEPTION 'organization_department_required' USING ERRCODE='23514'; END IF;
  IF NEW.department_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM public.departments d WHERE d.id=NEW.department_id AND d.company_id=NEW.company_id AND d.is_active) THEN RAISE EXCEPTION 'organization_department_company_mismatch' USING ERRCODE='23514'; END IF;
  module_key:=CASE TG_TABLE_NAME WHEN 'events' THEN 'resource_plan' WHEN 'planning_projects' THEN 'planning' WHEN 'documents' THEN 'documents' ELSE 'finance' END;
  -- This trigger cannot widen existing object INSERT/UPDATE authorization.
  IF auth.uid() IS NULL OR NOT (public.is_global_superadmin(auth.uid()) OR
    (TG_TABLE_NAME <> 'order_form_submissions' AND public.has_company_access(auth.uid(),NEW.company_id,module_key,'edit'))) THEN
    RAISE EXCEPTION 'organization_override_forbidden' USING ERRCODE='42501';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.validate_resource_organization() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.validate_resource_organization() TO service_role;
DO $$ DECLARE t text; BEGIN
  FOREACH t IN ARRAY ARRAY['events','planning_projects','offers','documents','calculations','leads','order_form_submissions'] LOOP
    EXECUTE format('CREATE TRIGGER validate_resource_organization BEFORE INSERT OR UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.validate_resource_organization()',t);
  END LOOP;
END $$;
-- Orders: scope overrides are initially global-admin-only; expand only after approved order edit-permission mapping.
-- No department access policy is installed. Unresolved rows keep current RLS until data and impact are approved.
