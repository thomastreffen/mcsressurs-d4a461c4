// @vitest-environment node
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, expect, it } from "vitest";

// Synthetic, isolated data only. Exercises the applied SQL from migration 0152.
const sql = readFileSync("drizzle/migrations/0152_phase3_company_isolation.sql", "utf8");
const attachmentSql = sql.slice(0, sql.indexOf("DROP POLICY"));
const revokeSql = sql.slice(sql.indexOf("DO $$"));
const A = "a0000000-0000-4000-8000-00000000000a"; // company A
const B = "b0000000-0000-4000-8000-00000000000b"; // company B
const EV = "e0000000-0000-4000-8000-0000000000e1"; // job in A
const TASK = "70000000-0000-4000-8000-000000000071";
const U = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const memberA = U(1), memberB = U(2), techB = U(3), participantB = U(4), grantB = U(5), superAdmin = U(6), ownerB = U(7);
const db = new PGlite();

beforeAll(async () => {
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
    CREATE SCHEMA auth;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$SELECT nullif(current_setting('test.uid', true),'')::uuid$$;
    CREATE TABLE events(id uuid primary key, company_id uuid);
    CREATE TABLE job_tasks(id uuid, job_id uuid);
    CREATE TABLE internal_companies(id uuid);
    CREATE TABLE planning_projects(id uuid, company_id uuid);
    CREATE TABLE user_memberships(user_id uuid, company_id uuid, is_active boolean);
    CREATE TABLE technicians(id uuid, user_id uuid);
    CREATE TABLE event_technicians(event_id uuid, technician_id uuid);
    CREATE TABLE job_participants(job_id uuid, user_id uuid);
    CREATE TABLE company_module_access(user_id uuid, company_id uuid, module text, revoked_at timestamptz, valid_from timestamptz, valid_to timestamptz);
    CREATE FUNCTION is_global_superadmin(uuid) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${superAdmin}'::uuid$$;
    INSERT INTO internal_companies VALUES('${A}'),('${B}');
    INSERT INTO events VALUES('${EV}','${A}');
    INSERT INTO job_tasks VALUES('${TASK}','${EV}');
    INSERT INTO user_memberships VALUES('${memberA}','${A}',true),('${memberB}','${B}',true),('${techB}','${B}',true),('${participantB}','${B}',true),('${grantB}','${B}',true),('${ownerB}','${B}',true);
    INSERT INTO technicians VALUES('${U(90)}','${techB}');
    INSERT INTO event_technicians VALUES('${EV}','${U(90)}');
    INSERT INTO job_participants VALUES('${EV}','${participantB}');
    INSERT INTO company_module_access VALUES('${grantB}','${A}','resource_plan',null,null,null);`);
  await db.exec(attachmentSql);
}, 30000);
afterAll(() => db.close());

const can = async (uid: string | null, name: string, owner: string | null = null) => {
  await db.exec(`SELECT set_config('test.uid', '${uid ?? ""}', false)`);
  const r = await db.query<{ v: boolean }>("SELECT public.can_read_job_attachment($1, $2) v", [name, owner]);
  return r.rows[0].v;
};
const jobFile = `${EV}/photo.jpg`;
const companyJobFile = `${A}/${EV}/plan.pdf`;
const complianceFile = `compliance/${A}/x/report.pdf`;

it("same-company member reads job, company and compliance files", async () => {
  for (const f of [jobFile, companyJobFile, complianceFile, `service-journals/${EV}/j.pdf`, `task-files/${TASK}/n.txt`]) expect(await can(memberA, f)).toBe(true);
});
it("another company's member is denied", async () => {
  for (const f of [jobFile, companyJobFile, complianceFile]) expect(await can(memberB, f)).toBe(false);
});
it("assigned technician and explicit job participant from another company read only that job", async () => {
  expect(await can(techB, jobFile)).toBe(true);
  expect(await can(participantB, companyJobFile)).toBe(true);
  expect(await can(techB, complianceFile)).toBe(false);
});
it("Ressursplan grant covers job files only, not compliance documents", async () => {
  expect(await can(grantB, jobFile)).toBe(true);
  expect(await can(grantB, complianceFile)).toBe(false);
});
it("revoked or expired grant is denied", async () => {
  await db.exec(`UPDATE company_module_access SET revoked_at = now()`);
  expect(await can(grantB, jobFile)).toBe(false);
  await db.exec(`UPDATE company_module_access SET revoked_at = null, valid_to = now() - interval '1 day'`);
  expect(await can(grantB, jobFile)).toBe(false);
  await db.exec(`UPDATE company_module_access SET valid_to = null`);
});
it("uploader keeps own file; unclassified files stay within the uploader's companies", async () => {
  expect(await can(ownerB, complianceFile, ownerB)).toBe(true);
  expect(await can(memberB, "email/x.pdf", ownerB)).toBe(true);
  expect(await can(memberA, "email/x.pdf", ownerB)).toBe(false);
  expect(await can(memberA, "sync-temp/x/price.txt", null)).toBe(false);
});
it("superadmin keeps access and signed-out caller is denied", async () => {
  expect(await can(superAdmin, complianceFile)).toBe(true);
  expect(await can(null, jobFile)).toBe(false);
});
it("anonymous execution of internal helpers is removed while signed-in access is preserved", async () => {
  await db.exec(`CREATE FUNCTION public.sweep_orphan_schedule_blocks() RETURNS int LANGUAGE sql SECURITY DEFINER AS $$SELECT 1$$;
    CREATE FUNCTION public.get_submission_by_tracking_token(text) RETURNS int LANGUAGE sql SECURITY DEFINER AS $$SELECT 1$$;
    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;`);
  await db.exec(revokeSql);
  const priv = async (role: string, fn: string) => (await db.query<{ v: boolean }>(`SELECT has_function_privilege('${role}', '${fn}', 'EXECUTE') v`)).rows[0].v;
  expect(await priv("anon", "public.sweep_orphan_schedule_blocks()")).toBe(false);
  expect(await priv("authenticated", "public.sweep_orphan_schedule_blocks()")).toBe(true);
  expect(await priv("anon", "public.get_submission_by_tracking_token(text)")).toBe(true);
});
