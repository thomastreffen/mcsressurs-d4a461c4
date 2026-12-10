// @vitest-environment node
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, expect, it } from "vitest";

// Synthetic, isolated data only. Exercises applied SQL from migrations 0152 and 0153.
const p3 = readFileSync("drizzle/migrations/0152_phase3_company_isolation.sql", "utf8");
const p3b = readFileSync("drizzle/migrations/0153_phase3b_upload_scope_and_anon_helpers.sql", "utf8");
const scopeSql = p3.slice(0, p3.indexOf("DROP POLICY"));
const writeSql = p3b.slice(0, p3b.indexOf("DROP POLICY"));
const anonSql = p3b.slice(p3b.indexOf("DO $$"));
const A = "a0000000-0000-4000-8000-00000000000a", B = "b0000000-0000-4000-8000-00000000000b";
const EV = "e0000000-0000-4000-8000-0000000000e1";
const U = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const memberA = U(1), memberB = U(2), techB = U(3), participantB = U(4), grantB = U(5), superAdmin = U(6), inactive = U(8);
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
    CREATE FUNCTION public.is_active_hub_user() RETURNS boolean LANGUAGE sql AS $$SELECT auth.uid() IS NOT NULL AND auth.uid() <> '${inactive}'::uuid$$;
    INSERT INTO internal_companies VALUES('${A}'),('${B}');
    INSERT INTO events VALUES('${EV}','${A}');
    INSERT INTO user_memberships VALUES('${memberA}','${A}',true),('${memberB}','${B}',true),('${techB}','${B}',true),('${participantB}','${B}',true),('${grantB}','${B}',true);
    INSERT INTO technicians VALUES('${U(90)}','${techB}');
    INSERT INTO event_technicians VALUES('${EV}','${U(90)}');
    INSERT INTO job_participants VALUES('${EV}','${participantB}');
    INSERT INTO company_module_access VALUES('${grantB}','${A}','resource_plan',null,null,null);`);
  await db.exec(scopeSql);
  await db.exec(writeSql);
}, 30000);
afterAll(() => db.close());

const canWrite = async (uid: string | null, name: string) => {
  await db.exec(`SELECT set_config('test.uid', '${uid ?? ""}', false)`);
  return (await db.query<{ v: boolean }>("SELECT public.can_write_job_attachment($1) v", [name])).rows[0].v;
};
const jobFile = `${EV}/photo.jpg`, compliance = `compliance/${A}/x/r.pdf`, companyFolder = `${A}/${EV}/plan.pdf`;

it("same-company member may upload to job, company and compliance areas", async () => {
  for (const f of [jobFile, compliance, companyFolder, `project-photos/${EV}/p.jpg`]) expect(await canWrite(memberA, f)).toBe(true);
});
it("member of another company cannot upload into company A's areas", async () => {
  for (const f of [jobFile, compliance, companyFolder]) expect(await canWrite(memberB, f)).toBe(false);
});
it("cross-company technician, participant and Ressursplan grant may upload only to that job", async () => {
  for (const u of [techB, participantB, grantB]) {
    expect(await canWrite(u, jobFile)).toBe(true);
    expect(await canWrite(u, compliance)).toBe(false);
  }
});
it("unclassified paths keep today's rule; signed-out and inactive users are denied", async () => {
  expect(await canWrite(memberB, "lead-x/email-attach.pdf")).toBe(true);
  expect(await canWrite(inactive, "lead-x/email-attach.pdf")).toBe(false);
  expect(await canWrite(null, jobFile)).toBe(false);
  expect(await canWrite(superAdmin, compliance)).toBe(true);
});
it("revokes anonymous execution of internal helpers while keeping token and policy-required functions", async () => {
  await db.exec(`CREATE FUNCTION public.check_permission_v2(uuid, text) RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$SELECT false$$;
    CREATE FUNCTION public.get_submission_by_tracking_token(text) RETURNS int LANGUAGE sql SECURITY DEFINER AS $$SELECT 1$$;
    CREATE FUNCTION public.user_has_company_access(uuid, uuid) RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$SELECT false$$;
    CREATE TABLE public.notes(id int, company_id uuid); ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
    CREATE POLICY admin_notes ON public.notes USING (public.check_permission_v2(auth.uid(), 'x'));
    CREATE POLICY anon_visible ON public.notes AS RESTRICTIVE TO anon, authenticated USING (public.user_has_company_access(auth.uid(), company_id));
    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO PUBLIC;`);
  await db.exec(anonSql);
  const priv = async (role: string, fn: string) => (await db.query<{ v: boolean }>(`SELECT has_function_privilege('${role}', '${fn}', 'EXECUTE') v`)).rows[0].v;
  expect(await priv("anon", "public.check_permission_v2(uuid,text)")).toBe(false);
  expect(await priv("authenticated", "public.check_permission_v2(uuid,text)")).toBe(true);
  expect(await priv("anon", "public.get_submission_by_tracking_token(text)")).toBe(true);
  expect(await priv("anon", "public.user_has_company_access(uuid,uuid)")).toBe(true);
  const roles = (await db.query<{ policyname: string; roles: string }>("SELECT policyname, roles::text roles FROM pg_policies WHERE tablename='notes' ORDER BY 1")).rows;
  expect(roles).toEqual([{ policyname: "admin_notes", roles: "{authenticated}" }, { policyname: "anon_visible", roles: "{anon,authenticated}" }]);
});
