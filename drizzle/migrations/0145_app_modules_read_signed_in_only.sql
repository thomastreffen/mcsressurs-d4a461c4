DROP POLICY IF EXISTS "Signed-in users read module register" ON public.app_modules;
CREATE POLICY "Signed-in users read module register" ON public.app_modules
FOR SELECT TO authenticated
USING (auth.uid() IS NOT NULL AND EXISTS (SELECT 1 FROM public.user_accounts ua WHERE ua.auth_user_id = auth.uid()));