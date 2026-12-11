// @vitest-environment node
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { beforeAll,afterAll,it,expect } from 'vitest';
const db=new PGlite();
const U='00000000-0000-4000-8000-000000000001',S='00000000-0000-4000-8000-000000000002',A='00000000-0000-4000-8000-000000000010',B='00000000-0000-4000-8000-000000000020',D='00000000-0000-4000-8000-000000000011',DB='00000000-0000-4000-8000-000000000021',R='00000000-0000-4000-8000-000000000099';
const tables=['events','planning_projects','offers','documents','calculations','leads','order_form_submissions'];
beforeAll(async()=>{
 await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE ROLE service_role;CREATE SCHEMA auth;
 CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$SELECT nullif(current_setting('test.uid',true),'')::uuid$$;
 CREATE FUNCTION is_global_superadmin(uuid) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${S}'::uuid$$;
 CREATE FUNCTION has_company_access(uuid,uuid,text,text) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${U}'::uuid AND $2='${A}'::uuid AND $4='edit'$$;
 CREATE TABLE departments(id uuid primary key,company_id uuid,is_active boolean);
 INSERT INTO departments VALUES('${D}','${A}',true),('${DB}','${B}',true);
 CREATE TABLE user_accounts(id uuid,auth_user_id uuid,is_active boolean);INSERT INTO user_accounts VALUES('${U}','${U}',true);
 CREATE TABLE user_memberships(user_id uuid,company_id uuid,department_id uuid,is_active boolean,role_id uuid);INSERT INTO user_memberships VALUES('${U}','${A}','${D}',true,'${R}');
 CREATE TABLE user_permission_overrides_v2(user_account_id uuid,permission_key text,mode text,scope_company_id uuid,scope_department_id uuid);
 CREATE TABLE user_roles_v2(user_account_id uuid,role_id uuid,scope_company_id uuid,scope_department_id uuid);
 CREATE TABLE role_permissions(role_id uuid,permission_key text,allowed boolean);INSERT INTO role_permissions VALUES('${R}','jobs.view',true);`);
 for(const t of tables)await db.exec(`CREATE TABLE ${t}(id int,company_id uuid${t==='order_form_submissions'?'':',department_id uuid'},note text);INSERT INTO ${t}(id,company_id,note) VALUES(1,'${A}','legacy')`);
 await db.exec(readFileSync('.lovable/security-phase3c/organization-schema-proposal.sql','utf8'));
 await db.exec(readFileSync('.lovable/security-phase3c/department-permission-candidate.sql','utf8'));
 await db.exec(`SELECT set_config('test.uid','${U}',false)`);
},30000);
afterAll(()=>db.close());
it('additive proposal preserves every historical row, with no inferred department or shared default',async()=>{
 for(const t of tables)expect((await db.query(`SELECT department_id,resource_scope,note FROM ${t} WHERE id=1`)).rows).toEqual([{department_id:null,resource_scope:null,note:'legacy'}]);
});
it('company edit access may choose department for new resources in same company',async()=>{
 for(const t of tables.filter(t=>t!=='order_form_submissions'))await db.exec(`INSERT INTO ${t}(id,company_id,department_id,resource_scope) VALUES(2,'${A}','${D}','department')`);
});
it('cross-company department, missing department and conflicting shared choice are rejected server-side',async()=>{
 for(const values of [`'${A}','${DB}','department'`,`'${A}',null,'department'`,`'${A}','${D}','company_shared'`,`null,'${D}','department'`])
 await expect(db.exec(`INSERT INTO events(id,company_id,department_id,resource_scope) VALUES(3,${values})`)).rejects.toThrow(/organization_/);
});
it('another company edit and order scope override require separate authority; anonymous callers cannot choose scope',async()=>{
 await expect(db.exec(`INSERT INTO events(id,company_id,department_id,resource_scope) VALUES(4,'${B}','${DB}','department')`)).rejects.toThrow(/organization_override_forbidden/);
 await expect(db.exec(`INSERT INTO order_form_submissions(id,company_id,resource_scope) VALUES(4,'${A}','company_shared')`)).rejects.toThrow(/organization_override_forbidden/);
 await db.exec(`SELECT set_config('test.uid','',false)`);
 await expect(db.exec(`INSERT INTO events(id,company_id,resource_scope) VALUES(4,'${A}','company_shared')`)).rejects.toThrow(/organization_override_forbidden/);
 await db.exec(`SELECT set_config('test.uid','${U}',false)`);
});
it('legacy unrelated edits preserve unclassified history; no forced backfill',async()=>{
 await db.exec(`UPDATE events SET note='edited' WHERE id=1`);
 expect((await db.query('SELECT department_id,resource_scope FROM events WHERE id=1')).rows[0]).toEqual({department_id:null,resource_scope:null});
});
it('company and department role inheritance is bounded by current active company membership',async()=>{
 const allowed=async(c:string,d:string|null)=>(await db.query<{v:boolean}>(`SELECT department_permission_candidate($1,'jobs.view',$2,$3) v`,[U,c,d])).rows[0].v;
 expect(await allowed(A,D)).toBe(true);expect(await allowed(A,null)).toBe(false);expect(await allowed(B,DB)).toBe(false);
 await db.exec(`INSERT INTO user_roles_v2 VALUES('${U}','${R}','${A}',null)`);expect(await allowed(A,D)).toBe(true);expect(await allowed(A,null)).toBe(true);
 await db.exec(`INSERT INTO user_permission_overrides_v2 VALUES('${U}','jobs.view','deny','${A}','${D}')`);expect(await allowed(A,D)).toBe(false);expect(await allowed(A,null)).toBe(true);
 await db.exec(`UPDATE user_accounts SET is_active=false`);expect(await allowed(A,null)).toBe(false);
});
