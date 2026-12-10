import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
const cls='h-10 rounded-md border bg-background px-2 text-sm w-full';
export default function PeopleBulkEditPage(){
  const qc=useQueryClient();
  const [selected,setSelected]=useState<string[]>([]),[search,setSearch]=useState(''),[hms,setHms]=useState('keep'),[plan,setPlan]=useState('keep'),[department,setDepartment]=useState('keep');
  const [preview,setPreview]=useState<any[]|null>(null),[confirmed,setConfirmed]=useState(false),[busy,setBusy]=useState(false),[frozen,setFrozen]=useState<any[]>([]);
  const query=useQuery({queryKey:['people-bulk-context'],queryFn:async()=>{
    const [e,d]=await Promise.all([supabase.from('employment_profiles').select('id,person_id,company_id,department_id,relationship_type,is_primary,is_plannable_resource,include_in_hms_people,people(full_name),internal_companies(name),departments(name)').is('archived_at',null),supabase.from('departments').select('id,company_id,name').eq('is_active',true).order('name')]);
    if(e.error||d.error)throw new Error('Kunne ikke hente tilknytninger');return{profiles:e.data!,departments:d.data!};
  }});
  const reset=()=>{setPreview(null);setFrozen([]);setConfirmed(false);};
  const selectedRows=query.data?.profiles.filter(p=>selected.includes(p.id))||[];
  const companyIds=new Set(selectedRows.map(p=>p.company_id));
  const availableDepartments=query.data?.departments.filter(d=>companyIds.size===1&&companyIds.has(d.company_id))||[];
  const changed=hms!=='keep'||plan!=='keep'||department!=='keep';
  const changes=useMemo(()=>selectedRows.map(p=>({id:p.id,expected:{company_id:p.company_id,department_id:p.department_id,relationship_type:p.relationship_type,is_primary:p.is_primary,is_plannable_resource:p.is_plannable_resource,include_in_hms_people:p.include_in_hms_people},patch:{...(hms!=='keep'?{include_in_hms_people:hms==='yes'}:{}),...(plan!=='keep'?{is_plannable_resource:plan==='yes'}:{}),...(department!=='keep'?{department_id:department==='none'?null:department}:{})}})),[query.data,selected,hms,plan,department]);
  const execute=async(apply:boolean)=>{setBusy(true);try{
    const {data,error}=await supabase.rpc('preview_employment_bulk',{_changes:(apply?frozen:changes) as any,_apply:apply});
    if(error)throw error;
    if(apply){toast.success('Valgte tilknytninger oppdatert og loggført');reset();setSelected([]);await qc.invalidateQueries({queryKey:['people-bulk-context']});}
    else{setPreview(data as any[]);setFrozen(changes);setConfirmed(false);}
  }catch(e:any){reset();toast.error(e.message?.includes('stale_preview')?'Data er endret siden forhåndsvisningen. Hent på nytt før bekreftelse.':e.message?.includes('invalid_department')?'Avdelingen passer ikke med arbeidsgiveren. Ingen endringer lagret.':'Kunne ikke fullføre. Ingen delvis masseendring er lagret.');}finally{setBusy(false);}};
  const value=(key:string,v:any)=>key==='department_id'?query.data?.departments.find(d=>d.id===v)?.name||'Ingen avdeling':typeof v==='boolean'?(v?'Ja':'Nei'):v;
  return <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5"><Button variant="ghost" asChild><Link to="/admin/personer">Tilbake til Personer</Link></Button><h1 className="text-2xl font-semibold">Masseendring av tilknytninger</h1><p className="text-sm text-muted-foreground">Endre bare valgte felt. Arbeidsgiver, primærtilknytning, roller og systemtilgang beholdes. En avdeling påvirker organisasjons- og kompetansegrunnlaget, men flytter ikke tilgangsomfanget.</p>
    {query.isError&&<p role="alert" className="text-destructive">Kunne ikke hente data. Masseendring er sperret.</p>}
    <Input aria-label="Søk i tilknytninger" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Søk etter navn eller selskap"/>
    <div className="max-h-96 overflow-auto rounded-lg border p-3 space-y-2">{query.isLoading?<p>Henter tilknytninger…</p>:query.data?.profiles.filter(p=>`${p.people?.full_name} ${p.internal_companies?.name}`.toLowerCase().includes(search.toLowerCase())).map(p=><label key={p.id} className="flex items-center gap-3 py-2"><Checkbox aria-label={`Velg ${p.people?.full_name} i ${p.internal_companies?.name}`} checked={selected.includes(p.id)} onCheckedChange={v=>{setSelected(s=>v?[...s,p.id]:s.filter(id=>id!==p.id));setDepartment('keep');reset();}}/><span className="text-sm"><strong>{p.people?.full_name}</strong> · {p.internal_companies?.name}<span className="block text-muted-foreground">{p.departments?.name||'Ingen avdeling'} · {p.relationship_type==='employee'?'Ansatt':p.relationship_type==='contractor'?'Innleid':'Annen tilknytning'}{p.is_primary?' · Primær':''}</span></span></label>)}</div>
    <div className="grid sm:grid-cols-3 gap-4">{[['HMS-synlighet',hms,setHms],['Planleggbar',plan,setPlan]].map(([label,v,set]:any)=><label key={label} className="text-sm">{label}<select aria-label={label} className={cls} value={v} onChange={e=>{set(e.target.value);reset();}}><option value="keep">Behold eksisterende</option><option value="yes">Ja</option><option value="no">Nei</option></select></label>)}<label className="text-sm">Avdeling<select aria-label="Ny avdeling" className={cls} value={department} disabled={companyIds.size!==1} onChange={e=>{setDepartment(e.target.value);reset();}}><option value="keep">Behold eksisterende</option>{availableDepartments.length===0&&<option value="none">Ingen avdeling registrert</option>}{availableDepartments.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select><span className="text-xs text-muted-foreground">Velg tilknytninger fra ett selskap for avdelingsendring.</span></label></div>
    <Button disabled={busy||!changed||!selected.length||selected.length>100||!query.data} onClick={()=>execute(false)}>Forhåndsvis {selected.length} endringer</Button>
    {preview&&<section className="rounded-lg border p-4 space-y-3"><h2 className="font-semibold">Før og etter</h2>{preview.map(p=><div key={p.id} className="text-sm"><strong>{query.data?.profiles.find(x=>x.id===p.id)?.people?.full_name}</strong>{Object.keys(p.after).filter(k=>p.after[k]!==p.before[k]).map(k=><p key={k}>{k==='department_id'?'Avdeling':k==='is_plannable_resource'?'Planleggbar':'HMS-synlighet'}: {value(k,p.before[k])} → {value(k,p.after[k])}</p>)}</div>)}<label className="flex gap-3 text-sm"><Checkbox aria-label="Bekreft masseendring" checked={confirmed} onCheckedChange={v=>setConfirmed(v===true)}/>Jeg har kontrollert hver endring. Roller og arbeidsgiver skal beholdes.</label><Button disabled={busy||!confirmed} onClick={()=>execute(true)}>Bekreft og lagre endringer</Button></section>}
  </div>;
}
