-- Self-rolling-back test: success is the error ALL_PASSED_ROLLBACK; nothing persists.
BEGIN;
DO $$
DECLARE sid uuid; eid uuid; t2 uuid; t1 uuid; u uuid; n int; ok boolean;
BEGIN
  SELECT s.id, e.id INTO sid, eid FROM order_form_submissions s JOIN events e ON e.source_order_form_id = s.id WHERE s.submission_no = 'BST-000077' LIMIT 1;
  SELECT technician_id INTO t1 FROM event_technicians WHERE event_id = eid LIMIT 1;
  SELECT id INTO t2 FROM technicians WHERE id <> t1 AND email IS NOT NULL LIMIT 1;
  -- extra technician
  INSERT INTO event_technicians (event_id, technician_id) VALUES (eid, t2);
  ASSERT (SELECT count(*) FROM order_form_participants WHERE submission_id = sid AND is_active AND 'montor' = ANY(auto_roles)) = 2, 'extra tech added';
  -- remove first technician: inactive, row kept
  DELETE FROM event_technicians WHERE event_id = eid AND technician_id = t1;
  ASSERT NOT (SELECT is_active FROM order_form_participants WHERE submission_id = sid AND technician_id = t1 ORDER BY created_at DESC LIMIT 1), 'removed tech inactive';
  ASSERT (SELECT removed_at IS NOT NULL FROM order_form_participants WHERE submission_id = sid AND technician_id = t1 ORDER BY created_at DESC LIMIT 1), 'history kept';
  -- assign responsible, then reassign
  SELECT auth_user_id INTO u FROM user_accounts WHERE is_active LIMIT 1;
  UPDATE order_form_submissions SET assigned_to = u WHERE id = sid;
  ASSERT EXISTS (SELECT 1 FROM order_form_participants WHERE submission_id = sid AND is_active AND user_id = u AND 'saksansvarlig' = ANY(auto_roles)), 'responsible added';
  UPDATE order_form_submissions SET assigned_to = NULL WHERE id = sid;
  ASSERT NOT EXISTS (SELECT 1 FROM order_form_participants WHERE submission_id = sid AND is_active AND 'saksansvarlig' = ANY(auto_roles)), 'responsible role removed';
  -- bestiller exactly once
  ASSERT (SELECT count(*) FROM order_form_participants WHERE submission_id = sid AND is_active AND 'bestiller' = ANY(auto_roles)) = 1, 'one bestiller';
  -- manual removal of an auto participant is refused
  ok := false;
  BEGIN UPDATE order_form_participants SET is_active = false WHERE submission_id = sid AND is_active AND 'montor' = ANY(auto_roles);
  EXCEPTION WHEN others THEN ok := true; END;
  ASSERT ok, 'auto participant protected';
  -- client cannot forge auto roles on insert
  INSERT INTO order_form_participants (submission_id, participant_type, name, email, auto_roles, added_source)
    VALUES (sid, 'external_email', 'Test Kontakt', 'kontakt@example.invalid', ARRAY['montor'], 'auto');
  ASSERT (SELECT added_source = 'manual' AND auto_roles = '{}' FROM order_form_participants WHERE submission_id = sid AND email = 'kontakt@example.invalid'), 'manual insert sanitized';
  RAISE EXCEPTION 'ALL_PASSED_ROLLBACK'; -- forces rollback of every test write
END $$;
ROLLBACK;
