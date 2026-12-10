CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

CREATE TABLE public.customer_portal_invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES public.internal_companies(id),
  customer_id uuid NOT NULL REFERENCES public.customers(id),
  email text NOT NULL,
  full_name text,
  portal_role text NOT NULL DEFAULT 'customer_user' CHECK (portal_role IN ('customer_admin','customer_user','customer_finance')),
  project_ids uuid[] NOT NULL DEFAULT '{}',
  token_hash text NOT NULL UNIQUE,
  invited_by uuid NOT NULL,
  expires_at timestamptz NOT NULL,
  delivery_status text NOT NULL DEFAULT 'pending' CHECK (delivery_status IN ('pending','accepted_by_provider','failed','unavailable')),
  accepted_at timestamptz,
  accepted_by uuid,
  revoked_at timestamptz,
  revoked_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX customer_portal_invitations_company_idx ON public.customer_portal_invitations (company_id, created_at DESC);
CREATE INDEX customer_portal_invitations_customer_idx ON public.customer_portal_invitations (customer_id);
ALTER TABLE public.customer_portal_invitations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Company admins read invitations" ON public.customer_portal_invitations
  FOR SELECT TO authenticated
  USING ((select public.is_global_superadmin((select auth.uid()))) OR public.legacy_admin_in_company(company_id));
REVOKE ALL ON public.customer_portal_invitations FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.customer_portal_invitations FROM authenticated;
-- token_hash is never readable by clients
REVOKE SELECT (token_hash) ON public.customer_portal_invitations FROM authenticated;

CREATE OR REPLACE FUNCTION public.create_portal_invitation(_customer_id uuid, _email text, _full_name text, _portal_role text, _project_ids uuid[])
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, extensions AS $$
DECLARE
  _uid uuid := auth.uid();
  _company uuid;
  _norm text := lower(btrim(coalesce(_email,'')));
  _token text;
  _id uuid;
  _bad int;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'unauthorized' USING ERRCODE = '42501'; END IF;
  IF _norm !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR length(_norm) > 254 THEN RAISE EXCEPTION 'invalid_email' USING ERRCODE = '22023'; END IF;
  IF coalesce(_portal_role,'customer_user') NOT IN ('customer_admin','customer_user','customer_finance') THEN RAISE EXCEPTION 'invalid_role' USING ERRCODE = '22023'; END IF;
  IF coalesce(array_length(_project_ids,1),0) > 50 THEN RAISE EXCEPTION 'too_many_projects' USING ERRCODE = '22023'; END IF;
  SELECT company_id INTO _company FROM customers WHERE id = _customer_id AND deleted_at IS NULL;
  IF _company IS NULL THEN RAISE EXCEPTION 'customer_not_found' USING ERRCODE = '42501'; END IF;
  IF NOT (public.is_global_superadmin(_uid) OR public.legacy_admin_in_company(_company)) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;
  SELECT count(*) INTO _bad FROM unnest(coalesce(_project_ids,'{}')) p(id)
    WHERE NOT EXISTS (SELECT 1 FROM events e WHERE e.id = p.id AND e.deleted_at IS NULL AND e.company_id = _company AND e.customer_id = _customer_id);
  IF _bad > 0 THEN RAISE EXCEPTION 'project_not_bound_to_customer' USING ERRCODE = '42501'; END IF;
  IF EXISTS (SELECT 1 FROM customer_portal_users u WHERE lower(u.email) = _norm AND u.customer_id IS DISTINCT FROM _customer_id) THEN
    RAISE EXCEPTION 'email_bound_to_other_customer' USING ERRCODE = '42501';
  END IF;
  -- one live invitation per customer+email: revoke older ones
  UPDATE customer_portal_invitations SET revoked_at = now(), revoked_by = _uid
    WHERE customer_id = _customer_id AND email = _norm AND accepted_at IS NULL AND revoked_at IS NULL;
  _token := encode(extensions.gen_random_bytes(32), 'hex');
  INSERT INTO customer_portal_invitations (company_id, customer_id, email, full_name, portal_role, project_ids, token_hash, invited_by, expires_at)
  VALUES (_company, _customer_id, _norm, nullif(btrim(_full_name),''), coalesce(_portal_role,'customer_user'), coalesce(_project_ids,'{}'),
          encode(extensions.digest(_token,'sha256'),'hex'), _uid, now() + interval '72 hours')
  RETURNING id INTO _id;
  INSERT INTO audit_log (user_id, action, entity_type, entity_id, details)
  VALUES (_uid, 'portal_invitation_created', 'customer_portal_invitation', _id, jsonb_build_object('company_id', _company, 'customer_id', _customer_id, 'project_count', coalesce(array_length(_project_ids,1),0)));
  RETURN jsonb_build_object('invitation_id', _id, 'token', _token, 'email', _norm);
