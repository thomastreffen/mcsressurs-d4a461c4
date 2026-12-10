import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { requireGlobalAccessManager } from '../_shared/security-boundary.ts';
import { validateImportChoices } from '../_shared/group-import-rules.ts';
const Row = z.object({ microsoftId: z.string().min(1).max(255), name: z.string().trim().min(1).max(255), email: z.string().trim().email().max(255), company_id: z.string().uuid(), department_id: z.string().uuid().nullable(), role_id: z.string().uuid(), relationship_type: z.enum(['employee','contractor']), include_in_hms_people: z.boolean(), is_plannable_resource: z.boolean(), send_invite: z.boolean() }).strict();
const Body = z.object({ action: z.enum(['preview','commit']), employees: z.array(Row).min(1).max(100), confirmed: z.boolean().optional() }).strict();
const reply = (body: unknown, status=200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type':'application/json' } });
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return reply({ error: 'Bruk POST' },405);
  try {
    const header=req.headers.get('Authorization');
    if (!header?.startsWith('Bearer ')) return reply({error:'Du må logge inn'},401);
    const caller=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_ANON_KEY')!,{global:{headers:{Authorization:header}}});
    const {data:{user},error:authError}=await caller.auth.getUser();
    if(authError || !user) return reply({error:'Du må logge inn på nytt'},401);
    const admin=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false,autoRefreshToken:false}});
    if(!(await requireGlobalAccessManager(admin,user.id))) return reply({error:'Kun systemadministrator kan importere brukere'},403);
    const parsed=Body.safeParse(await req.json());
    if(!parsed.success) return reply({error:'Fyll ut alle valg per person og forhåndsvis før import',fields:parsed.error.flatten()},400);
    const {action,employees,confirmed}=parsed.data;
    const meta=await Promise.all([admin.from('internal_companies').select('id,name,is_active'),admin.from('departments').select('id,name,company_id,is_active'),admin.from('roles').select('id,name'),admin.from('people').select('email'),admin.from('technicians').select('email')]);
    if(meta.some(m=>m.error)) return reply({error:'Kunne ikke kontrollere organisasjon eller duplikater. Ingen import utført.'},503);
    const rows=validateImportChoices(employees,meta[0].data!,meta[1].data!,meta[2].data!,[...meta[3].data!,...meta[4].data!].map(p=>p.email));
    if(action==='preview') return reply({rows,valid:rows.every(r=>r.valid)});
    if(confirmed!==true || rows.some(r=>!r.valid)) return reply({error:'Importen må være bekreftet og alle rader gyldige',rows},400);
    // Page the identity directory once. Existing identities are NEVER linked or modified by import.
    const identities=new Set<string>();
    for(let page=1;;page++) {
      const {data,error}=await admin.auth.admin.listUsers({page,perPage:1000});
      if(error) return reply({error:'Kunne ikke kontrollere eksisterende kontoer. Ingen import utført.'},503);
      for(const u of data.users) if(u.email) identities.add(u.email.trim().toLowerCase());
      if(data.users.length<1000) break;
    }
    const results=[];
    for(const row of rows) {
      if(identities.has(row.email)) {results.push({email:row.email,success:false,error:'Konto finnes allerede; kobling krever egen gjennomgang'});continue;}
      const {data:created,error:createError}=await admin.auth.admin.createUser({email:row.email,email_confirm:false,user_metadata:{full_name:row.name}});
      if(createError || !created.user) {results.push({email:row.email,success:false,error:'Konto kunne ikke opprettes. Ingen tilgang gitt.'});continue;}
      identities.add(row.email);
      const {errors:_errors,valid:_valid,...choice}=row;
      const {data,error:saveError}=await admin.rpc('complete_person_import',{_actor:user.id,_auth_user:created.user.id,_row:choice});
      if(saveError) {results.push({email:row.email,success:false,error:'Lagring avbrutt; ubekreftet konto finnes uten nye Hub-rettigheter. Administrator må kontrollere før nytt forsøk.'});continue;}
      let invitation='later';
      if(row.send_invite) {
        const {error}=await admin.auth.admin.inviteUserByEmail(row.email,{data:{full_name:row.name},redirectTo:`${Deno.env.get('SITE_URL') || 'https://mcsressurs.lovable.app'}/activate`});
        invitation=error?'failed':'accepted';
      }
      results.push({email:row.email,success:true,...data,invitation});
    }
    return reply({results});
  } catch {return reply({error:'Importen ble avbrutt. Kontroller resultatene før du prøver igjen.'},500);}
});
