CREATE OR REPLACE FUNCTION public.can_generate_offer_pdf(_calculation_id uuid, _preview boolean DEFAULT false)
RETURNS boolean LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.calculations c
    WHERE c.id = _calculation_id AND c.deleted_at IS NULL AND c.company_id IS NOT NULL
      AND auth.uid() IS NOT NULL
      AND public.has_company_access(auth.uid(), c.company_id, 'finance', CASE WHEN _preview THEN 'view' ELSE 'edit' END)
      AND NOT EXISTS (
        SELECT 1 FROM public.user_permission_overrides_v2 o
        JOIN public.user_accounts a ON a.id = o.user_account_id
        WHERE a.auth_user_id = auth.uid() AND a.is_active AND o.mode = 'deny'
          AND o.permission_key = CASE WHEN _preview THEN 'offers.view' ELSE 'offers.create' END
          AND (o.scope_company_id IS NULL OR o.scope_company_id = c.company_id)
          AND (o.scope_department_id IS NULL OR o.scope_department_id = c.department_id)
      )
      AND (public.check_permission_v2_company(auth.uid(), CASE WHEN _preview THEN 'offers.view' ELSE 'offers.create' END, c.company_id)
        OR public.legacy_admin_in_company(c.company_id))
  );
$$;
REVOKE ALL ON FUNCTION public.can_generate_offer_pdf(uuid,boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_generate_offer_pdf(uuid,boolean) TO authenticated, service_role;
COMMENT ON FUNCTION public.can_generate_offer_pdf(uuid,boolean) IS 'P0 PDF-only authorization: caller RLS, actual company, finance level and offer action; matching personal denial wins over legacy admin.';