END $$;
REVOKE ALL ON FUNCTION public.create_portal_invitation(uuid,text,text,text,uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_portal_invitation(uuid,text,text,text,uuid[]) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.set_portal_invitation_delivery(_invitation_id uuid, _status text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF _status NOT IN ('accepted_by_provider','failed','unavailable') THEN RAISE EXCEPTION 'invalid_status'; END IF;
  UPDATE customer_portal_invitations SET delivery_status = _status WHERE id = _invitation_id;
END $$;
REVOKE ALL ON FUNCTION public.set_portal_invitation_delivery(uuid,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.set_portal_invitation_delivery(uuid,text) TO service_role;

CREATE OR REPLACE FUNCTION public.revoke_portal_invitation(_invitation_id uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _uid uuid := auth.uid(); _company uuid;
BEGIN
  SELECT company_id INTO _company FROM customer_portal_invitations WHERE id = _invitation_id;
  IF _company IS NULL OR NOT (public.is_global_superadmin(_uid) OR public.legacy_admin_in_company(_company)) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;
  UPDATE customer_portal_invitations SET revoked_at = now(), revoked_by = _uid WHERE id = _invitation_id AND accepted_at IS NULL AND revoked_at IS NULL;
  INSERT INTO audit_log (user_id, action, entity_type, entity_id, details) VALUES (_uid, 'portal_invitation_revoked', 'customer_portal_invitation', _invitation_id, '{}'::jsonb);
  RETURN FOUND;
END $$;
REVOKE ALL ON FUNCTION public.revoke_portal_invitation(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.revoke_portal_invitation(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.accept_portal_invitation(_token text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, extensions AS $$
DECLARE
  _uid uuid := auth.uid();
  _inv customer_portal_invitations%ROWTYPE;
  _email text;
  _confirmed timestamptz;
  _pu uuid;
BEGIN
  IF _uid IS NULL THEN RAISE EXCEPTION 'unauthorized' USING ERRCODE = '42501'; END IF;
  IF _token IS NULL OR _token !~ '^[a-f0-9]{64}$' THEN RAISE EXCEPTION 'invalid_invitation' USING ERRCODE = '42501'; END IF;
  SELECT * INTO _inv FROM customer_portal_invitations WHERE token_hash = encode(extensions.digest(_token,'sha256'),'hex') FOR UPDATE;
  IF NOT FOUND OR _inv.revoked_at IS NOT NULL OR _inv.accepted_at IS NOT NULL OR _inv.expires_at <= now() THEN
    RAISE EXCEPTION 'invalid_invitation' USING ERRCODE = '42501';
  END IF;
  SELECT lower(email), email_confirmed_at INTO _email, _confirmed FROM auth.users WHERE id = _uid;
  IF _email IS DISTINCT FROM _inv.email OR _confirmed IS NULL THEN
    RAISE EXCEPTION 'email_mismatch' USING ERRCODE = '42501';
  END IF;
  IF EXISTS (SELECT 1 FROM customer_portal_users WHERE lower(email) = _email AND customer_id IS DISTINCT FROM _inv.customer_id) THEN
    RAISE EXCEPTION 'email_bound_to_other_customer' USING ERRCODE = '42501';
  END IF;
  INSERT INTO customer_portal_users (auth_user_id, email, full_name, company_id, customer_id, status, invited_by, invited_at, activated_at, last_login_at, portal_role)
  VALUES (_uid, _email, _inv.full_name, _inv.company_id, _inv.customer_id, 'active', _inv.invited_by, _inv.created_at, now(), now(), _inv.portal_role)
  ON CONFLICT (email) DO UPDATE SET auth_user_id = EXCLUDED.auth_user_id, status = CASE WHEN customer_portal_users.status = 'disabled' THEN 'disabled' ELSE 'active' END,
    activated_at = coalesce(customer_portal_users.activated_at, now()), last_login_at = now(), updated_at = now()
  RETURNING id INTO _pu;
  INSERT INTO customer_portal_project_access (portal_user_id, project_id, granted_by)
  SELECT _pu, p, _inv.invited_by FROM unnest(_inv.project_ids) p
  WHERE EXISTS (SELECT 1 FROM events e WHERE e.id = p AND e.deleted_at IS NULL AND e.company_id = _inv.company_id AND e.customer_id = _inv.customer_id)
  ON CONFLICT (portal_user_id, project_id) DO NOTHING;
  UPDATE customer_portal_invitations SET accepted_at = now(), accepted_by = _uid WHERE id = _inv.id;
  INSERT INTO audit_log (user_id, action, entity_type, entity_id, details) VALUES (_uid, 'portal_invitation_accepted', 'customer_portal_invitation', _inv.id, jsonb_build_object('customer_id', _inv.customer_id));
  RETURN jsonb_build_object('portal_user_id', _pu);
END $$;
REVOKE ALL ON FUNCTION public.accept_portal_invitation(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.accept_portal_invitation(text) TO authenticated;