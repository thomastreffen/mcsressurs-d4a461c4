// @vitest-environment node
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, expect, it } from "vitest";
const db = new PGlite();
const uid = "00000000-0000-4000-8000-000000000001";
beforeAll(async () => {
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
    CREATE SCHEMA auth; GRANT USAGE ON SCHEMA auth TO authenticated;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$SELECT '${uid}'::uuid$$;
    CREATE FUNCTION public._notif_admin_user_ids() RETURNS SETOF uuid LANGUAGE sql SECURITY DEFINER AS $$SELECT '${uid}'::uuid$$;
    CREATE FUNCTION public.account_auth_user(uuid) RETURNS uuid LANGUAGE sql SECURITY DEFINER AS $$SELECT '${uid}'::uuid$$;
    CREATE FUNCTION public.dry_run_duplicate_schedule_blocks() RETURNS integer LANGUAGE sql SECURITY DEFINER AS $$SELECT 1$$;
    CREATE FUNCTION public.get_submission_by_tracking_token(text) RETURNS text LANGUAGE sql SECURITY DEFINER AS $$SELECT CASE WHEN $1='synthetic-valid-token' THEN 'synthetic-order' ELSE NULL END$$;
    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon,authenticated,service_role;
    CREATE TABLE protected_rows(id uuid,owner_account uuid);
    INSERT INTO protected_rows VALUES('${uid}','${uid}');
    ALTER TABLE protected_rows ENABLE ROW LEVEL SECURITY;
    GRANT SELECT ON protected_rows TO authenticated;
    CREATE POLICY own_account ON protected_rows TO authenticated USING(account_auth_user(owner_account)=auth.uid());`);
  await db.exec(readFileSync("drizzle/migrations/0147_p0_internal_rpc_execution_limits.sql", "utf8"));
}, 30000);
afterAll(() => db.close());
const call = async (role: string, expression: string) => {
  await db.exec(`SET ROLE ${role}`);
  try { return await db.query(`SELECT ${expression} value`); } finally { await db.exec("RESET ROLE"); }
};
it.each(["_notif_admin_user_ids()", `account_auth_user('${uid}')`, "dry_run_duplicate_schedule_blocks()"])("anonymous direct RPC %s is denied by applied SQL", async (expression) => {
  await expect(call("anon", expression)).rejects.toThrow(/permission denied/);
});
it.each(["_notif_admin_user_ids()", "dry_run_duplicate_schedule_blocks()"])("ordinary authenticated direct RPC %s is service-only", async (expression) => {
  await expect(call("authenticated", expression)).rejects.toThrow(/permission denied/);
});
it.each(["_notif_admin_user_ids()", `account_auth_user('${uid}')`, "dry_run_duplicate_schedule_blocks()"])("service internal RPC %s remains callable", async (expression) => {
  expect((await call("service_role", expression)).rows).toHaveLength(1);
});
it("authenticated policy helper and own-row policy still work", async () => {
  await db.exec("SET ROLE authenticated");
  try { expect((await db.query("SELECT id FROM protected_rows")).rows).toEqual([{ id: uid }]); } finally { await db.exec("RESET ROLE"); }
});
it("legitimate anonymous token RPC is preserved, invalid token yields no object", async () => {
  expect((await call("anon", "get_submission_by_tracking_token('synthetic-valid-token')")).rows).toEqual([{ value: "synthetic-order" }]);
  expect((await call("anon", "get_submission_by_tracking_token('invalid')")).rows).toEqual([{ value: null }]);
});