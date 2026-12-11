// @vitest-environment node
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { beforeAll, afterAll, it, expect } from 'vitest';
const sql = readFileSync('drizzle/migrations/0154_phase3c_readonly_admin_and_private_membership.sql','utf8');
const db = new PGlite();
const ADMIN='00000000-0000-4000-8000-000000000001', USER='00000000-0000-4000-8000-000000000002';
const C='00000000-0000-4000-8000-000000000010', ID='00000000-0000-4000-8000-000000000011';
beforeAll(async()=>{
 await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE ROLE service_role;CREATE SCHEMA auth;GRANT USAGE ON SCHEMA auth TO anon,authenticated;
 CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$SELECT nullif(current_setting('test.uid',true),'')::uuid$$;
 CREATE FUNCTION is_global_superadmin(uuid) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${ADMIN}'::uuid$$;
 CREATE FUNCTION user_has_company_access(uuid,uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER AS $$SELECT $1='${USER}'::uuid AND $2='${C}'::uuid$$;
 CREATE TABLE order_form_messages(id int,submission_id uuid,recipient_participant_ids uuid[],is_visible_to_customer boolean);
 CREATE TABLE order_form_participants(submission_id uuid,user_id uuid,is_active boolean,participant_type text);
 ALTER TABLE order_form_messages ENABLE ROW LEVEL SECURITY;
 CREATE POLICY public_token_mock ON order_form_messages FOR SELECT TO anon,authenticated USING (true);
 CREATE POLICY multi_recipient_external_visibility ON order_form_messages AS RESTRICTIVE FOR SELECT TO anon,authenticated USING(recipient_participant_ids IS NULL OR is_visible_to_customer OR user_has_company_access(auth.uid(),'${C}'));
 INSERT INTO order_form_messages VALUES(1,'${ID}',ARRAY['${ID}']::uuid[],true),(2,'${ID}',ARRAY['${ID}']::uuid[],false),(3,'${ID}',null,false);
 CREATE TABLE user_accounts(id uuid,auth_user_id uuid,is_active boolean);CREATE TABLE roles(id uuid,name text);
 CREATE TABLE user_memberships(user_id uuid,company_id uuid,department_id uuid,is_active boolean,role_id uuid);
 CREATE TABLE user_roles_v2(user_account_id uuid,role_id uuid,scope_company_id uuid,scope_department_id uuid);
 CREATE TABLE user_scopes(user_account_id uuid,company_id uuid,department_id uuid);
 CREATE TABLE user_permission_overrides_v2(user_account_id uuid,permission_key text,mode text,scope_company_id uuid,scope_department_id uuid);
 CREATE TABLE user_roles(user_id uuid,role text);
 INSERT INTO user_accounts VALUES('${ID}','${USER}',false);
 INSERT INTO user_memberships VALUES('${USER}','${C}',null,true,null);
 INSERT INTO user_roles VALUES('${USER}','admin');`);
 for(const k of ['events','planning_projects','offers','documents','calculations','leads','order_form_submissions']) {
  await db.exec(`CREATE TABLE ${k}(id uuid,company_id uuid,department_id uuid,deleted_at timestamptz,parent_project_id uuid,planning_project_id uuid,offer_id uuid,source_order_form_id uuid,financial_project_id uuid,linked_event_id uuid,calculation_id uuid,lead_id uuid,parent_offer_id uuid,entity_type text,entity_id uuid,linked_project_id uuid,source_lead_id uuid);INSERT INTO ${k}(id,company_id) VALUES('${ID}','${C}')`);
 }
 await db.exec(`GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon,authenticated`);
 await db.exec(sql);
},30000);
afterAll(()=>db.close());
const as=async(role:string,uid:string|null,query:string)=>db.transaction(async tx=>{
 await tx.exec(`SET LOCAL ROLE ${role};SELECT set_config('test.uid','${uid??''}',true)`);return tx.query<{v:any;id?:number}>(query);
});
it('anonymous helper is closed, signed-in helper remains',async()=>{
 await expect(as('anon',null,`SELECT user_has_company_access('${USER}','${C}')`)).rejects.toThrow(/permission denied/);
 expect((await as('authenticated',USER,`SELECT user_has_company_access('${USER}','${C}') v`)).rows[0]).toEqual({v:true});
});
it('public message guard preserves shared and legacy branches without leaking internal multi-recipient messages',async()=>{
 expect((await as('anon',null,'SELECT id FROM order_form_messages ORDER BY id')).rows).toEqual([{id:1},{id:3}]);
 expect((await as('authenticated',USER,'SELECT id FROM order_form_messages ORDER BY id')).rows).toEqual([{id:1},{id:2},{id:3}]);
 expect((await as('authenticated',ADMIN,'SELECT id FROM order_form_messages ORDER BY id')).rows).toEqual([{id:1},{id:3}]);
});
it('assigned internal participant from another company retains exact message access',async()=>{
 await db.exec(`INSERT INTO order_form_participants VALUES('${ID}','${ADMIN}',true,'technician')`);
 expect((await as('authenticated',ADMIN,'SELECT id FROM order_form_messages ORDER BY id')).rows).toHaveLength(3);
 await db.exec(`UPDATE order_form_participants SET is_active=false`);
 expect((await as('authenticated',ADMIN,'SELECT id FROM order_form_messages ORDER BY id')).rows).toHaveLength(2);
});
it('all seven inventory types work without reading content or modifying resources',async()=>{
 for(const k of ['events','planning_projects','offers','documents','calculations','leads','order_form_submissions']) {
  const r=await as('authenticated',ADMIN,`SELECT admin_organization_inventory('${k}',0) v`);
  expect(r.rows[0].v).toMatchObject({total:1,rows:[{id:ID,company_id:C,resource_scope:null}]});
 }
});
it('inventory and account overview reject non-admin and anonymous access',async()=>{
 for(const query of [`SELECT admin_organization_inventory('events',0)`,`SELECT admin_user_access_context('${ID}')`]) {
  await expect(as('authenticated',USER,query)).rejects.toThrow(/forbidden/);
  await expect(as('anon',null,query)).rejects.toThrow(/permission denied/);
 }
});
it('invalid table input is rejected; pagination does not pretend missing rows are a complete inventory',async()=>{
 await expect(as('authenticated',ADMIN,`SELECT admin_organization_inventory('user_accounts',0)`)).rejects.toThrow(/invalid_inventory/);
 expect((await as('authenticated',ADMIN,`SELECT admin_organization_inventory('events',100) v`)).rows[0].v).toEqual({total:1,rows:[]});
});
it('inactive account and remaining role are presented separately; no reactivation',async()=>{
 expect((await as('authenticated',ADMIN,`SELECT admin_user_access_context('${ID}') v`)).rows[0].v).toMatchObject({account_active:false,legacy_roles:['admin'],memberships:[{company_id:C,active:true}]});
 expect((await db.query('SELECT is_active FROM user_accounts')).rows[0]).toEqual({is_active:false});
});
