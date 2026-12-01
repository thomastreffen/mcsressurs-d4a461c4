ALTER TABLE public.order_form_messages ADD COLUMN recipient_participant_ids uuid[], ADD COLUMN customer_share_confirmed boolean NOT NULL DEFAULT false;
ALTER TABLE public.order_message_technician_notifications ADD COLUMN participant_id uuid REFERENCES public.order_form_participants(id), ADD COLUMN recipient_key text;
DROP INDEX public.order_msg_tech_notif_unique;
CREATE UNIQUE INDEX order_msg_tech_notif_unique ON public.order_message_technician_notifications(message_id,coalesce(technician_id,'00000000-0000-0000-0000-000000000000'::uuid)) WHERE recipient_key IS NULL;
CREATE UNIQUE INDEX order_msg_recipient_unique ON public.order_message_technician_notifications(message_id,recipient_key) WHERE recipient_key IS NOT NULL;
ALTER TABLE public.order_message_technician_notifications DROP CONSTRAINT order_message_technician_notifications_status_check;
ALTER TABLE public.order_message_technician_notifications ADD CONSTRAINT order_message_technician_notifications_status_check CHECK(status IN ('pending','accepted','failed','unknown','no_email','no_assignee','skipped_self','skipped_inactive'));
CREATE OR REPLACE FUNCTION public.validate_order_message_recipients() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE s record; p record; shared boolean:=false; tech boolean:=false;
BEGIN
 IF TG_OP='UPDATE' THEN
  IF OLD.recipient_participant_ids IS NOT NULL AND (NEW.recipient_participant_ids IS DISTINCT FROM OLD.recipient_participant_ids OR NEW.visibility IS DISTINCT FROM OLD.visibility OR NEW.is_visible_to_customer IS DISTINCT FROM OLD.is_visible_to_customer OR NEW.notify_technicians IS DISTINCT FROM OLD.notify_technicians OR NEW.body IS DISTINCT FROM OLD.body OR NEW.submission_id IS DISTINCT FROM OLD.submission_id OR NEW.sender_user_id IS DISTINCT FROM OLD.sender_user_id) THEN RAISE EXCEPTION 'Mottakere, innhold og synlighet er låst etter sending' USING ERRCODE='42501'; END IF;
  RETURN NEW;
 END IF;
 IF NEW.recipient_participant_ids IS NULL THEN RETURN NEW; END IF;
 SELECT * INTO s FROM order_form_submissions WHERE id=NEW.submission_id AND deleted_at IS NULL;
 IF s.id IS NULL OR NEW.sender_type NOT IN ('internal','admin') OR NEW.sender_user_id IS NULL OR NOT public.user_has_company_access(NEW.sender_user_id,s.company_id) THEN RAISE EXCEPTION 'recipient_selection_forbidden' USING ERRCODE='42501'; END IF;
 IF cardinality(NEW.recipient_participant_ids)>50 THEN RAISE EXCEPTION 'too_many_recipients'; END IF;
 FOR p IN SELECT x.id AS selected_id,ofp.* FROM unnest(NEW.recipient_participant_ids) x(id) LEFT JOIN order_form_participants ofp ON ofp.id=x.id LOOP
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
REVOKE ALL ON FUNCTION public.validate_order_message_recipients() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER zzz_validate_order_message_recipients BEFORE INSERT OR UPDATE ON public.order_form_messages FOR EACH ROW EXECUTE FUNCTION public.validate_order_message_recipients();
CREATE POLICY multi_recipient_external_visibility ON public.order_form_messages AS RESTRICTIVE FOR SELECT TO anon,authenticated USING (recipient_participant_ids IS NULL OR is_visible_to_customer OR EXISTS(SELECT 1 FROM order_form_submissions s WHERE s.id=submission_id AND public.user_has_company_access(auth.uid(),s.company_id)) OR EXISTS(SELECT 1 FROM order_form_participants p WHERE p.submission_id=order_form_messages.submission_id AND p.user_id=auth.uid() AND p.is_active AND p.participant_type IN ('internal_user','technician')));
COMMENT ON COLUMN public.order_form_messages.recipient_participant_ids IS 'Frozen server-validated recipient snapshot; NULL retains legacy single-audience behavior. Never use recipient selection as access authorization.';
