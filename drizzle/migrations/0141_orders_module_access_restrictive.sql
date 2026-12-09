CREATE OR REPLACE FUNCTION public.can_access_orders_module(_uid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.check_permission_v2(_uid,'module.orders') OR public.is_super_admin(_uid) OR public.has_role(_uid,'admin')
$$;
REVOKE EXECUTE ON FUNCTION public.can_access_orders_module(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.can_access_orders_module(uuid) TO authenticated, service_role;

CREATE POLICY orders_module_select_restrictive ON public.order_form_submissions AS RESTRICTIVE FOR SELECT TO authenticated
  USING (public.can_access_orders_module(auth.uid()) OR public.is_order_participant(auth.uid(), id));
CREATE POLICY orders_module_update_restrictive ON public.order_form_submissions AS RESTRICTIVE FOR UPDATE TO authenticated
  USING (public.can_access_orders_module(auth.uid()) OR public.is_order_participant(auth.uid(), id));