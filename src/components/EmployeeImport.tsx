import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { validateImportChoices, type ImportChoice, type ImportDepartment } from '../../supabase/functions/_shared/group-import-rules';

type Employee = { microsoftId:string; name:string; email:string; department?:string; jobTitle?:string };
type Choice = Omit<ImportChoice,'microsoftId'|'name'|'email'>;
const blank: Choice = {company_id:'',department_id:null,role_id:'',relationship_type:'',include_in_hms_people:false,is_plannable_resource:false,send_invite:false};
const selectClass='h-10 w-full rounded-md border bg-background px-2 text-sm';
export function EmployeeImport() {
  const [employees,setEmployees]=useState<Employee[]>([]), [selected,setSelected]=useState<string[]>([]), [search,setSearch]=useState('');
  const [defaults,setDefaults]=useState<Choice>({...blank}), [choices,setChoices]=useState<Record<string,Choice>>({});
  const [busy,setBusy]=useState(false),[preview,setPreview]=useState<any[]|null>(null),[confirmed,setConfirmed]=useState(false),[results,setResults]=useState<any[]>([]);
  const metadata=useQuery({queryKey:['person-import-metadata'],queryFn:async()=>{
    const [c,d,r,p]=await Promise.all([supabase.from('internal_companies').select('id,name,is_active').eq('is_active',true).order('name'),supabase.from('departments').select('id,company_id,name,is_active').eq('is_active',true).order('name'),supabase.from('roles').select('id,name').order('name'),supabase.from('people').select('email')]);
    if([c,d,r,p].some(x=>x.error)) throw new Error('Kunne ikke hente organisasjonsdata');
    return {companies:c.data!,departments:d.data! as ImportDepartment[],roles:r.data!.filter(x=>x.name.trim().toLowerCase()!=='superadmin'),emails:p.data!.map(x=>x.email)};
  }});
  const resetPreview=()=>{setPreview(null);setConfirmed(false);};
  const rows=employees.filter(e=>selected.includes(e.microsoftId)).map(e=>({microsoftId:e.microsoftId,name:e.name,email:e.email,...(choices[e.microsoftId]||blank)}));
  const validated=metadata.data?validateImportChoices(rows,metadata.data.companies,metadata.data.departments,metadata.data.roles,metadata.data.emails):[];
  const fields=(value:Choice,onChange:(c:Choice)=>void,prefix:string)=><div className="grid gap-3 sm:grid-cols-3">
    <label className="text-sm">Primært selskap *<select aria-label={`${prefix} primært selskap`} className={selectClass} value={value.company_id} onChange={e=>onChange({...value,company_id:e.target.value,department_id:null})}><option value="">Velg selskap</option>{metadata.data?.companies.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
    <label className="text-sm">Avdeling<select aria-label={`${prefix} avdeling`} className={selectClass} value={value.department_id||''} onChange={e=>onChange({...value,department_id:e.target.value||null})}><option value="">{metadata.data?.departments.some(d=>d.company_id===value.company_id)?'Velg avdeling *':'Ingen avdeling registrert'}</option>{metadata.data?.departments.filter(d=>d.company_id===value.company_id).map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
    <label className="text-sm">Tilknytning *<select aria-label={`${prefix} tilknytning`} className={selectClass} value={value.relationship_type} onChange={e=>onChange({...value,relationship_type:e.target.value})}><option value="">Velg tilknytning</option><option value="employee">Ansatt</option><option value="contractor">Innleid</option></select></label>
    <label className="text-sm">Rettighetsprofil *<select aria-label={`${prefix} rettighetsprofil`} className={selectClass} value={value.role_id} onChange={e=>onChange({...value,role_id:e.target.value})}><option value="">Velg profil</option>{metadata.data?.roles.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
    <label className="text-sm">HMS-synlighet<select aria-label={`${prefix} HMS-synlighet`} className={selectClass} value={String(value.include_in_hms_people)} onChange={e=>onChange({...value,include_in_hms_people:e.target.value==='true'})}><option value="false">Ikke i HMS-ansattlisten</option><option value="true">Vis i HMS-ansattlisten</option></select></label>
    <label className="text-sm">Planleggbar<select aria-label={`${prefix} planleggbar`} className={selectClass} value={String(value.is_plannable_resource)} onChange={e=>onChange({...value,is_plannable_resource:e.target.value==='true'})}><option value="false">Nei</option><option value="true">Ja</option></select></label>
    <label className="text-sm">Invitasjon<select aria-label={`${prefix} invitasjon`} className={selectClass} value={String(value.send_invite)} onChange={e=>onChange({...value,send_invite:e.target.value==='true'})}><option value="false">Senere – ingen e-post nå</option><option value="true">Inviter etter lagring</option></select></label>
  </div>;
  const fetchEmployees=async()=>{setBusy(true);try{const {data,error}=await supabase.functions.invoke('fetch-employees');if(error||!data?.employees)throw new Error(data?.error||'Kunne ikke hente fra Microsoft');setEmployees(data.employees);setSelected([]);setChoices({});setResults([]);resetPreview();}catch(e:any){toast.error(e.message);}finally{setBusy(false);}};
  const execute=async(action:'preview'|'commit')=>{setBusy(true);try{const {data,error}=await supabase.functions.invoke('add-technicians',{body:{action,employees:rows,confirmed:action==='commit'&&confirmed}});if(error)throw new Error(data?.error||'Importkontrollen feilet. Ingen automatisk nytt forsøk.');if(action==='preview'){setPreview(data.rows);setConfirmed(false);}else{setResults(data.results||[]);setSelected([]);resetPreview();await metadata.refetch();}}catch(e:any){toast.error(e.message);}finally{setBusy(false);}};
  return <div className="space-y-5">
    <p className="text-sm text-muted-foreground">Arbeidsgiver velges uttrykkelig, aldri fra e-postdomene. HMS-listen og planleggbarhet gir ikke systemtilgang. Eksisterende personer flyttes eller endres ikke.</p>
    {metadata.isError&&<p role="alert" className="text-destructive">Kunne ikke hente organisasjonsdata. Import er sperret.</p>}
    <Button variant="outline" onClick={fetchEmployees} disabled={busy||!metadata.data}>{busy?'Arbeider…':'Hent ansatte'}</Button>
    {employees.length>0&&<>
      <Input aria-label="Søk etter ansatte" placeholder="Søk etter navn, e-post eller Microsoft-avdeling" value={search} onChange={e=>setSearch(e.target.value)}/>
      <div className="space-y-2 max-h-72 overflow-y-auto rounded-lg border p-3">{employees.filter(e=>`${e.name} ${e.email} ${e.department||''}`.toLowerCase().includes(search.toLowerCase())).map(e=><label key={e.microsoftId} className="flex items-center gap-3 py-2"><Checkbox aria-label={`Velg ${e.name}`} checked={selected.includes(e.microsoftId)} onCheckedChange={v=>{setSelected(s=>v?[...s,e.microsoftId]:s.filter(id=>id!==e.microsoftId));resetPreview();}}/><span className="min-w-0 text-sm"><strong>{e.name}</strong><span className="block break-all text-muted-foreground">{e.email} · Microsoft: {e.department||'Ingen avdeling'}</span></span></label>)}</div>
      <section className="space-y-3 rounded-lg border p-4"><h3 className="font-medium">Felles valg for utvalget</h3>{fields(defaults,c=>{setDefaults(c);resetPreview();},'Felles')}<Button variant="outline" disabled={!selected.length} onClick={()=>{setChoices(prev=>({...prev,...Object.fromEntries(selected.map(id=>[id,{...defaults}]))}));resetPreview();}}>Bruk felles valg på {selected.length} valgte</Button><p className="text-xs text-muted-foreground">Deretter kan du overstyre hver person. Profilen gjelder bare valgt selskap og avdeling; ekstra selskapstilgang legges ikke til.</p></section>
      {rows.map(row=><section key={row.microsoftId} className="rounded-lg border p-4 space-y-3"><h3 className="font-medium">{row.name}</h3>{fields(row,c=>{setChoices(prev=>({...prev,[row.microsoftId]:c}));resetPreview();},row.name)}{validated.find(v=>v.microsoftId===row.microsoftId)?.errors.map(err=><p key={err} className="text-sm text-destructive">{err}</p>)}</section>)}
      <Button disabled={busy||!rows.length||validated.some(r=>!r.valid)} onClick={()=>execute('preview')}>Forhåndsvis import</Button>
      {preview&&<section className="rounded-lg border p-4 space-y-3"><h3 className="font-medium">Kontroller før import</h3>{preview.map(row=><p key={row.microsoftId} className="text-sm">{row.name} · {metadata.data?.companies.find(c=>c.id===row.company_id)?.name} · {metadata.data?.departments.find(d=>d.id===row.department_id)?.name||'Ingen avdeling'} · {metadata.data?.roles.find(r=>r.id===row.role_id)?.name} · {row.relationship_type==='employee'?'Ansatt':'Innleid'} · HMS: {row.include_in_hms_people?'Ja':'Nei'} · Planleggbar: {row.is_plannable_resource?'Ja':'Nei'} · {row.send_invite?'Invitasjon nå':'Invitasjon senere'}{row.errors?.length>0&&<span className="block text-destructive">{row.errors.join('. ')}</span>}</p>)}<label className="flex gap-3 items-start text-sm"><Checkbox aria-label="Bekreft importvalg" checked={confirmed} onCheckedChange={v=>setConfirmed(v===true)}/>Jeg har kontrollert arbeidsgiver, avdeling og profil for hver person. Eksisterende brukere skal ikke endres.</label><Button disabled={busy||!confirmed||preview.some(r=>!r.valid)} onClick={()=>execute('commit')}>Bekreft og importer {preview.length} personer</Button></section>}
    </>}
    {results.length>0&&<section aria-label="Importresultater" className="rounded-lg border p-4 space-y-2"><h3 className="font-medium">Resultat per person</h3>{results.map(r=><p key={r.email} className="text-sm break-all">{r.email}: {r.success?'Importert':r.error}{r.success&&` · ${r.invitation==='accepted'?'Invitasjon akseptert for sending (ikke leveringsbevis)':r.invitation==='failed'?'Invitasjon feilet – personen er lagret':'Ingen invitasjon sendt'}`}</p>)}</section>}
  </div>;
}
