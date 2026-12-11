-- Phase 3C: only read-only administration and role-specific anonymous SELECT guard.
DROP POLICY multi_recipient_external_visibility ON public.order_form_messages;
CREATE POLICY multi_recipient_external_visibility_anon ON public.order_form_messages AS RESTRICTIVE FOR SELECT TO anon
  USING (recipient_participant_ids IS NULL OR is_visible_to_customer);
CREATE POLICY multi_recipient_external_visibility_authenticated ON public.order_form_messages AS RESTRICTIVE FOR SELECT TO authenticated
  USING (recipient_participant_ids IS NULL OR is_visible_to_customer
    OR EXISTS (SELECT 1 FROM public.order_form_submissions s WHERE s.id=order_form_messages.submission_id AND public.user_has_company_access((SELECT auth.uid()),s.company_id))
    OR EXISTS (SELECT 1 FROM public.order_form_participants p WHERE p.submission_id=order_form_messages.submission_id AND p.user_id=(SELECT auth.uid()) AND p.is_active AND p.participant_type IN ('internal_user','technician')));
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM pg_policies WHERE roles && ARRAY['public','anon']::name[]
    AND (coalesce(qual,'')||coalesce(with_check,'')) ~ '\muser_has_company_access\(') THEN
    RAISE EXCEPTION 'anonymous_policy_still_uses_membership_helper';
  END IF;
END $$;
REVOKE EXECUTE ON FUNCTION public.user_has_company_access(uuid,uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.user_has_company_access(uuid,uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.admin_organization_inventory(_kind text, _offset integer DEFAULT 0)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE refs text; result jsonb;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_global_superadmin(auth.uid()) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE='42501';
  END IF;
  IF _kind NOT IN ('events','planning_projects','offers','documents','calculations','leads','order_form_submissions') OR _kind IS NULL OR _offset IS NULL OR _offset < 0 THEN
    RAISE EXCEPTION 'invalid_inventory_request' USING ERRCODE='22023';
  END IF;
  refs := CASE _kind
    WHEN 'events' THEN 'jsonb_build_array(jsonb_build_object(''kind'',''events'',''id'',t.parent_project_id),jsonb_build_object(''kind'',''planning_projects'',''id'',t.planning_project_id),jsonb_build_object(''kind'',''offers'',''id'',t.offer_id),jsonb_build_object(''kind'',''order_form_submissions'',''id'',t.source_order_form_id))'
    WHEN 'planning_projects' THEN 'jsonb_build_array(jsonb_build_object(''kind'',''events'',''id'',t.financial_project_id),jsonb_build_object(''kind'',''events'',''id'',t.linked_event_id))'
    WHEN 'offers' THEN 'jsonb_build_array(jsonb_build_object(''kind'',''calculations'',''id'',t.calculation_id),jsonb_build_object(''kind'',''leads'',''id'',t.lead_id))'
    WHEN 'calculations' THEN 'jsonb_build_array(jsonb_build_object(''kind'',''leads'',''id'',t.lead_id),jsonb_build_object(''kind'',''offers'',''id'',t.parent_offer_id))'
    WHEN 'documents' THEN 'jsonb_build_array(jsonb_build_object(''kind'',CASE t.entity_type WHEN ''event'' THEN ''events'' WHEN ''job'' THEN ''events'' WHEN ''project'' THEN ''events'' WHEN ''planning_project'' THEN ''planning_projects'' WHEN ''offer'' THEN ''offers'' WHEN ''calculation'' THEN ''calculations'' WHEN ''lead'' THEN ''leads'' ELSE ''unsupported'' END,''id'',t.entity_id))'
    WHEN 'order_form_submissions' THEN 'jsonb_build_array(jsonb_build_object(''kind'',''events'',''id'',t.linked_event_id),jsonb_build_object(''kind'',''events'',''id'',t.linked_project_id),jsonb_build_object(''kind'',''leads'',''id'',t.source_lead_id))'
    ELSE '''[]''::jsonb' END;
  EXECUTE format('SELECT jsonb_build_object(''total'',(SELECT count(*) FROM public.%1$I),''rows'',coalesce(jsonb_agg(r),''[]''::jsonb)) FROM (SELECT jsonb_build_object(''kind'',%2$L,''id'',t.id,''company_id'',t.company_id,''department_id'',to_jsonb(t)->>''department_id'',''resource_scope'',to_jsonb(t)->>''resource_scope'',''historical'',(to_jsonb(t)->>''deleted_at'') IS NOT NULL,''parents'',%3$s) r FROM public.%1$I t ORDER BY t.id LIMIT 100 OFFSET $1) q',_kind,_kind,refs)
    INTO result USING _offset;
  RETURN result;
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_organization_inventory(text,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_organization_inventory(text,integer) TO authenticated,service_role;

CREATE OR REPLACE FUNCTION public.admin_user_access_context(_account uuid)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE uid uuid; active boolean;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_global_superadmin(auth.uid()) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE='42501';
  END IF;
  SELECT a.auth_user_id,a.is_active INTO uid,active FROM public.user_accounts a WHERE a.id=_account;
  IF NOT FOUND THEN RAISE EXCEPTION 'account_not_found' USING ERRCODE='22023'; END IF;
  RETURN jsonb_build_object('account_active',active,'login_linked',uid IS NOT NULL,
    'memberships',coalesce((SELECT jsonb_agg(jsonb_build_object('company_id',m.company_id,'department_id',m.department_id,'active',m.is_active,'role',r.name)) FROM public.user_memberships m LEFT JOIN public.roles r ON r.id=m.role_id WHERE m.user_id=uid),'[]'::jsonb),
    'roles',coalesce((SELECT jsonb_agg(jsonb_build_object('role',r.name,'company_id',rv.scope_company_id,'department_id',rv.scope_department_id)) FROM public.user_roles_v2 rv JOIN public.roles r ON r.id=rv.role_id WHERE rv.user_account_id=_account),'[]'::jsonb),
    'scopes',coalesce((SELECT jsonb_agg(jsonb_build_object('company_id',s.company_id,'department_id',s.department_id)) FROM public.user_scopes s WHERE s.user_account_id=_account),'[]'::jsonb),
    'overrides',coalesce((SELECT jsonb_agg(jsonb_build_object('permission',o.permission_key,'mode',o.mode,'company_id',o.scope_company_id,'department_id',o.scope_department_id)) FROM public.user_permission_overrides_v2 o WHERE o.user_account_id=_account),'[]'::jsonb),
    'legacy_roles',coalesce((SELECT jsonb_agg(r.role::text) FROM public.user_roles r WHERE r.user_id=uid),'[]'::jsonb));
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_user_access_context(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_user_access_context(uuid) TO authenticated,service_role;
