CREATE TABLE public.app_modules (
  key text PRIMARY KEY,
  label text NOT NULL,
  permission_key text,
  company_module text,
  self_service boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','retired')),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.app_modules TO authenticated;
GRANT ALL ON public.app_modules TO service_role;
ALTER TABLE public.app_modules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Signed-in users read module register" ON public.app_modules FOR SELECT TO authenticated USING (true);

INSERT INTO public.app_modules(key,label,permission_key,company_module,self_service,status) VALUES
('overview','Hjem','module.overview',NULL,false,'active'),
('planning','Planlegging',NULL,'planning',true,'active'),
('projects','Prosjekter','module.projects',NULL,false,'active'),
('resource_plan','Ressursplan','module.resource_plan','resource_plan',false,'active'),
('absence','Fravær','module.absence',NULL,false,'active'),
('invoice_basis','Fakturagrunnlag','module.invoice_basis','finance',false,'active'),
('orders','Bestillinger','module.orders',NULL,false,'active'),
('fag','Fagstøtte','module.fag',NULL,false,'active'),
('hms','HMS & HR','module.hms','hms',false,'active'),
('sales','Salg','module.sales','finance',false,'active'),
('customers','Kunder','module.customers','customers',false,'active'),
('management','Lederoversikt','module.management','finance',false,'active'),
('inbox','Postkontoret','module.inbox',NULL,false,'active'),
('self_service','Egne HMS-sider',NULL,NULL,true,'active'),
('products','Produkter (fjernet)','module.products',NULL,false,'retired'),
('purchasing','Innkjøp (fjernet)','module.purchasing',NULL,false,'retired');

CREATE OR REPLACE FUNCTION public.has_app_module_access(_auth_user_id uuid, _module text, _company_id uuid)
RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE m public.app_modules%ROWTYPE;
BEGIN
  IF _auth_user_id IS NULL THEN RETURN false; END IF;
  SELECT * INTO m FROM public.app_modules WHERE key = _module AND status = 'active';
  IF NOT FOUND THEN RETURN false; END IF;
  IF public.is_global_superadmin(_auth_user_id) THEN RETURN true; END IF;
  IF m.company_module IS NOT NULL THEN
    IF _company_id IS NULL OR NOT public.has_company_access(_auth_user_id, _company_id, m.company_module, 'view') THEN RETURN false; END IF;
  END IF;
  IF m.self_service OR m.permission_key IS NULL THEN RETURN true; END IF;
  RETURN public.check_permission_v2_company(_auth_user_id, m.permission_key, _company_id);
END $$;
REVOKE EXECUTE ON FUNCTION public.has_app_module_access(uuid,text,uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_app_module_access(uuid,text,uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.audit_access_change()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE actor uuid;
BEGIN
  SELECT id INTO actor FROM public.user_accounts WHERE auth_user_id = auth.uid() LIMIT 1;
  INSERT INTO public.audit_log(actor_user_account_id, action, target_type, target_id, metadata)
  VALUES (actor, 'access_' || lower(TG_OP), TG_TABLE_NAME,
    COALESCE(CASE WHEN TG_OP='DELETE' THEN OLD.id ELSE NEW.id END::text, ''),
    jsonb_build_object('old', CASE WHEN TG_OP<>'INSERT' THEN to_jsonb(OLD) END,
                       'new', CASE WHEN TG_OP<>'DELETE' THEN to_jsonb(NEW) END,
                       'auth_uid', auth.uid()));
  RETURN NULL;
END $$;
REVOKE EXECUTE ON FUNCTION public.audit_access_change() FROM public, anon, authenticated;

CREATE TRIGGER trg_audit_permission_overrides_v2 AFTER INSERT OR UPDATE OR DELETE ON public.user_permission_overrides_v2 FOR EACH ROW EXECUTE FUNCTION public.audit_access_change();
CREATE TRIGGER trg_audit_user_roles_v2 AFTER INSERT OR UPDATE OR DELETE ON public.user_roles_v2 FOR EACH ROW EXECUTE FUNCTION public.audit_access_change();
CREATE TRIGGER trg_audit_role_permissions AFTER INSERT OR UPDATE OR DELETE ON public.role_permissions FOR EACH ROW EXECUTE FUNCTION public.audit_access_change();