import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { OrganizationScopeField } from './OrganizationScopeField';
import { ORGANIZATION_RESOURCES, SCOPE_LABEL, classifyOrganization, suggestOrganization, type OrganizationResource, type DepartmentOption, type OrganizationChoice } from '@/lib/organization-scope';

export function OrganizationResourceReview() {
  const [params,setParams] = useSearchParams();
  const kind = params.get('resource') ?? 'events';
  const company = params.get('company') ?? '';
  const [manual,setManual] = useState<{id:string;choice:OrganizationChoice}|null>(null);
  const query = useQuery({ queryKey: ['organization-inventory'], retry: false, queryFn: async () => {
    const [companies,departments] = await Promise.all([
      supabase.from('internal_companies').select('id,name'), supabase.from('departments').select('id,company_id,name,is_active'),
    ]);
    if (companies.error || departments.error) throw new Error('lookup_failed');
    const groups = await Promise.all(ORGANIZATION_RESOURCES.map(async ({key}) => {
      const rows:OrganizationResource[]=[]; let total:number|null=null;
      do {
        const {data,error} = await supabase.rpc('admin_organization_inventory',{_kind:key,_offset:rows.length});
        if (error) throw error;
        const page=data as unknown as {total:number;rows:OrganizationResource[]};
        if (!page || !Array.isArray(page.rows) || !Number.isInteger(page.total) || (total !== null && total !== page.total)) throw new Error('inventory_changed');
        total=page.total;
        if (!page.rows.length && rows.length < total) throw new Error('incomplete_inventory');
        rows.push(...page.rows);
        if (new Set(rows.map(r=>r.id)).size !== rows.length || rows.length > total) throw new Error('inventory_changed');
      } while(rows.length < total!);
      return rows;
    }));
    return {rows:groups.flat(),companies:companies.data??[],departments:(departments.data??[]) as DepartmentOption[]};
  }});
  const update = (key:string,value:string) => { const next=new URLSearchParams(params); value?next.set(key,value):next.delete(key);setParams(next);setManual(null); };
  const rows = (query.data?.rows??[]).filter(r=>r.kind===kind && (!company || r.company_id===company));
  const name = (cid:string|null)=>query.data?.companies.find(c=>c.id===cid)?.name??'Selskap uavklart';
  const department = (did:string|null)=>query.data?.departments.find(d=>d.id===did)?.name??'Uavklart';
  const suggestions = rows.map(r=>({row:r,suggestion:suggestOrganization(r,query.data?.rows??[],query.data?.departments??[])}));
  return <div className="space-y-4" data-testid="organization-resource-review">
    <Card><CardContent className="pt-5 space-y-2">
      <h2 className="font-semibold">Ressurser og avdeling</h2>
      <p className="text-sm">Skrivebeskyttet kartlegging og forhåndsvisning. Ingen ressurser flyttes, og avdelingsbegrensning er ikke aktivert.</p>
      <p className="text-sm text-muted-foreground">Tom avdeling betyr uavklart, ikke automatisk felles. Historikk utledes aldri fra dagens ansattprofil.</p>
    </CardContent></Card>
    {query.isLoading && <p role="status">Henter kartlegging…</p>}
    {query.error && <div role="alert" className="space-y-2"><p>Kunne ikke hente komplett kartlegging. Bare global systemadministrator har tilgang. Ingen konklusjon om datadekning.</p><Button variant="outline" onClick={()=>query.refetch()}>Prøv igjen</Button></div>}
    {query.data && !query.error && <>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label htmlFor="org-resource">Ressurstype</Label><select id="org-resource" className="h-11 w-full rounded-md border bg-background px-3" value={kind} onChange={e=>update('resource',e.target.value)}>{ORGANIZATION_RESOURCES.map(k=><option value={k.key} key={k.key}>{k.label}</option>)}</select></div>
        <div><Label htmlFor="org-company">Selskap</Label><select id="org-company" className="h-11 w-full rounded-md border bg-background px-3" value={company} onChange={e=>update('company',e.target.value)}><option value="">Alle selskaper</option>{query.data.companies.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[['Ressurser',rows.length],['Tilhører avdeling',rows.filter(r=>classifyOrganization(r)==='department').length],['Felles for selskapet',rows.filter(r=>classifyOrganization(r)==='company_shared').length],['Avdeling uavklart',rows.filter(r=>classifyOrganization(r)==='unresolved').length]].map(([label,count])=><Card key={label}><CardContent className="pt-4"><p className="text-xs text-muted-foreground">{label}</p><p className="text-2xl font-semibold">{count}</p></CardContent></Card>)}
      </div>
      <p className="text-sm">{suggestions.filter(s=>s.suggestion.after).length} forslag med entydig overordnet kilde. Alle krever kontroll og godkjenning; det finnes ingen lagre- eller masseflyttknapp her.</p>
      {rows.length===0 && <p>Ingen ressurser i valgt utvalg.</p>}
      <ul className="space-y-3">{suggestions.map(({row:r,suggestion:s})=><li key={r.id} className="rounded-lg border p-4 space-y-2">
        <p className="text-sm font-medium">{name(r.company_id)} · {r.id.slice(0,8)}{r.historical?' · Arkivert/slettet markering':''}</p>
        <p className="text-sm">Før: {SCOPE_LABEL[classifyOrganization(r)]}{r.department_id?` – ${department(r.department_id)}`:''}</p>
        <p className="text-sm">Forslag: {s.after?`${SCOPE_LABEL[s.after.resource_scope]} – ${s.after.department_id?department(s.after.department_id):name(s.after.company_id)}`:'Ingen endring'}</p>
        <p className="text-xs text-muted-foreground">Kilde: {s.source}. {s.uncertainty}</p>
        {s.references.length>0 && <details><summary className="text-xs cursor-pointer">Vis kildereferanser</summary><ul className="text-xs break-all">{s.references.map(ref=><li key={ref}>{ref}</li>)}</ul></details>}
        {r.company_id && <Button variant="outline" size="sm" onClick={()=>setManual({id:r.id,choice:{company_id:r.company_id,department_id:r.department_id,resource_scope:classifyOrganization(r)}})}>Forhåndsvis manuelt valg</Button>}
        {manual?.id===r.id && <div className="space-y-3 border-t pt-3"><OrganizationScopeField value={manual.choice} departments={query.data!.departments} onChange={choice=>setManual({id:r.id,choice})}/><p role="status" className="text-sm">Etter (ikke lagret): {SCOPE_LABEL[manual.choice.resource_scope]}{manual.choice.department_id?` – ${department(manual.choice.department_id)}`:''}. Kilde: eksplisitt administrativt valg. Krever separat godkjenning.</p></div>}
      </li>)}</ul>
    </>}
  </div>;
}
