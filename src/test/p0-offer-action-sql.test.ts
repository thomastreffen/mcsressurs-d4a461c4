// @vitest-environment node
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, expect, it } from "vitest";
const db = new PGlite();
const a = "00000000-0000-4000-8000-000000000001", b = "00000000-0000-4000-8000-000000000002", calc = "00000000-0000-4000-8000-000000000003", user = "00000000-0000-4000-8000-000000000004";
beforeAll(async () => {
  await db.exec(`CREATE ROLE authenticated; CREATE ROLE anon; CREATE ROLE service_role;
    CREATE SCHEMA auth; GRANT USAGE ON SCHEMA auth TO authenticated,anon;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$SELECT nullif(current_setting('test.uid',true),'')::uuid$$;
    CREATE TABLE calculations(id uuid,company_id uuid,department_id uuid,deleted_at timestamptz);
    CREATE TABLE user_accounts(id uuid,auth_user_id uuid,is_active boolean);
    CREATE TABLE user_permission_overrides_v2(user_account_id uuid,permission_key text,mode text,scope_company_id uuid,scope_department_id uuid);
    INSERT INTO calculations VALUES('${calc}','${a}',null,null); INSERT INTO user_accounts VALUES('${user}','${user}',true);
    CREATE FUNCTION has_company_access(uuid,uuid,text,text) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${user}'::uuid AND $2='${a}'::uuid AND current_setting('test.finance',true)='yes' AND ($4='view' OR current_setting('test.edit',true)='yes')$$;
    CREATE FUNCTION check_permission_v2_company(uuid,text,uuid) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${user}'::uuid AND $3='${a}'::uuid AND current_setting('test.action',true)='yes'$$;
    CREATE FUNCTION legacy_admin_in_company(uuid) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${a}'::uuid AND current_setting('test.admin',true)='yes'$$;
    GRANT SELECT ON calculations,user_accounts,user_permission_overrides_v2 TO authenticated;
    ALTER TABLE calculations ENABLE ROW LEVEL SECURITY;
    CREATE POLICY visible_calculation ON calculations TO authenticated USING(company_id='${a}' AND current_setting('test.object',true)='yes');`);
  await db.exec(readFileSync('drizzle/migrations/0148_p0_offer_pdf_action_authorization.sql','utf8'));
}, 30000);
afterAll(() => db.close());
async function check(settings: Record<string,string> = {}, preview = false) {
  return db.transaction(async tx => {
    for (const [key,value] of Object.entries({ uid: user, finance: 'yes', edit: 'yes', action: 'yes', admin: 'no', object: 'yes', ...settings })) await tx.query(`SELECT set_config($1,$2,true)`, [`test.${key}`,value]);
    await tx.exec('SET LOCAL ROLE authenticated');
    return (await tx.query<{ allowed: boolean }>(`SELECT can_generate_offer_pdf('${calc}',${preview}) allowed`)).rows[0].allowed;
  });
}
it('authorized admin and explicit action holder are allowed', async () => { expect(await check()).toBe(true); expect(await check({ action:'no',admin:'yes' })).toBe(true); });
it('ordinary user without action, technician and portal-like caller are denied', async () => { expect(await check({action:'no'})).toBe(false); expect(await check({uid:b})).toBe(false); });
it('wrong company or hidden object cannot be generated even by an admin', async () => { expect(await check({object:'no',admin:'yes'})).toBe(false); });
it('view-only may preview but cannot generate a new offer', async () => { expect(await check({edit:'no'},true)).toBe(true); expect(await check({edit:'no'})).toBe(false); });
it('finance denial wins over action and admin', async () => { expect(await check({finance:'no',admin:'yes'})).toBe(false); });
it('personal offer denial wins over legacy admin without changing stored roles', async () => {
  await db.exec(`INSERT INTO user_permission_overrides_v2 VALUES('${user}','offers.create','deny','${a}',null)`);
  expect(await check({admin:'yes'})).toBe(false);
  expect(await check({admin:'yes'},true)).toBe(true);
  await db.exec('DELETE FROM user_permission_overrides_v2');
});
it('foreign-company denial cannot suppress a legitimate own-company action', async () => {
  await db.exec(`INSERT INTO user_permission_overrides_v2 VALUES('${user}','offers.create','deny','${b}',null)`);
  expect(await check()).toBe(true);
  await db.exec('DELETE FROM user_permission_overrides_v2');
});
it('anonymous direct function execution is denied', async () => {
  await db.exec('SET ROLE anon');
  try { await expect(db.query(`SELECT can_generate_offer_pdf('${calc}',false)`)).rejects.toThrow(/permission denied/); } finally { await db.exec('RESET ROLE'); }
});