// @vitest-environment node
// Synthetic users only: superadmin, Rune-equivalent (company admin with personal allows),
// technician, cross-tenant member with a global role, external (anon).
import { PGlite } from "@electric-sql/pglite";
import { readFileSync, readdirSync } from "node:fs";
import { beforeAll, afterAll, it, expect } from "vitest";
const A = "a0000000-0000-0000-0000-000000000001"; // company A (MCS Service-like)
const B = "b0000000-0000-0000-0000-000000000001"; // company B (BusBar-like)
const SUPER = "10000000-0000-0000-0000-00000000000a", RUNE = "10000000-0000-0000-0000-00000000000b",
  TECH = "10000000-0000-0000-0000-00000000000c", CROSS = "10000000-0000-0000-0000-00000000000d", LEGACY = "10000000-0000-0000-0000-00000000000e";
const acc = (u: string) => u.replace("10000000", "20000000");
let db: PGlite;
const file = readdirSync("drizzle/migrations").find((f) => f.endsWith("_company_scoped_module_access_and_snapshots.sql"))!;
beforeAll(async () => {
  db = new PGlite();
  await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE ROLE service_role;CREATE SCHEMA auth;GRANT USAGE ON SCHEMA auth TO anon,authenticated;
  CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
  CREATE TABLE app_modules(key text PRIMARY KEY,label text,permission_key text,company_module text,self_service boolean DEFAULT false,status text);
  INSERT INTO app_modules VALUES('orders','Bestillinger','module.orders',null,false,'active'),('hms','HMS','module.hms','hms',false,'active'),('planning','Planlegging',null,'planning',true,'active'),('products','x','module.products',null,false,'retired');
  CREATE TABLE module_settings(module_key text,is_enabled boolean);
  CREATE TABLE user_accounts(id uuid PRIMARY KEY,auth_user_id uuid,is_active boolean);
  CREATE TABLE user_memberships(user_id uuid,company_id uuid,is_active boolean);
  CREATE TABLE user_permission_overrides_v2(user_account_id uuid,permission_key text,mode text,scope_company_id uuid);
  CREATE TABLE user_roles_v2(user_account_id uuid,role_id uuid,scope_company_id uuid);
  CREATE TABLE role_permissions(role_id uuid,permission_key text,allowed boolean);
  CREATE TABLE legacy_roles(user_id uuid,role text);
  CREATE TABLE company_grants(user_id uuid,company_id uuid,module text);
  CREATE FUNCTION has_role(uuid,text) RETURNS boolean LANGUAGE sql AS $$SELECT EXISTS(SELECT 1 FROM legacy_roles WHERE user_id=$1 AND role=$2)$$;
  CREATE FUNCTION is_global_superadmin(uuid) RETURNS boolean LANGUAGE sql AS $$SELECT has_role($1,'super_admin')$$;
  CREATE FUNCTION is_company_member(uuid,uuid) RETURNS boolean LANGUAGE sql AS $$SELECT EXISTS(SELECT 1 FROM user_memberships WHERE user_id=$1 AND company_id=$2 AND is_active)$$;
  CREATE FUNCTION has_company_access(uuid,uuid,text,text) RETURNS boolean LANGUAGE sql AS $$SELECT EXISTS(SELECT 1 FROM company_grants WHERE user_id=$1 AND company_id=$2 AND module=$3)$$;
  CREATE FUNCTION check_permission_v2_company(_u uuid,_p text,_c uuid) RETURNS boolean LANGUAGE sql AS $$SELECT COALESCE((SELECT o.mode='allow' FROM user_permission_overrides_v2 o JOIN user_accounts a ON a.id=o.user_account_id WHERE a.auth_user_id=_u AND o.permission_key=_p AND (o.scope_company_id IS NULL OR o.scope_company_id=_c) ORDER BY (o.scope_company_id IS NOT NULL) DESC LIMIT 1),(SELECT bool_or(rp.allowed) FROM user_roles_v2 r JOIN user_accounts a ON a.id=r.user_account_id JOIN role_permissions rp ON rp.role_id=r.role_id WHERE a.auth_user_id=_u AND rp.permission_key=_p AND (r.scope_company_id IS NULL OR r.scope_company_id=_c)),false)$$;
  CREATE FUNCTION check_permission_v2(_u uuid,_p text) RETURNS boolean LANGUAGE sql AS $$SELECT EXISTS(SELECT 1 FROM user_permission_overrides_v2 o JOIN user_accounts a ON a.id=o.user_account_id WHERE a.auth_user_id=_u AND o.permission_key=_p AND o.mode='allow')$$;
  INSERT INTO user_accounts SELECT ('2'||substr(u::text,2))::uuid,u,true FROM unnest(ARRAY['${SUPER}','${RUNE}','${TECH}','${CROSS}','${LEGACY}']::uuid[]) u;
  INSERT INTO legacy_roles VALUES('${SUPER}','super_admin'),('${LEGACY}','admin');
  INSERT INTO user_memberships VALUES('${RUNE}','${A}',true),('${TECH}','${A}',true),('${CROSS}','${B}',true),('${LEGACY}','${A}',true),('${SUPER}','${A}',true);
  INSERT INTO user_permission_overrides_v2 VALUES('${acc(RUNE)}','module.orders','allow','${A}'),('${acc(RUNE)}','admin.manage_users','allow',null),('${acc(TECH)}','module.hms','deny','${A}');
  INSERT INTO role_permissions VALUES('${A}','module.orders',true),('${A}','module.hms',true);
  INSERT INTO user_roles_v2 VALUES('${acc(CROSS)}','${A}',null),('${acc(TECH)}','${A}','${A}');
  INSERT INTO company_grants VALUES('${RUNE}','${A}','hms'),('${RUNE}','${A}','planning'),('${TECH}','${A}','hms');`);
  await db.exec(readFileSync(`drizzle/migrations/${file}`, "utf8"));
}, 120000);
afterAll(() => db.close());
const q = async (sql: string) => (await db.query<{ v: boolean }>(sql)).rows[0].v;
it("cross-tenant: global role scope never reaches another company's module data", async () => {
  expect(await q(`select has_app_module_access('${CROSS}','orders','${A}') v`)).toBe(false);
  expect(await q(`select can_access_order_company('${CROSS}','${A}') v`)).toBe(false);
  expect(await q(`select has_app_module_access('${CROSS}','orders','${B}') v`)).toBe(true);
});
it("Rune-equivalent keeps own-company access but gets no extra company", async () => {
  expect(await q(`select can_access_order_company('${RUNE}','${A}') v`)).toBe(true);
  expect(await q(`select can_access_order_company('${RUNE}','${B}') v`)).toBe(false);
  expect(await q(`select has_app_module_access('${RUNE}','planning','${B}') v`)).toBe(false);
});
it("personal deny beats role allow; retired and unknown modules fail closed", async () => {
  expect(await q(`select has_app_module_access('${TECH}','hms','${A}') v`)).toBe(false);
  expect(await q(`select has_app_module_access('${SUPER}','products','${A}') v`)).toBe(false);
  expect(await q(`select has_app_module_access('${SUPER}','ukjent','${A}') v`)).toBe(false);
});
it("matrix names the source of each decision", async () => {
  const rows = (await db.query<{ module_key: string; source: string; allowed: boolean }>(`select module_key,source,allowed from _access_matrix('${acc(TECH)}')`)).rows;
  expect(rows.find((r) => r.module_key === "hms")).toMatchObject({ source: "personal_deny", allowed: false });
  expect(rows.find((r) => r.module_key === "orders")).toMatchObject({ source: "role", allowed: true });
  const leg = (await db.query<{ source: string }>(`select source from _access_matrix('${acc(LEGACY)}') where module_key='orders'`)).rows[0];
  expect(leg.source).toBe("legacy_admin");
});
it("admin view: technician forbidden, Rune-equivalent limited to own companies, anon cannot execute", async () => {
  await db.query(`GRANT SELECT ON ALL TABLES IN SCHEMA public TO authenticated`);
  const as = async (u: string, sql: string) => db.transaction(async (tx) => { await tx.exec(`SET LOCAL ROLE authenticated;SELECT set_config('request.jwt.claim.sub','${u}',true)`); return tx.query<{ company_id: string }>(sql); });
  await expect(as(TECH, `select * from admin_effective_module_access('${acc(RUNE)}')`)).rejects.toThrow(/forbidden/);
  expect((await as(RUNE, `select * from admin_effective_module_access('${acc(CROSS)}')`)).rows).toHaveLength(0);
  expect((await as(RUNE, `select * from admin_effective_module_access('${acc(TECH)}')`)).rows.length).toBeGreaterThan(0);
  await expect(db.transaction(async (tx) => { await tx.exec(`SET LOCAL ROLE anon`); await tx.query(`select * from admin_effective_module_access('${acc(RUNE)}')`); })).rejects.toThrow(/permission denied/);
});
it("snapshot diff reports exactly the changed decision", async () => {
  const a = await db.query<{ id: string }>(`select take_access_snapshot('a') id`);
  await db.exec(`delete from user_permission_overrides_v2 where user_account_id='${acc(TECH)}'`);
  const b = await db.query<{ id: string }>(`select take_access_snapshot('b') id`);
  const d = (await db.query<{ module_key: string; after_source: string }>(`select * from access_snapshot_diff('${a.rows[0].id}','${b.rows[0].id}')`)).rows;
  expect(d).toEqual([expect.objectContaining({ module_key: "hms", after_source: "role" })]);
});
