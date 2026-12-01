CREATE UNIQUE INDEX order_msg_recipient_person_unique ON public.order_message_technician_notifications(message_id,participant_id) WHERE recipient_key IS NOT NULL AND participant_id IS NOT NULL;
CREATE OR REPLACE FUNCTION public.validate_order_message_recipients() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE s record; p record; shared boolean:=false; tech boolean:=false;
BEGIN
 IF TG_OP='UPDATE' THEN
  IF NEW.recipient_participant_ids IS DISTINCT FROM OLD.recipient_participant_ids THEN RAISE EXCEPTION 'Mottakervalg er låst etter sending' USING ERRCODE='42501'; END IF;
  IF OLD.recipient_participant_ids IS NOT NULL AND (NEW.visibility IS DISTINCT FROM OLD.visibility OR NEW.is_visible_to_customer IS DISTINCT FROM OLD.is_visible_to_customer OR NEW.notify_technicians IS DISTINCT FROM OLD.notify_technicians OR NEW.body IS DISTINCT FROM OLD.body OR NEW.submission_id IS DISTINCT FROM OLD.submission_id OR NEW.sender_user_id IS DISTINCT FROM OLD.sender_user_id) THEN RAISE EXCEPTION 'Mottakere, innhold og synlighet er låst etter sending' USING ERRCODE='42501'; END IF;
  RETURN NEW;
 END IF;
 IF NEW.recipient_participant_ids IS NULL THEN RETURN NEW; END IF;
 SELECT * INTO s FROM order_form_submissions WHERE id=NEW.submission_id AND deleted_at IS NULL;
 IF s.id IS NULL OR NEW.sender_type NOT IN ('internal','admin') OR NEW.sender_user_id IS NULL OR NOT public.user_has_company_access(NEW.sender_user_id,s.company_id) THEN RAISE EXCEPTION 'recipient_selection_forbidden' USING ERRCODE='42501'; END IF;
 IF cardinality(NEW.recipient_participant_ids)>50 THEN RAISE EXCEPTION 'too_many_recipients'; END IF;
 FOR p IN SELECT ofp.* FROM unnest(NEW.recipient_participant_ids) x(id) LEFT JOIN order_form_participants ofp ON ofp.id=x.id LOOP
  IF p.id IS NULL OR p.submission_id<>s.id OR NOT p.is_active THEN RAISE EXCEPTION 'invalid_recipient' USING ERRCODE='42501'; END IF;
  IF 'bestiller'=ANY(p.auto_roles) THEN shared:=true;
  ELSIF p.technician_id IS NOT NULL THEN
   IF NOT EXISTS(SELECT 1 FROM event_technicians et JOIN events e ON e.id=et.event_id WHERE et.technician_id=p.technician_id AND e.company_id=s.company_id AND e.deleted_at IS NULL AND (e.source_order_form_id=s.id OR e.id=s.linked_event_id)) THEN RAISE EXCEPTION 'invalid_assignment' USING ERRCODE='42501'; END IF;
   tech:=true;
  ELSIF p.participant_type<>'internal_user' OR p.user_id IS NULL THEN RAISE EXCEPTION 'invalid_recipient' USING ERRCODE='42501';
  END IF;
 END LOOP;
 IF shared AND NOT NEW.customer_share_confirmed THEN RAISE EXCEPTION 'customer_share_confirmation_required' USING ERRCODE='42501'; END IF;
 NEW.is_visible_to_customer:=shared; NEW.visibility:=CASE WHEN shared THEN 'shared' ELSE 'internal' END;
 NEW.notify_technicians:=tech OR NEW.notify_technicians;
 NEW.addressed_to_participant_id:=NULL;
 RETURN NEW;
END $$;