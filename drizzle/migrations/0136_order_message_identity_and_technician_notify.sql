ALTER TABLE public.order_form_messages
  ADD COLUMN IF NOT EXISTS notify_technicians boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS sender_company_id uuid,
  ADD COLUMN IF NOT EXISTS sender_company_name text,
  ADD COLUMN IF NOT EXISTS sender_role text;

ALTER TABLE public.order_form_messages DROP CONSTRAINT IF EXISTS valid_source;
ALTER TABLE public.order_form_messages ADD CONSTRAINT valid_source CHECK (source = ANY (ARRAY['app','email','system','public_tracking_customer','public_tracking_internal','public_tracking_requester']));

-- Authenticated client inserts can never choose their own identity.
CREATE OR REPLACE FUNCTION public.enforce_order_message_sender()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _uid uuid := auth.uid(); _name text; _company uuid; _cname text; _sub_company uuid;
BEGIN
  IF _uid IS NULL OR current_setting('request.jwt.claim.role', true) = 'service_role' THEN
    RETURN NEW;
  END IF;
  SELECT p.full_name INTO _name FROM user_accounts ua JOIN people p ON p.id = ua.person_id
   WHERE ua.auth_user_id = _uid AND ua.is_active = true LIMIT 1;
  IF _name IS NULL THEN SELECT email INTO _name FROM auth.users WHERE id = _uid; END IF;
  SELECT ep.company_id, ic.name INTO _company, _cname
    FROM user_accounts ua JOIN employment_profiles ep ON ep.person_id = ua.person_id AND ep.archived_at IS NULL
    LEFT JOIN internal_companies ic ON ic.id = ep.company_id
   WHERE ua.auth_user_id = _uid AND ua.is_active = true
   ORDER BY ep.is_primary DESC LIMIT 1;
  NEW.sender_user_id := _uid;
  NEW.sender_name := coalesce(_name, 'Ukjent bruker');
  NEW.sender_company_id := _company;
  NEW.sender_company_name := _cname;
  IF NEW.sender_type NOT IN ('admin','internal') THEN NEW.sender_type := 'internal'; END IF;
  NEW.sender_role := 'internal';
  IF NEW.notify_technicians THEN
    SELECT company_id INTO _sub_company FROM order_form_submissions WHERE id = NEW.submission_id;
    IF NOT public.user_has_company_access(_uid, _sub_company) THEN
      RAISE EXCEPTION 'Ingen tilgang til å varsle montør for denne bestillingen' USING ERRCODE = '42501';
    END IF;
    -- A technician message is never customer-visible.
    NEW.visibility := 'internal';
    NEW.is_visible_to_customer := false;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_enforce_order_message_sender ON public.order_form_messages;
CREATE TRIGGER trg_enforce_order_message_sender BEFORE INSERT ON public.order_form_messages
  FOR EACH ROW EXECUTE FUNCTION public.enforce_order_message_sender();

CREATE TABLE public.order_message_technician_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id uuid NOT NULL REFERENCES public.order_form_messages(id) ON DELETE CASCADE,
  submission_id uuid NOT NULL,
  company_id uuid NOT NULL,
  event_id uuid,
  technician_id uuid,
  recipient_email text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','failed','unknown','no_email','no_assignee')),
  reason text,
  graph_status int,
  attempts int NOT NULL DEFAULT 1,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz
);
CREATE UNIQUE INDEX order_msg_tech_notif_unique ON public.order_message_technician_notifications (message_id, coalesce(technician_id, '00000000-0000-0000-0000-000000000000'::uuid));
CREATE INDEX order_msg_tech_notif_submission ON public.order_message_technician_notifications (submission_id);

GRANT SELECT ON public.order_message_technician_notifications TO authenticated;
GRANT ALL ON public.order_message_technician_notifications TO service_role;
ALTER TABLE public.order_message_technician_notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Company users read technician notifications" ON public.order_message_technician_notifications
  FOR SELECT TO authenticated USING (public.user_has_company_access(auth.uid(), company_id));

CREATE OR REPLACE FUNCTION public.get_submission_fields_by_token(_token text)
RETURNS TABLE(field_key text, label text, field_type text, section_title text, section_order int, sort_order int)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT f.field_key, f.label, f.field_type, sec.title, coalesce(sec.sort_order, 0), f.sort_order
  FROM order_form_submissions s
  JOIN order_form_template_fields f ON f.template_id = s.template_id AND f.is_active
  LEFT JOIN order_form_template_sections sec ON sec.id = f.section_id
  WHERE s.public_tracking_token = _token AND s.deleted_at IS NULL
    AND f.field_type NOT IN ('heading','paragraph','divider','internal_note','hidden')
  ORDER BY coalesce(sec.sort_order, 0), f.sort_order;
$$;
GRANT EXECUTE ON FUNCTION public.get_submission_fields_by_token(text) TO anon, authenticated;