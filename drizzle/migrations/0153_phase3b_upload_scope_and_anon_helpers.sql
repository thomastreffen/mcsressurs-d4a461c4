CREATE OR REPLACE FUNCTION public.can_write_job_attachment(_name text)
RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); co uuid; ev uuid;
BEGIN
  IF uid IS NULL THEN RETURN false; END IF;
  IF public.is_global_superadmin(uid) THEN RETURN true; END IF;
  SELECT s.company_id, s.event_id INTO co, ev FROM public.job_attachment_scope(_name) s;
  IF co IS NULL AND ev IS NULL THEN RETURN public.is_active_hub_user(); END IF;
  IF co IS NOT NULL AND EXISTS (SELECT 1 FROM public.user_memberships m WHERE m.user_id = uid AND m.is_active AND m.company_id = co) THEN RETURN true; END IF;
  IF ev IS NOT NULL THEN
    IF EXISTS (SELECT 1 FROM public.event_technicians et JOIN public.technicians t ON t.id = et.technician_id WHERE t.user_id = uid AND et.event_id = ev) THEN RETURN true; END IF;
    IF EXISTS (SELECT 1 FROM public.job_participants jp WHERE jp.user_id = uid AND jp.job_id = ev) THEN RETURN true; END IF;
    IF co IS NOT NULL AND EXISTS (SELECT 1 FROM public.company_module_access g WHERE g.user_id = uid AND g.company_id = co AND g.module = 'resource_plan'
        AND g.revoked_at IS NULL AND (g.valid_from IS NULL OR g.valid_from <= now()) AND (g.valid_to IS NULL OR g.valid_to > now())) THEN RETURN true; END IF;
  END IF;
  RETURN false;
END $$;
REVOKE EXECUTE ON FUNCTION public.can_write_job_attachment(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_write_job_attachment(text) TO authenticated, service_role;

DROP POLICY IF EXISTS "Authenticated users can upload job attachments" ON storage.objects;
CREATE POLICY "job_attachments_scoped_upload" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'job-attachments' AND owner_id = (SELECT auth.uid()::text) AND public.can_write_job_attachment(name));
CREATE POLICY "job_attachments_scoped_replace_own" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'job-attachments' AND owner_id = (SELECT auth.uid()::text) AND public.can_write_job_attachment(name))
  WITH CHECK (bucket_id = 'job-attachments' AND owner_id = (SELECT auth.uid()::text) AND public.can_write_job_attachment(name));

DO $$
DECLARE f record; p record; internal text[]; pattern text;
BEGIN
  SELECT array_agg(DISTINCT pr.proname) INTO internal
  FROM pg_proc pr JOIN pg_namespace n ON n.oid = pr.pronamespace
  WHERE n.nspname = 'public' AND pr.prosecdef AND has_function_privilege('anon', pr.oid, 'EXECUTE')
    AND pr.proname !~ '(_by_token$|^planning_|^hms_.*_by_token$|^create_material_suggestion$|^get_shared_material_list$|^submission_|^order_submission_allows_public_child_insert$|^get_linked_event_for_tracking_token$|^get_attachment_by_token$|^get_order_submission_by_inbound_token$|^answer_field_request_by_token$|^get_field_requests_by_token$|^mark_messages_read_by_token$|^get_message_reads_by_token$|^get_other_submissions_by_token$|^get_submission_)';
  IF internal IS NULL THEN RETURN; END IF;
  pattern := '\m(' || array_to_string(internal, '|') || ')\(';
  -- Permissive policies addressed to every role that use internal helpers only serve signed-in users
  FOR p IN SELECT schemaname, tablename, policyname FROM pg_policies
    WHERE schemaname IN ('public','storage') AND roles = ARRAY['public']::name[] AND permissive = 'PERMISSIVE'
      AND (coalesce(qual,'') || ' ' || coalesce(with_check,'')) ~ pattern
  LOOP
    EXECUTE format('ALTER POLICY %I ON %I.%I TO authenticated', p.policyname, p.schemaname, p.tablename);
  END LOOP;
  -- Revoke anonymous execution for helpers no remaining anonymous-applicable policy needs
  FOR f IN SELECT pr.oid::regprocedure AS sig, pr.proname FROM pg_proc pr JOIN pg_namespace n ON n.oid = pr.pronamespace
    WHERE n.nspname = 'public' AND pr.proname = ANY(internal) AND pr.prosecdef
  LOOP
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE roles && ARRAY['public','anon']::name[]
        AND (coalesce(qual,'') || ' ' || coalesce(with_check,'')) ~ ('\m' || f.proname || '\(')) THEN
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO authenticated, service_role', f.sig);
      EXECUTE format('REVOKE EXECUTE ON FUNCTION %s FROM PUBLIC, anon', f.sig);
    END IF;
  END LOOP;
END $$;