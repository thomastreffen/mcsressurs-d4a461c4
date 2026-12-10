REVOKE EXECUTE ON FUNCTION public._notif_admin_user_ids() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public._notif_admin_user_ids() TO service_role;
REVOKE EXECUTE ON FUNCTION public.account_auth_user(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.account_auth_user(uuid) TO authenticated, service_role;
REVOKE EXECUTE ON FUNCTION public.dry_run_duplicate_schedule_blocks() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.dry_run_duplicate_schedule_blocks() TO service_role;