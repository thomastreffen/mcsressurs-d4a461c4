CREATE OR REPLACE FUNCTION public.complete_person_import(_actor uuid, _auth_user uuid, _row jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c uuid; d uuid; r uuid; pid uuid; aid uuid; em text; kind text; ph boolean; hm boolean;
BEGIN
  IF NOT public.is_global_superadmin(_actor) THEN RAISE EXCEPTION 'forbidden' USING ERRCODE='42501'; END IF;
  c := (_row->>'company_id')::uuid; d := nullif(_row->>'department_id','')::uuid;
  r := (_row->>'role_id')::uuid; em := lower(trim(_row->>'email')); kind := _row->>'relationship_type';
  IF c IS NULL OR r IS NULL OR em IS NULL OR trim(coalesce(_row->>'name',''))='' OR kind NOT IN ('employee','contractor') OR kind IS NULL
    OR jsonb_typeof(_row->'is_plannable_resource') IS DISTINCT FROM 'boolean' OR jsonb_typeof(_row->'include_in_hms_people') IS DISTINCT FROM 'boolean'
    THEN RAISE EXCEPTION 'invalid_import'; END IF;
  ph := (_row->>'is_plannable_resource')::boolean; hm := (_row->>'include_in_hms_people')::boolean;
  IF NOT EXISTS(SELECT 1 FROM internal_companies WHERE id=c AND is_active) THEN RAISE EXCEPTION 'invalid_company'; END IF;
  IF EXISTS(SELECT 1 FROM departments WHERE company_id=c AND is_active) AND d IS NULL THEN RAISE EXCEPTION 'department_required'; END IF;
  IF d IS NOT NULL AND NOT EXISTS(SELECT 1 FROM departments WHERE id=d AND company_id=c AND is_active) THEN RAISE EXCEPTION 'invalid_department'; END IF;
  IF NOT EXISTS(SELECT 1 FROM roles WHERE id=r AND lower(trim(name))<>'superadmin') THEN RAISE EXCEPTION 'invalid_profile'; END IF;
  IF NOT EXISTS(SELECT 1 FROM auth.users WHERE id=_auth_user AND lower(trim(email))=em) THEN RAISE EXCEPTION 'identity_mismatch'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(em,0));
  IF EXISTS(SELECT 1 FROM people WHERE lower(trim(email))=em) OR EXISTS(SELECT 1 FROM user_accounts WHERE auth_user_id=_auth_user) OR EXISTS(SELECT 1 FROM technicians WHERE lower(trim(email))=em OR user_id=_auth_user) THEN RAISE EXCEPTION 'duplicate_existing_person'; END IF;
  INSERT INTO people(full_name,email,is_active) VALUES(trim(_row->>'name'),em,true) RETURNING id INTO pid;
  INSERT INTO employment_profiles(person_id,company_id,department_id,relationship_type,is_primary,is_plannable_resource,include_in_hms_people) VALUES(pid,c,d,kind,true,ph,hm);
  INSERT INTO user_accounts(person_id,auth_user_id,company_id,is_active) VALUES(pid,_auth_user,c,true) RETURNING id INTO aid;
  INSERT INTO user_roles_v2(user_account_id,role_id,scope_company_id,scope_department_id) VALUES(aid,r,c,d);
  INSERT INTO user_scopes(user_account_id,company_id,department_id) VALUES(aid,c,d);
  INSERT INTO user_memberships(user_id,company_id,department_id,role_id,is_active) VALUES(_auth_user,c,d,r,true);
  INSERT INTO technicians(user_id,name,email,microsoft_user_id,is_plannable_resource) VALUES(_auth_user,trim(_row->>'name'),em,nullif(_row->>'microsoftId',''),ph);
  INSERT INTO audit_log(actor_user_account_id,action,target_type,target_id,metadata) VALUES((SELECT id FROM user_accounts WHERE auth_user_id=_actor AND is_active LIMIT 1),'person_import','people',pid::text,jsonb_build_object('actor',_actor,'company_id',c,'department_id',d,'role_id',r,'relationship_type',kind,'is_primary',true,'is_plannable_resource',ph,'include_in_hms_people',hm));
  RETURN jsonb_build_object('person_id',pid,'user_account_id',aid);
