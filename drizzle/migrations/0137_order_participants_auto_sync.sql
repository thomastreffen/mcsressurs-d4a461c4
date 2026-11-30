ALTER TABLE public.order_form_participants
  ADD COLUMN IF NOT EXISTS auto_roles text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS added_source text NOT NULL DEFAULT 'manual',
  ADD COLUMN IF NOT EXISTS removed_at timestamptz,
  ADD COLUMN IF NOT EXISTS removed_by uuid;

CREATE OR REPLACE FUNCTION public._ofp_apply_auto(_sid uuid, _role text, _type text, _uid uuid, _tid uuid, _name text, _email text, _label text, _shared boolean)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _pid uuid;
BEGIN
  SELECT id INTO _pid FROM order_form_participants
   WHERE submission_id = _sid AND is_active
     AND ((_uid IS NOT NULL AND user_id = _uid) OR (_tid IS NOT NULL AND technician_id = _tid)
          OR (_email IS NOT NULL AND lower(email) = lower(_email)))
   ORDER BY (user_id = _uid) DESC NULLS LAST, created_at LIMIT 1;
  IF _pid IS NULL THEN
    INSERT INTO order_form_participants (submission_id, participant_type, user_id, technician_id, name, display_name, email,
      role_label, visibility, is_visible_to_customer, auto_roles, added_source)
    VALUES (_sid, _type, _uid, _tid, coalesce(_name, _email, 'Ukjent'), coalesce(_name, _email), _email,
      _label, CASE WHEN _shared THEN 'shared_with_customer' ELSE 'internal' END, _shared, ARRAY[_role], 'auto');
  ELSE
    UPDATE order_form_participants SET
      auto_roles = CASE WHEN _role = ANY(auto_roles) THEN auto_roles ELSE auto_roles || _role END,
      user_id = coalesce(user_id, _uid), technician_id = coalesce(technician_id, _tid), email = coalesce(email, _email)
    WHERE id = _pid;
  END IF;
END $$;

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
  ELSIF s.notification_recipient_email IS NOT NULL THEN
    _uid := NULL;
    SELECT ua.auth_user_id INTO _uid FROM user_accounts ua JOIN people p ON p.id = ua.person_id
     WHERE ua.is_active AND lower(p.email) = lower(s.notification_recipient_email) LIMIT 1;
    PERFORM _ofp_apply_auto(_sid, 'ordremottak', 'internal_user', _uid, NULL,
      coalesce(s.notification_recipient_name, s.notification_recipient_email), s.notification_recipient_email, 'Ordremottak', false);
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
REVOKE ALL ON FUNCTION public.sync_order_participants(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public._ofp_apply_auto(uuid,text,text,uuid,uuid,text,text,text,boolean) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._ofp_safe_sync(_sid uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF _sid IS NULL THEN RETURN; END IF;
  BEGIN PERFORM sync_order_participants(_sid);
  EXCEPTION WHEN others THEN RAISE WARNING 'order participant sync failed for %: %', _sid, SQLERRM; END;
END $$;
REVOKE ALL ON FUNCTION public._ofp_safe_sync(uuid) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.trg_ofp_from_submission() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN PERFORM _ofp_safe_sync(NEW.id); RETURN NULL; END $$;
DROP TRIGGER IF EXISTS trg_ofp_submission_sync ON public.order_form_submissions;
CREATE TRIGGER trg_ofp_submission_sync AFTER INSERT OR UPDATE OF assigned_to, linked_event_id, submitter_email, submitter_user_id, notification_recipient_email, deleted_at
  ON public.order_form_submissions FOR EACH ROW EXECUTE FUNCTION public.trg_ofp_from_submission();

CREATE OR REPLACE FUNCTION public.trg_ofp_from_event_tech() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _eid uuid; _sid uuid;
BEGIN
  IF TG_OP = 'DELETE' THEN _eid := OLD.event_id; ELSE _eid := NEW.event_id; END IF;
  FOR _sid IN SELECT e.source_order_form_id FROM events e WHERE e.id = _eid AND e.source_order_form_id IS NOT NULL
              UNION SELECT s.id FROM order_form_submissions s WHERE s.linked_event_id = _eid
  LOOP PERFORM _ofp_safe_sync(_sid); END LOOP;
  IF TG_OP = 'UPDATE' AND OLD.event_id IS DISTINCT FROM NEW.event_id THEN
    FOR _sid IN SELECT e.source_order_form_id FROM events e WHERE e.id = OLD.event_id AND e.source_order_form_id IS NOT NULL
                UNION SELECT s.id FROM order_form_submissions s WHERE s.linked_event_id = OLD.event_id
    LOOP PERFORM _ofp_safe_sync(_sid); END LOOP;
  END IF;
  RETURN NULL;
END $$;
DROP TRIGGER IF EXISTS trg_ofp_event_tech_sync ON public.event_technicians;
CREATE TRIGGER trg_ofp_event_tech_sync AFTER INSERT OR DELETE OR UPDATE OF technician_id, event_id
  ON public.event_technicians FOR EACH ROW EXECUTE FUNCTION public.trg_ofp_from_event_tech();

CREATE OR REPLACE FUNCTION public.trg_ofp_from_event() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _sid uuid;
BEGIN
  FOR _sid IN SELECT x FROM unnest(ARRAY[NEW.source_order_form_id, OLD.source_order_form_id]) x WHERE x IS NOT NULL
              UNION SELECT s.id FROM order_form_submissions s WHERE s.linked_event_id = NEW.id
  LOOP PERFORM _ofp_safe_sync(_sid); END LOOP;
  RETURN NULL;
END $$;
DROP TRIGGER IF EXISTS trg_ofp_event_sync ON public.events;
CREATE TRIGGER trg_ofp_event_sync AFTER UPDATE OF source_order_form_id, deleted_at ON public.events
  FOR EACH ROW EXECUTE FUNCTION public.trg_ofp_from_event();

CREATE OR REPLACE FUNCTION public.trg_ofp_guard() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF coalesce(current_setting('app.ofp_sync', true), 'off') <> 'on' THEN
    IF OLD.is_active AND NOT NEW.is_active AND OLD.auto_roles <> '{}' THEN
      RAISE EXCEPTION 'Automatisk deltaker styres av tildeling/ansvarlig og kan ikke fjernes manuelt';
    END IF;
    NEW.auto_roles := OLD.auto_roles; NEW.added_source := OLD.added_source;
    IF OLD.is_active AND NOT NEW.is_active THEN NEW.removed_at := now(); NEW.removed_by := auth.uid(); END IF;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_ofp_guard ON public.order_form_participants;
CREATE TRIGGER trg_ofp_guard BEFORE UPDATE ON public.order_form_participants FOR EACH ROW EXECUTE FUNCTION public.trg_ofp_guard();

CREATE OR REPLACE FUNCTION public.trg_ofp_insert_guard() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF coalesce(current_setting('app.ofp_sync', true), 'off') <> 'on' THEN
    NEW.auto_roles := '{}'; NEW.added_source := 'manual'; NEW.added_by := coalesce(NEW.added_by, auth.uid());
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_ofp_insert_guard ON public.order_form_participants;
CREATE TRIGGER trg_ofp_insert_guard BEFORE INSERT ON public.order_form_participants FOR EACH ROW EXECUTE FUNCTION public.trg_ofp_insert_guard();

DO $$ DECLARE _sid uuid; BEGIN
  FOR _sid IN SELECT id FROM public.order_form_submissions WHERE deleted_at IS NULL LOOP PERFORM public._ofp_safe_sync(_sid); END LOOP;
END $$;