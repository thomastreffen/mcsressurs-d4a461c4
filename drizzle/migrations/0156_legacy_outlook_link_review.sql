CREATE TABLE public.outlook_link_review_audit (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  schedule_block_id uuid NOT NULL,
  decision text NOT NULL CHECK (decision IN ('confirmed','rejected')),
  project_id uuid,
  previous_match_state text,
  previous_match_reason text,
  decided_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.outlook_link_review_audit ENABLE ROW LEVEL SECURITY;
CREATE INDEX outlook_link_review_audit_block_idx ON public.outlook_link_review_audit (schedule_block_id);
CREATE POLICY "Superadmin reads link review audit" ON public.outlook_link_review_audit
  FOR SELECT TO authenticated USING ((select public.is_global_superadmin((select auth.uid()))));

CREATE OR REPLACE FUNCTION public.list_legacy_outlook_links()
RETURNS TABLE (id uuid, technician_id uuid, technician_name text, start_at timestamptz, end_at timestamptz, outlook_subject text, project_id uuid, project_label text, match_state text, match_reason text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_global_superadmin(auth.uid()) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE='42501';
  END IF;
  RETURN QUERY
  SELECT b.id, b.technician_id, t.name::text, b.start_at, b.end_at, coalesce(b.outlook_subject, b.title)::text, b.project_id,
         trim(coalesce(e.project_number::text, '') || ' ' || coalesce(e.title, ''))::text, b.match_state::text, b.match_reason::text
  FROM public.schedule_blocks b
  LEFT JOIN public.technicians t ON t.id = b.technician_id
  LEFT JOIN public.events e ON e.id = b.project_id
  WHERE b.source = 'outlook' AND b.deleted_at IS NULL AND b.project_id IS NOT NULL
    AND b.match_state IN ('auto','external') AND coalesce(b.match_reason,'') NOT LIKE 'MCS_BLOCK_ID%'
  ORDER BY b.start_at DESC;
END $$;

CREATE OR REPLACE FUNCTION public.review_legacy_outlook_link(_block_id uuid, _confirm boolean)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE b record;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_global_superadmin(auth.uid()) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE='42501';
  END IF;
  SELECT * INTO b FROM public.schedule_blocks WHERE id = _block_id AND source = 'outlook' AND deleted_at IS NULL
    AND project_id IS NOT NULL AND match_state IN ('auto','external') AND coalesce(match_reason,'') NOT LIKE 'MCS_BLOCK_ID%' FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'not_reviewable' USING ERRCODE='22023'; END IF;
  INSERT INTO public.outlook_link_review_audit (schedule_block_id, decision, project_id, previous_match_state, previous_match_reason, decided_by)
  VALUES (b.id, CASE WHEN _confirm THEN 'confirmed' ELSE 'rejected' END, b.project_id, b.match_state, b.match_reason, auth.uid());
  IF _confirm THEN
    UPDATE public.schedule_blocks SET match_state = 'confirmed', match_reason = 'Bekreftet ved gjennomgang', match_confidence = 100, updated_at = now() WHERE id = b.id;
  ELSE
    UPDATE public.schedule_blocks SET match_state = 'external_confirmed', project_id = NULL, suggested_project_id = NULL, match_reason = 'Feil kobling fjernet manuelt', updated_at = now() WHERE id = b.id;
  END IF;
END $$;

REVOKE EXECUTE ON FUNCTION public.list_legacy_outlook_links() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.review_legacy_outlook_link(uuid, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.list_legacy_outlook_links() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.review_legacy_outlook_link(uuid, boolean) TO authenticated, service_role;