CREATE OR REPLACE FUNCTION public.job_attachment_scope(_name text)
RETURNS TABLE(company_id uuid, event_id uuid)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  WITH s AS (SELECT split_part(_name,'/',1) a, split_part(_name,'/',2) b),
  u AS (
    SELECT a,
      CASE WHEN a ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN a::uuid END ua,
      CASE WHEN b ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN b::uuid END ub
    FROM s),
  ev AS (
    SELECT COALESCE(
      (SELECT e.id FROM public.events e, u WHERE e.id = CASE WHEN u.a IN ('service-journals','project-photos') THEN u.ub ELSE u.ua END),
      (SELECT t.job_id FROM public.job_tasks t, u WHERE u.a = 'task-files' AND t.id = u.ub),
      (SELECT e.id FROM public.events e, u WHERE EXISTS (SELECT 1 FROM public.internal_companies c WHERE c.id = u.ua) AND e.id = u.ub)
    ) id)
  SELECT COALESCE(
      (SELECT e.company_id FROM public.events e, ev WHERE e.id = ev.id),
      (SELECT c.id FROM public.internal_companies c, u WHERE c.id = CASE WHEN u.a IN ('compliance','tilsyn') THEN u.ub ELSE u.ua END),
      (SELECT p.company_id FROM public.planning_projects p, u WHERE p.id = u.ua)),
    (SELECT id FROM ev)
$$;

CREATE OR REPLACE FUNCTION public.can_read_job_attachment(_name text, _owner text)
RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); co uuid; ev uuid;
BEGIN
  IF uid IS NULL THEN RETURN false; END IF;
  IF public.is_global_superadmin(uid) THEN RETURN true; END IF;
  IF _owner IS NOT NULL AND _owner = uid::text THEN RETURN true; END IF;
  SELECT s.company_id, s.event_id INTO co, ev FROM public.job_attachment_scope(_name) s;
  IF co IS NOT NULL AND EXISTS (SELECT 1 FROM public.user_memberships m WHERE m.user_id = uid AND m.is_active AND m.company_id = co) THEN RETURN true; END IF;
  IF ev IS NOT NULL THEN
    IF EXISTS (SELECT 1 FROM public.event_technicians et JOIN public.technicians t ON t.id = et.technician_id WHERE t.user_id = uid AND et.event_id = ev) THEN RETURN true; END IF;
    IF EXISTS (SELECT 1 FROM public.job_participants jp WHERE jp.user_id = uid AND jp.job_id = ev) THEN RETURN true; END IF;
    IF co IS NOT NULL AND EXISTS (SELECT 1 FROM public.company_module_access g WHERE g.user_id = uid AND g.company_id = co AND g.module = 'resource_plan'
        AND g.revoked_at IS NULL AND (g.valid_from IS NULL OR g.valid_from <= now()) AND (g.valid_to IS NULL OR g.valid_to > now())) THEN RETURN true; END IF;
  END IF;
  IF co IS NULL AND _owner IS NOT NULL AND EXISTS (
      SELECT 1 FROM public.user_memberships mo JOIN public.user_memberships mu ON mu.company_id = mo.company_id
      WHERE mo.user_id::text = _owner AND mo.is_active AND mu.user_id = uid AND mu.is_active) THEN RETURN true; END IF;
  RETURN false;
END $$;

