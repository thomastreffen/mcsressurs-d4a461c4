-- NOT APPLIED. Candidate within existing memberships, role assignments and overrides.
-- This is a permission AND-guard, never a replacement for object/company/action RLS.
CREATE OR REPLACE FUNCTION public.department_permission_candidate(_uid uuid,_permission text,_company uuid,_department uuid)
RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE aid uuid; denied boolean; permitted boolean;
BEGIN
  IF _uid IS NULL OR _company IS NULL OR NOT EXISTS(SELECT 1 FROM public.user_accounts WHERE auth_user_id=_uid AND is_active) THEN RETURN false; END IF;
  IF public.is_global_superadmin(_uid) THEN RETURN true; END IF;
  SELECT id INTO aid FROM public.user_accounts WHERE auth_user_id=_uid AND is_active;
  IF NOT EXISTS (SELECT 1 FROM public.user_memberships WHERE user_id=_uid AND company_id=_company AND is_active) THEN RETURN false; END IF;
  IF _department IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.departments WHERE id=_department AND company_id=_company AND is_active) THEN RETURN false; END IF;
  SELECT bool_or(mode='deny'),bool_or(mode='allow') INTO denied,permitted FROM public.user_permission_overrides_v2
    WHERE user_account_id=aid AND permission_key=_permission
      AND (scope_company_id IS NULL OR scope_company_id=_company)
      AND (scope_department_id IS NULL OR scope_department_id=_department);
  IF denied THEN RETURN false; END IF;
  IF permitted THEN RETURN true; END IF;
  RETURN EXISTS(SELECT 1 FROM public.user_roles_v2 rv JOIN public.role_permissions rp ON rp.role_id=rv.role_id
    WHERE rv.user_account_id=aid AND rp.permission_key=_permission AND rp.allowed
      AND (rv.scope_company_id IS NULL OR rv.scope_company_id=_company)
      AND (rv.scope_department_id IS NULL OR rv.scope_department_id=_department))
    OR EXISTS(SELECT 1 FROM public.user_memberships m JOIN public.role_permissions rp ON rp.role_id=m.role_id
      WHERE m.user_id=_uid AND m.company_id=_company AND m.is_active
        AND (m.department_id IS NULL OR m.department_id=_department) AND rp.permission_key=_permission AND rp.allowed);
END $$;
REVOKE EXECUTE ON FUNCTION public.department_permission_candidate(uuid,text,uuid,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.department_permission_candidate(uuid,text,uuid,uuid) TO service_role;
-- Only isolated tests call the candidate. A future authoritative handler must resolve _uid and object metadata server-side.
-- Registered user_scopes also constrain data access, not permission grants; no automatic conversion of memberships into employment.