END $$;
REVOKE ALL ON FUNCTION public.complete_person_import(uuid,uuid,jsonb) FROM public,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.complete_person_import(uuid,uuid,jsonb) TO service_role;

CREATE OR REPLACE FUNCTION public.preview_employment_bulk(_changes jsonb, _apply boolean DEFAULT false)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE x jsonb; e public.employment_profiles%ROWTYPE; patch jsonb; expected jsonb; before_value jsonb; after_value jsonb; result jsonb := '[]'::jsonb; actor uuid; d uuid;
BEGIN
  IF NOT public.is_global_superadmin((select auth.uid())) THEN RAISE EXCEPTION 'forbidden' USING ERRCODE='42501'; END IF;
  IF jsonb_typeof(_changes) IS DISTINCT FROM 'array' OR jsonb_array_length(_changes) NOT BETWEEN 1 AND 100 THEN RAISE EXCEPTION 'invalid_batch'; END IF;
  IF (SELECT count(DISTINCT v->>'id') FROM jsonb_array_elements(_changes) v) <> jsonb_array_length(_changes) THEN RAISE EXCEPTION 'duplicate_selection'; END IF;
  SELECT id INTO actor FROM user_accounts WHERE auth_user_id=(select auth.uid()) AND is_active LIMIT 1;
  FOR x IN SELECT value FROM jsonb_array_elements(_changes) ORDER BY value->>'id' LOOP
    SELECT * INTO e FROM employment_profiles WHERE id=(x->>'id')::uuid FOR UPDATE;
    IF NOT FOUND OR e.archived_at IS NOT NULL THEN RAISE EXCEPTION 'employment_not_active'; END IF;
    patch := x->'patch'; expected := x->'expected';
    IF jsonb_typeof(patch) IS DISTINCT FROM 'object' OR patch='{}'::jsonb OR EXISTS(SELECT 1 FROM jsonb_object_keys(patch) k WHERE k NOT IN ('department_id','is_plannable_resource','include_in_hms_people')) THEN RAISE EXCEPTION 'unsupported_change'; END IF;
    IF patch ? 'department_id' THEN
      d := nullif(patch->>'department_id','')::uuid;
      IF d IS NOT NULL AND NOT EXISTS(SELECT 1 FROM departments WHERE id=d AND company_id=e.company_id AND is_active) THEN RAISE EXCEPTION 'invalid_department'; END IF;
      IF d IS NULL AND EXISTS(SELECT 1 FROM departments WHERE company_id=e.company_id AND is_active) THEN RAISE EXCEPTION 'department_required'; END IF;
    END IF;
    IF (patch ? 'is_plannable_resource' AND jsonb_typeof(patch->'is_plannable_resource') IS DISTINCT FROM 'boolean') OR (patch ? 'include_in_hms_people' AND jsonb_typeof(patch->'include_in_hms_people') IS DISTINCT FROM 'boolean') THEN RAISE EXCEPTION 'invalid_flag'; END IF;
    before_value := jsonb_build_object('company_id',e.company_id,'department_id',e.department_id,'relationship_type',e.relationship_type,'is_primary',e.is_primary,'is_plannable_resource',e.is_plannable_resource,'include_in_hms_people',e.include_in_hms_people);
    IF expected IS DISTINCT FROM before_value THEN RAISE EXCEPTION 'stale_preview'; END IF;
    after_value := before_value || patch;
    result := result || jsonb_build_array(jsonb_build_object('id',e.id,'person_id',e.person_id,'before',before_value,'after',after_value));
    IF _apply THEN
      UPDATE employment_profiles SET department_id=(after_value->>'department_id')::uuid,is_plannable_resource=(after_value->>'is_plannable_resource')::boolean,include_in_hms_people=(after_value->>'include_in_hms_people')::boolean WHERE id=e.id;
      INSERT INTO audit_log(actor_user_account_id,action,target_type,target_id,metadata) VALUES(actor,'employment_bulk_update','employment_profiles',e.id::text,jsonb_build_object('before',before_value,'after',after_value,'auth_uid',(select auth.uid())));
    END IF;
  END LOOP;
  RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.preview_employment_bulk(jsonb,boolean) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.preview_employment_bulk(jsonb,boolean) TO authenticated;