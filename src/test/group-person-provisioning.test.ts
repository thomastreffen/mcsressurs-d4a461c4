// @vitest-environment node
import { PGlite } from '@electric-sql/pglite';
import { readFileSync,readdirSync } from 'node:fs';
import { beforeAll,afterAll,it,expect } from 'vitest';
const SUPER='10000000-0000-0000-0000-000000000001',TECH='10000000-0000-0000-0000-000000000002',A='20000000-0000-0000-0000-000000000001',B='20000000-0000-0000-0000-000000000002',D='30000000-0000-0000-0000-000000000001',ROLE='40000000-0000-0000-0000-000000000001';
let db:PGlite;
beforeAll(async()=>{
 db=new PGlite();
 await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE ROLE service_role;CREATE SCHEMA auth;GRANT USAGE ON SCHEMA auth TO authenticated;
 CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 CREATE TABLE auth.users(id uuid PRIMARY KEY,email text);
 CREATE FUNCTION is_global_superadmin(uuid) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${SUPER}'::uuid$$;
 CREATE TABLE internal_companies(id uuid PRIMARY KEY,name text,is_active boolean);
 CREATE TABLE departments(id uuid PRIMARY KEY,company_id uuid,name text,is_active boolean);
 CREATE TABLE roles(id uuid PRIMARY KEY,name text);
 CREATE TABLE people(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),full_name text,email text,is_active boolean);
 CREATE TABLE employment_profiles(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),person_id uuid,company_id uuid,department_id uuid,relationship_type text,is_primary boolean,is_plannable_resource boolean,include_in_hms_people boolean,archived_at timestamptz);
 CREATE TABLE user_accounts(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),person_id uuid,auth_user_id uuid,company_id uuid,is_active boolean);
 CREATE TABLE user_roles_v2(user_account_id uuid,role_id uuid,scope_company_id uuid,scope_department_id uuid);
 CREATE TABLE user_scopes(user_account_id uuid,company_id uuid,department_id uuid);
 CREATE TABLE user_memberships(user_id uuid,company_id uuid,department_id uuid,role_id uuid,is_active boolean);
 CREATE TABLE technicians(user_id uuid,name text,email text,microsoft_user_id text,is_plannable_resource boolean);
 CREATE TABLE audit_log(actor_user_account_id uuid,action text,target_type text,target_id text,metadata jsonb);
 INSERT INTO internal_companies VALUES('${A}','A',true),('${B}','B',true);
 INSERT INTO departments VALUES('${D}','${A}','Rud',true);INSERT INTO roles VALUES('${ROLE}','Montør');
 INSERT INTO auth.users VALUES('${TECH}','synthetic@example.test');`);
 const f=readdirSync('drizzle/migrations').find(f=>f.endsWith('_group_person_import_and_bulk_preview.sql'))!;
 await db.exec(readFileSync(`drizzle/migrations/${f}`,'utf8'));
},120000);
afterAll(()=>db.close());
const row=(patch:any={})=>({microsoftId:'ms',name:'Synthetic',email:'synthetic@example.test',company_id:A,department_id:D,role_id:ROLE,relationship_type:'employee',is_plannable_resource:false,include_in_hms_people:false,...patch});
const importCall=(actor:string,r:any)=>db.query(`select complete_person_import($1,$2,$3::jsonb) v`,[actor,TECH,JSON.stringify(r)]);
const as=(u:string,role:string,fn:(tx:any)=>Promise<any>)=>db.transaction(async tx=>{await tx.exec(`SET LOCAL ROLE ${role};SELECT set_config('request.jwt.claim.sub','${u}',true)`);return fn(tx);});
let profile:any;
it('direkte API: anon og montør kan ikke importere eller masseendre',async()=>{
 await expect(as(TECH,'authenticated',tx=>tx.query(`select complete_person_import($1,$2,$3::jsonb)`,[TECH,TECH,JSON.stringify(row())]))).rejects.toThrow(/permission denied/);
 await expect(importCall(TECH,row())).rejects.toThrow(/forbidden/);
 await expect(as(TECH,'authenticated',tx=>tx.query(`select preview_employment_bulk('[]')`))).rejects.toThrow(/forbidden/);
 await expect(as('','anon',tx=>tx.query(`select preview_employment_bulk('[]')`))).rejects.toThrow(/permission denied/);
});
it('avviser cross-tenant avdeling, manglende primærvalg og falsk ekstern tilknytning før lagring',async()=>{
 await expect(importCall(SUPER,row({company_id:B}))).rejects.toThrow(/invalid_department/);
 await expect(importCall(SUPER,row({department_id:null}))).rejects.toThrow(/department_required/);
 await expect(importCall(SUPER,row({relationship_type:'external_access'}))).rejects.toThrow(/invalid_import/);
 expect((await db.query('select * from people')).rows).toHaveLength(0);
});
it('samlet import gir én primær arbeidsgiver og selskaps-/avdelingsavgrenset rolle',async()=>{
 await importCall(SUPER,row());
 profile=(await db.query<any>('select * from employment_profiles')).rows[0];
 expect(profile).toMatchObject({company_id:A,department_id:D,is_primary:true,is_plannable_resource:false,include_in_hms_people:false});
 expect((await db.query('select * from user_roles_v2')).rows[0]).toMatchObject({scope_company_id:A,scope_department_id:D});
 expect((await db.query('select * from user_memberships')).rows).toHaveLength(1);
 expect((await db.query('select * from audit_log')).rows).toHaveLength(1);
});
it('nytt forsøk overskriver aldri eksisterende tilgang eller arbeidsgiver',async()=>{
 await expect(importCall(SUPER,row({company_id:B,department_id:null}))).rejects.toThrow(/duplicate_existing_person/);
 expect((await db.query<any>('select * from employment_profiles')).rows[0]).toMatchObject({company_id:A});
});
const expected=()=>({company_id:profile.company_id,department_id:profile.department_id,relationship_type:profile.relationship_type,is_primary:profile.is_primary,is_plannable_resource:profile.is_plannable_resource,include_in_hms_people:profile.include_in_hms_people});
const bulk=(items:any[],apply=false)=>as(SUPER,'authenticated',tx=>tx.query(`select preview_employment_bulk($1::jsonb,$2) v`,[JSON.stringify(items),apply]));
it('forhåndsvisning skriver ingenting, bekreftet masseendring logger bare valgte felt',async()=>{
 const items=[{id:profile.id,expected:expected(),patch:{include_in_hms_people:true}}];
 const p=await bulk(items);expect(p.rows[0].v[0].after.include_in_hms_people).toBe(true);
 expect((await db.query<any>('select * from employment_profiles')).rows[0].include_in_hms_people).toBe(false);
 await bulk(items,true);
 expect((await db.query('select * from audit_log')).rows).toHaveLength(2);
 expect((await db.query<any>('select * from employment_profiles')).rows[0]).toMatchObject({company_id:A,is_primary:true,include_in_hms_people:true});
});
it('utdatert forhåndsvisning, selskapsflytting og duplikatvalg avvises',async()=>{
 await expect(bulk([{id:profile.id,expected:expected(),patch:{is_plannable_resource:true}}],true)).rejects.toThrow(/stale_preview/);
 await expect(bulk([{id:profile.id,expected:expected(),patch:{company_id:B}}],true)).rejects.toThrow(/unsupported_change/);
 const x={id:profile.id,expected:expected(),patch:{include_in_hms_people:false}};
 await expect(bulk([x,x],true)).rejects.toThrow(/duplicate_selection/);
});
it('hele batchen rulles tilbake ved ugyldig senere rad',async()=>{
 const current=(await db.query<any>('select * from employment_profiles')).rows[0];
 const exp={...expected(),include_in_hms_people:true};
 await expect(bulk([{id:profile.id,expected:exp,patch:{include_in_hms_people:false}},{id:'ffffffff-ffff-ffff-ffff-ffffffffffff',expected:exp,patch:{is_plannable_resource:true}}],true)).rejects.toThrow(/employment_not_active/);
 expect((await db.query<any>('select * from employment_profiles')).rows[0].include_in_hms_people).toBe(current.include_in_hms_people);
 expect((await db.query('select * from audit_log')).rows).toHaveLength(2);
});
