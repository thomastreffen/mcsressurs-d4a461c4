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
  IF _company_id IS NULL OR NOT public.is_company_member(_auth_user_id, _company_id) THEN RETURN false; END IF;
  RETURN public.check_permission_v2_company(_auth_user_id, m.permission_key, _company_id);
END $$;

CREATE OR REPLACE FUNCTION public.can_access_order_company(_uid uuid, _company_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT _uid IS NOT NULL AND (public.is_global_superadmin(_uid)
    OR (public.is_company_member(_uid, _company_id)
        AND (public.has_app_module_access(_uid, 'orders', _company_id) OR public.has_role(_uid, 'admin'))))
$$;
REVOKE EXECUTE ON FUNCTION public.can_access_order_company(uuid,uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.can_access_order_company(uuid,uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public._access_matrix(_account uuid DEFAULT NULL)
RETURNS TABLE(user_account_id uuid, auth_user_id uuid, company_id uuid, module_key text, allowed boolean, source text, server_allowed boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE r record; m record; ov text; rl boolean; src text; ok boolean;
BEGIN
  FOR r IN SELECT ua.id aid, ua.auth_user_id uid, um.company_id cid FROM public.user_accounts ua
           JOIN public.user_memberships um ON um.user_id = ua.auth_user_id AND um.is_active
           WHERE ua.is_active AND ua.auth_user_id IS NOT NULL AND (_account IS NULL OR ua.id = _account) LOOP
    FOR m IN SELECT * FROM public.app_modules WHERE status = 'active' ORDER BY key LOOP
      ov := NULL; rl := NULL;
      IF public.is_global_superadmin(r.uid) THEN src := 'superadmin'; ok := true;
      ELSIF EXISTS (SELECT 1 FROM public.module_settings s WHERE s.module_key = m.key AND s.is_enabled = false) THEN src := 'global_off'; ok := false;
      ELSIF m.company_module IS NOT NULL AND NOT public.has_company_access(r.uid, r.cid, m.company_module, 'view') THEN src := 'company_blocked'; ok := false;
      ELSIF m.self_service OR m.permission_key IS NULL THEN src := 'self_service'; ok := true;
      ELSE
        SELECT o.mode INTO ov FROM public.user_permission_overrides_v2 o
         WHERE o.user_account_id = r.aid AND o.permission_key = m.permission_key
           AND (o.scope_company_id IS NULL OR o.scope_company_id = r.cid)
         ORDER BY (o.scope_company_id IS NOT NULL) DESC, (o.mode = 'deny') DESC LIMIT 1;
        IF ov = 'deny' THEN src := 'personal_deny'; ok := false;
        ELSIF ov = 'allow' THEN src := 'personal_allow'; ok := true;
        ELSE
          SELECT bool_or(rp.allowed) INTO rl FROM public.user_roles_v2 urv JOIN public.role_permissions rp ON rp.role_id = urv.role_id
           WHERE urv.user_account_id = r.aid AND rp.permission_key = m.permission_key
             AND (urv.scope_company_id IS NULL OR urv.scope_company_id = r.cid);
          IF rl THEN src := 'role'; ok := true;
          ELSIF public.has_role(r.uid, 'admin') THEN src := 'legacy_admin'; ok := true;
          ELSE src := 'none'; ok := false; END IF;
        END IF;
      END IF;
      user_account_id := r.aid; auth_user_id := r.uid; company_id := r.cid; module_key := m.key;
      allowed := ok; source := src; server_allowed := public.has_app_module_access(r.uid, m.key, r.cid);
      RETURN NEXT;
    END LOOP;
  END LOOP;
END $$;
REVOKE EXECUTE ON FUNCTION public._access_matrix(uuid) FROM public, anon, authenticated;

CREATE OR REPLACE FUNCTION public.admin_effective_module_access(_account uuid)
RETURNS TABLE(company_id uuid, module_key text, allowed boolean, source text, server_allowed boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE me uuid := auth.uid(); sa boolean;
BEGIN
  IF me IS NULL THEN RAISE EXCEPTION 'not_authenticated' USING ERRCODE = '42501'; END IF;
  sa := public.is_global_superadmin(me);
  IF NOT sa AND NOT public.check_permission_v2(me, 'admin.manage_users') THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY SELECT x.company_id, x.module_key, x.allowed, x.source, x.server_allowed
    FROM public._access_matrix(_account) x
   WHERE sa OR public.is_company_member(me, x.company_id);
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_effective_module_access(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.admin_effective_module_access(uuid) TO authenticated, service_role;

CREATE TABLE public.access_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  taken_at timestamptz NOT NULL DEFAULT now(),
  taken_by uuid,
  rows jsonb NOT NULL
);
GRANT SELECT ON public.access_snapshots TO authenticated;
GRANT ALL ON public.access_snapshots TO service_role;
ALTER TABLE public.access_snapshots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Superadmins read access snapshots" ON public.access_snapshots FOR SELECT TO authenticated USING (public.is_global_superadmin(auth.uid()));

CREATE OR REPLACE FUNCTION public.take_access_snapshot(_label text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE nid uuid;
BEGIN
  IF auth.uid() IS NOT NULL AND NOT public.is_global_superadmin(auth.uid()) THEN RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501'; END IF;
  INSERT INTO public.access_snapshots(label, taken_by, rows)
  SELECT _label, auth.uid(), coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb) FROM public._access_matrix(NULL) x
  RETURNING id INTO nid;
  RETURN nid;
END $$;
REVOKE EXECUTE ON FUNCTION public.take_access_snapshot(text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.take_access_snapshot(text) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.access_snapshot_diff(_before uuid, _after uuid)
RETURNS TABLE(user_account_id uuid, company_id uuid, module_key text, before_allowed boolean, after_allowed boolean, before_source text, after_source text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NOT NULL AND NOT public.is_global_superadmin(auth.uid()) THEN RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501'; END IF;
  RETURN QUERY
  WITH b AS (SELECT (e->>'user_account_id')::uuid a, (e->>'company_id')::uuid c, e->>'module_key' k, (e->>'allowed')::boolean ok, e->>'source' s FROM public.access_snapshots, jsonb_array_elements(rows) e WHERE id = _before),
       f AS (SELECT (e->>'user_account_id')::uuid a, (e->>'company_id')::uuid c, e->>'module_key' k, (e->>'allowed')::boolean ok, e->>'source' s FROM public.access_snapshots, jsonb_array_elements(rows) e WHERE id = _after)
  SELECT coalesce(b.a,f.a), coalesce(b.c,f.c), coalesce(b.k,f.k), b.ok, f.ok, b.s, f.s
    FROM b FULL JOIN f ON b.a = f.a AND b.c = f.c AND b.k = f.k
   WHERE b.ok IS DISTINCT FROM f.ok OR b.s IS DISTINCT FROM f.s;
END $$;
REVOKE EXECUTE ON FUNCTION public.access_snapshot_diff(uuid,uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.access_snapshot_diff(uuid,uuid) TO authenticated, service_role;

SELECT public.take_access_snapshot('baseline 2026-12-09 før selskapsavgrenset serversjekk');