// @vitest-environment node
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { beforeAll,afterAll,it,expect } from "vitest";
const U="10000000-0000-0000-0000-000000000001",E="10000000-0000-0000-0000-000000000002",S="20000000-0000-0000-0000-000000000001",C="30000000-0000-0000-0000-000000000001",T="30000000-0000-0000-0000-000000000002",I="30000000-0000-0000-0000-000000000003",TECH="40000000-0000-0000-0000-000000000001";
let db:PGlite;
beforeAll(async()=>{
 db=new PGlite();
 await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE ROLE service_role;CREATE SCHEMA auth;
 CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 CREATE FUNCTION user_has_company_access(uuid,uuid) RETURNS boolean LANGUAGE sql AS $$SELECT $1='${U}'::uuid$$;
 CREATE TABLE order_form_submissions(id uuid PRIMARY KEY,company_id uuid,deleted_at timestamptz,linked_event_id uuid);
 CREATE TABLE order_form_participants(id uuid PRIMARY KEY,submission_id uuid,participant_type text,user_id uuid,technician_id uuid,is_active boolean,auto_roles text[]);
 CREATE TABLE events(id uuid PRIMARY KEY,company_id uuid,deleted_at timestamptz,source_order_form_id uuid);
 CREATE TABLE event_technicians(event_id uuid,technician_id uuid);
 CREATE TABLE order_form_messages(id uuid DEFAULT gen_random_uuid() PRIMARY KEY,submission_id uuid,sender_user_id uuid,sender_type text,body text,visibility text,is_visible_to_customer boolean,notify_technicians boolean DEFAULT false,addressed_to_participant_id uuid);
 CREATE TABLE order_message_technician_notifications(id uuid DEFAULT gen_random_uuid(),message_id uuid,technician_id uuid,status text CHECK(status IN ('pending','accepted','failed','unknown','no_email','no_assignee')));
 CREATE UNIQUE INDEX order_msg_tech_notif_unique ON order_message_technician_notifications(message_id,coalesce(technician_id,'00000000-0000-0000-0000-000000000000'::uuid));
 INSERT INTO order_form_submissions VALUES('${S}','${S}',null,'${S}');INSERT INTO events VALUES('${S}','${S}',null,'${S}');INSERT INTO event_technicians VALUES('${S}','${TECH}');
 INSERT INTO order_form_participants VALUES('${C}','${S}','customer','${E}',null,true,ARRAY['bestiller']),('${T}','${S}','technician',null,'${TECH}',true,ARRAY['montor']),('${I}','${S}','internal_user','${U}',null,true,'{}');
 ALTER TABLE order_form_messages ENABLE ROW LEVEL SECURITY;CREATE POLICY reads ON order_form_messages FOR SELECT TO anon,authenticated USING(true);
 GRANT SELECT ON order_form_messages,order_form_submissions,order_form_participants TO anon,authenticated;GRANT USAGE ON SCHEMA auth TO anon,authenticated;
 `);
 await db.exec(readFileSync('drizzle/migrations/0139_order_message_multi_recipient_selection.sql','utf8'));
 await db.exec(readFileSync('drizzle/migrations/0140_order_recipient_claim_and_immutable_snapshot.sql','utf8'));
},120000);
afterAll(()=>db.close());
async function insert(ids:string[],confirmed=false,sender=U){return db.query<{id:string;visibility:string;is_visible_to_customer:boolean}>(`insert into order_form_messages(submission_id,sender_user_id,sender_type,body,recipient_participant_ids,customer_share_confirmed,is_visible_to_customer,visibility) values($1,$2,'internal','original',$3::uuid[],$4,true,'shared') returning id,visibility,is_visible_to_customer`,[S,sender,ids,confirmed]);}
it("server derives internal visibility despite spoofed shared flag",async()=>{expect((await insert([T])).rows[0]).toMatchObject({visibility:"internal",is_visible_to_customer:false});});
it("server accepts combined customer + real technician only with consent",async()=>{await expect(insert([C,T])).rejects.toThrow(/customer_share_confirmation_required/);expect((await insert([C,T],true)).rows[0]).toMatchObject({visibility:"shared",is_visible_to_customer:true});});
it("server rejects nonexistent participant and leaves no message behind",async()=>{const before=(await db.query('select count(*) n from order_form_messages')).rows;await expect(insert(['99999999-0000-0000-0000-000000000000'])).rejects.toThrow(/invalid_recipient/);expect((await db.query('select count(*) n from order_form_messages')).rows).toEqual(before);});
it("server rejects requester attempting an internal multi-selection",async()=>{await expect(insert([I],false,E)).rejects.toThrow(/recipient_selection_forbidden/);});
it("external participant RLS cannot expose internal messages",async()=>{await insert([I]);await db.transaction(async tx=>{await tx.exec(`SET LOCAL ROLE authenticated;SELECT set_config('request.jwt.claim.sub','${E}',true)`);const rows=await tx.query<{visibility:string}>('select visibility from order_form_messages');expect(rows.rows.length).toBeGreaterThan(0);expect(rows.rows.every(r=>r.visibility==='shared')).toBe(true);});});
it("anonymous token visibility never includes internal multi-messages",async()=>{await db.transaction(async tx=>{await tx.exec(`SET LOCAL ROLE anon`);expect((await tx.query<{visibility:string}>('select visibility from order_form_messages')).rows.every(r=>r.visibility==='shared')).toBe(true);});});
it("recipient and visibility snapshots cannot be promoted after saving",async()=>{const id=(await insert([I])).rows[0].id;await expect(db.query('update order_form_messages set recipient_participant_ids=$1::uuid[] where id=$2',[[C],id])).rejects.toThrow(/låst/);await expect(db.query("update order_form_messages set visibility='shared',is_visible_to_customer=true where id=$1",[id])).rejects.toThrow(/låst/);});
it("removed assignment fails closed at save time",async()=>{await db.exec('delete from event_technicians');await expect(insert([T])).rejects.toThrow(/invalid_assignment/);});