REVOKE EXECUTE ON FUNCTION public.job_attachment_scope(text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.can_read_job_attachment(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.job_attachment_scope(text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.can_read_job_attachment(text, text) TO authenticated, service_role;

DROP POLICY IF EXISTS "Authenticated users can view job attachments" ON storage.objects;
DROP POLICY IF EXISTS "Technicians can view job attachments" ON storage.objects;
CREATE POLICY "job_attachments_scoped_read" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'job-attachments' AND public.can_read_job_attachment(name, owner_id));

-- Orders: module access is checked in the order's own company
ALTER POLICY orders_module_select_restrictive ON public.order_form_submissions
  USING (public.can_access_order_company(auth.uid(), company_id) OR public.is_order_participant(auth.uid(), id));
ALTER POLICY orders_module_update_restrictive ON public.order_form_submissions
  USING (public.can_access_order_company(auth.uid(), company_id) OR public.is_order_participant(auth.uid(), id));
ALTER POLICY orders_participants_insert_restrictive ON public.order_form_participants
  WITH CHECK (public.can_access_order_company(auth.uid(), public.get_order_company_id(submission_id)));
ALTER POLICY orders_participants_update_restrictive ON public.order_form_participants
  USING (public.can_access_order_company(auth.uid(), public.get_order_company_id(submission_id)));
ALTER POLICY orders_participants_delete_restrictive ON public.order_form_participants
  USING (public.can_access_order_company(auth.uid(), public.get_order_company_id(submission_id)));

CREATE OR REPLACE FUNCTION public.limit_order_participant_updates()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE allowed text[] := ARRAY['last_activity_at','customer_last_viewed_at','customer_last_reply_at','last_customer_message_at','updated_at'];
BEGIN
  IF auth.uid() IS NULL OR public.can_access_order_company(auth.uid(), OLD.company_id) THEN RETURN NEW; END IF;
  IF (to_jsonb(NEW) - allowed) IS DISTINCT FROM (to_jsonb(OLD) - allowed) THEN
    RAISE EXCEPTION 'order_update_requires_orders_module' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.limit_order_participant_updates() FROM public, anon, authenticated;

-- Internal helpers: no anonymous execution; signed-in and service access preserved as before
DO $$
DECLARE f record; had_auth boolean;
BEGIN
  FOR f IN SELECT p.oid, p.oid::regprocedure AS sig FROM pg_proc p
    WHERE p.pronamespace = 'public'::regnamespace AND p.prosecdef AND p.proname = ANY (ARRAY[
'apply_duplicate_schedule_blocks_cleanup','auto_create_commercial_case_for_calc_case','auto_create_commercial_case_for_calculation','auto_create_commercial_case_for_lead','backfill_commercial_cases_for_active','can_access_conversation_post','can_access_document_export','can_access_record_v2','can_plan_for_company','can_view_planning_finance','cleanup_empty_calculations','compute_submission_summary','conversation_thread_company_id','create_task_thread_notification','create_work_visit_on_project','create_work_visits_on_project_batch','customer_company_id','deactivate_conversation_participant','enforce_event_entity_rules','enforce_order_message_sender','enforce_tripletex_link_connection','enforce_tripletex_link_entity','enforce_tripletex_mapping_entity','event_module_access','event_technician_company_access','form_instance_company_id','form_template_company_id','get_active_offer_for_source','get_order_company_id','get_order_submission_by_no','get_planning_finance','get_planning_wp_assignees','get_project_member_type','get_project_role','get_user_account_id','get_user_scope_v2','has_company_access','has_cross_company_order_access','has_docs_space_access','has_folder_access','has_planning_project_access','has_samtaler_access','has_space_access','hms_action_integrity','hms_control_audit','hms_handbook_ack_internal','hms_risk_integrity','home_company_of','is_employee_of','is_explicit_space_member','is_internal_nonfollow_member','is_order_participant','is_planning_member','is_project_admin','is_super_admin','job_task_company_id','legacy_admin_excluded','legacy_admin_global_retained','list_order_intake_history','list_order_intake_members','log_company_module_access','log_org_role_change','mark_documentation_downloaded','mark_messages_read_internal','notify_hms_incident_on_insert','notify_new_order_submission','notify_order_message_customer','notify_order_message_participant','on_hms_incident_status_change','person_has_verified_login','person_module_access','planning_activity_fill_actor','planning_companies','planning_eligible_participants','planning_finance_access','planning_members_validate','planning_messages_external_write_guard','planning_project_external_mode','planning_projects_external_lifecycle','planning_send_channel_message','planning_sync_owner_member','planning_validate_company_choices','planning_wp_sync_dates','portal_user_company_id','refresh_submission_summary_trigger','rename_submission_attachment','schedule_block_company_id','search_order_intake_candidates','seed_project_access','send_planning_wp_to_resource_plan','set_order_intake_member','set_planning_project_finance','set_planning_wp_finance','set_response_package_number','suggest_hms_areas','sweep_orphan_schedule_blocks','sync_order_status_to_linked_case','technician_module_access','trg_ofp_from_event','trg_ofp_from_event_tech','trg_ofp_from_submission','update_commercial_case_crm','update_task_thread_last_message','update_thread_stats','upsert_internal_conversation_participant','user_accounts_auto_verify','validate_customer_account_link','validate_customer_contact_account','validate_lead_contact_link','validate_lead_customer_link','validate_planning_task_assignee','validate_thread_customer_link'])
  LOOP
    had_auth := has_function_privilege('authenticated', f.oid, 'EXECUTE');
    EXECUTE format('REVOKE EXECUTE ON FUNCTION %s FROM PUBLIC, anon', f.sig);
    IF had_auth THEN EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO authenticated', f.sig); END IF;
    EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO service_role', f.sig);
  END LOOP;
END $$;