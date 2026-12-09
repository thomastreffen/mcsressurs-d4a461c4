CREATE OR REPLACE FUNCTION public.limit_order_participant_updates()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE allowed text[] := ARRAY['last_activity_at','customer_last_viewed_at','customer_last_reply_at','last_customer_message_at','updated_at'];
BEGIN
  IF auth.uid() IS NULL OR public.can_access_orders_module(auth.uid()) THEN RETURN NEW; END IF;
  IF (to_jsonb(NEW) - allowed) IS DISTINCT FROM (to_jsonb(OLD) - allowed) THEN
    RAISE EXCEPTION 'order_update_requires_orders_module' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.limit_order_participant_updates() FROM public, anon, authenticated;
CREATE TRIGGER trg_limit_order_participant_updates BEFORE UPDATE ON public.order_form_submissions
  FOR EACH ROW EXECUTE FUNCTION public.limit_order_participant_updates();

CREATE POLICY orders_participants_insert_restrictive ON public.order_form_participants AS RESTRICTIVE FOR INSERT TO authenticated
  WITH CHECK (public.can_access_orders_module(auth.uid()));
CREATE POLICY orders_participants_update_restrictive ON public.order_form_participants AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.can_access_orders_module(auth.uid()));
CREATE POLICY orders_participants_delete_restrictive ON public.order_form_participants AS RESTRICTIVE FOR DELETE TO authenticated
  USING (public.can_access_orders_module(auth.uid()));