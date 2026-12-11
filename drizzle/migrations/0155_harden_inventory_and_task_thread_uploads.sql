CREATE OR REPLACE FUNCTION public.admin_organization_inventory(_kind text, _offset integer DEFAULT 0)
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE result jsonb;
BEGIN
  IF auth.uid() IS NULL OR NOT public.is_global_superadmin(auth.uid()) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE='42501';
  END IF;
  IF _kind IS NULL OR _offset IS NULL OR _offset < 0 OR _kind NOT IN ('events','planning_projects','offers','documents','calculations','leads','order_form_submissions') THEN
    RAISE EXCEPTION 'invalid_inventory_request' USING ERRCODE='22023';
  END IF;
  IF _kind='events' THEN
    SELECT jsonb_build_object('total',(SELECT count(*) FROM public.events),'rows',coalesce(jsonb_agg(r),'[]'::jsonb)) INTO result FROM (
      SELECT jsonb_build_object('kind','events','id',t.id,'company_id',t.company_id,'department_id',to_jsonb(t)->>'department_id','resource_scope',to_jsonb(t)->>'resource_scope','historical',(to_jsonb(t)->>'deleted_at') IS NOT NULL,
        'parents',jsonb_build_array(jsonb_build_object('kind','events','id',t.parent_project_id),jsonb_build_object('kind','planning_projects','id',t.planning_project_id),jsonb_build_object('kind','offers','id',t.offer_id),jsonb_build_object('kind','order_form_submissions','id',t.source_order_form_id))) r
      FROM public.events t ORDER BY t.id LIMIT 100 OFFSET _offset) q;
  ELSIF _kind='planning_projects' THEN
    SELECT jsonb_build_object('total',(SELECT count(*) FROM public.planning_projects),'rows',coalesce(jsonb_agg(r),'[]'::jsonb)) INTO result FROM (
      SELECT jsonb_build_object('kind','planning_projects','id',t.id,'company_id',t.company_id,'department_id',to_jsonb(t)->>'department_id','resource_scope',to_jsonb(t)->>'resource_scope','historical',(to_jsonb(t)->>'deleted_at') IS NOT NULL,
        'parents',jsonb_build_array(jsonb_build_object('kind','events','id',t.financial_project_id),jsonb_build_object('kind','events','id',t.linked_event_id))) r
      FROM public.planning_projects t ORDER BY t.id LIMIT 100 OFFSET _offset) q;
  ELSIF _kind='offers' THEN
    SELECT jsonb_build_object('total',(SELECT count(*) FROM public.offers),'rows',coalesce(jsonb_agg(r),'[]'::jsonb)) INTO result FROM (
      SELECT jsonb_build_object('kind','offers','id',t.id,'company_id',t.company_id,'department_id',to_jsonb(t)->>'department_id','resource_scope',to_jsonb(t)->>'resource_scope','historical',(to_jsonb(t)->>'deleted_at') IS NOT NULL,
        'parents',jsonb_build_array(jsonb_build_object('kind','calculations','id',t.calculation_id),jsonb_build_object('kind','leads','id',t.lead_id))) r
      FROM public.offers t ORDER BY t.id LIMIT 100 OFFSET _offset) q;
  ELSIF _kind='calculations' THEN
    SELECT jsonb_build_object('total',(SELECT count(*) FROM public.calculations),'rows',coalesce(jsonb_agg(r),'[]'::jsonb)) INTO result FROM (
      SELECT jsonb_build_object('kind','calculations','id',t.id,'company_id',t.company_id,'department_id',to_jsonb(t)->>'department_id','resource_scope',to_jsonb(t)->>'resource_scope','historical',(to_jsonb(t)->>'deleted_at') IS NOT NULL,
        'parents',jsonb_build_array(jsonb_build_object('kind','leads','id',t.lead_id),jsonb_build_object('kind','offers','id',t.parent_offer_id))) r
      FROM public.calculations t ORDER BY t.id LIMIT 100 OFFSET _offset) q;
  ELSIF _kind='documents' THEN
    SELECT jsonb_build_object('total',(SELECT count(*) FROM public.documents),'rows',coalesce(jsonb_agg(r),'[]'::jsonb)) INTO result FROM (
      SELECT jsonb_build_object('kind','documents','id',t.id,'company_id',t.company_id,'department_id',to_jsonb(t)->>'department_id','resource_scope',to_jsonb(t)->>'resource_scope','historical',(to_jsonb(t)->>'deleted_at') IS NOT NULL,
        'parents',jsonb_build_array(jsonb_build_object('kind',CASE t.entity_type WHEN 'event' THEN 'events' WHEN 'job' THEN 'events' WHEN 'project' THEN 'events' WHEN 'planning_project' THEN 'planning_projects' WHEN 'offer' THEN 'offers' WHEN 'calculation' THEN 'calculations' WHEN 'lead' THEN 'leads' ELSE 'unsupported' END,'id',t.entity_id))) r
      FROM public.documents t ORDER BY t.id LIMIT 100 OFFSET _offset) q;
  ELSIF _kind='leads' THEN
    SELECT jsonb_build_object('total',(SELECT count(*) FROM public.leads),'rows',coalesce(jsonb_agg(r),'[]'::jsonb)) INTO result FROM (
      SELECT jsonb_build_object('kind','leads','id',t.id,'company_id',t.company_id,'department_id',to_jsonb(t)->>'department_id','resource_scope',to_jsonb(t)->>'resource_scope','historical',(to_jsonb(t)->>'deleted_at') IS NOT NULL,'parents','[]'::jsonb) r
      FROM public.leads t ORDER BY t.id LIMIT 100 OFFSET _offset) q;
  ELSE
    SELECT jsonb_build_object('total',(SELECT count(*) FROM public.order_form_submissions),'rows',coalesce(jsonb_agg(r),'[]'::jsonb)) INTO result FROM (
      SELECT jsonb_build_object('kind','order_form_submissions','id',t.id,'company_id',t.company_id,'department_id',to_jsonb(t)->>'department_id','resource_scope',to_jsonb(t)->>'resource_scope','historical',(to_jsonb(t)->>'deleted_at') IS NOT NULL,
        'parents',jsonb_build_array(jsonb_build_object('kind','events','id',t.linked_event_id),jsonb_build_object('kind','events','id',t.linked_project_id),jsonb_build_object('kind','leads','id',t.source_lead_id))) r
      FROM public.order_form_submissions t ORDER BY t.id LIMIT 100 OFFSET _offset) q;
  END IF;
  RETURN result;
END $function$;
REVOKE EXECUTE ON FUNCTION public.admin_organization_inventory(text,integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_organization_inventory(text,integer) TO authenticated, service_role;

DROP POLICY IF EXISTS "Authenticated users can upload task thread files" ON storage.objects;
CREATE POLICY "Authenticated users can upload task thread files" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'task-thread-files' AND owner_id = (select auth.uid())::text AND public.storage_company_folder_access(name));