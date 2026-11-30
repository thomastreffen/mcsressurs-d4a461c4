CREATE OR REPLACE FUNCTION public.sync_order_participants(_sid uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE s record; r record; _name text; _email text; _uid uuid;
BEGIN
  SELECT * INTO s FROM order_form_submissions WHERE id = _sid;
  IF s.id IS NULL OR s.deleted_at IS NOT NULL THEN RETURN; END IF;
  PERFORM set_config('app.ofp_sync', 'on', true);
  UPDATE order_form_participants SET auto_roles = '{}' WHERE submission_id = _sid AND is_active AND auto_roles <> '{}';

  IF s.submitter_email IS NOT NULL OR s.submitter_user_id IS NOT NULL THEN
    _uid := s.submitter_user_id;
    IF _uid IS NULL THEN
      SELECT ua.auth_user_id INTO _uid FROM user_accounts ua JOIN people p ON p.id = ua.person_id
       WHERE ua.is_active AND lower(p.email) = lower(s.submitter_email) LIMIT 1;
    END IF;
    PERFORM _ofp_apply_auto(_sid, 'bestiller', 'customer', _uid, NULL, s.submitter_name, s.submitter_email, 'Bestiller', true);
  END IF;

  IF s.assigned_to IS NOT NULL THEN
    SELECT p.full_name, p.email INTO _name, _email FROM user_accounts ua JOIN people p ON p.id = ua.person_id
     WHERE ua.auth_user_id = s.assigned_to AND ua.is_active LIMIT 1;
    PERFORM _ofp_apply_auto(_sid, 'saksansvarlig', 'internal_user', s.assigned_to, NULL, _name, _email, 'Ansvarlig', false);
  END IF;

  FOR r IN SELECT DISTINCT t.id, t.name, t.email, t.user_id
    FROM events e JOIN event_technicians et ON et.event_id = e.id JOIN technicians t ON t.id = et.technician_id
    WHERE (e.source_order_form_id = _sid OR e.id = s.linked_event_id) AND e.company_id = s.company_id AND e.deleted_at IS NULL
  LOOP
    PERFORM _ofp_apply_auto(_sid, 'montor', 'technician', r.user_id, r.id, r.name, r.email, 'Montør', false);
  END LOOP;

  UPDATE order_form_participants SET is_active = false, removed_at = now()
   WHERE submission_id = _sid AND is_active AND added_source = 'auto' AND auto_roles = '{}';
  PERFORM set_config('app.ofp_sync', 'off', true);
END $$;

DO $$ DECLARE _sid uuid; BEGIN
  FOR _sid IN SELECT id FROM public.order_form_submissions WHERE deleted_at IS NULL LOOP PERFORM public._ofp_safe_sync(_sid); END LOOP;
END $$;