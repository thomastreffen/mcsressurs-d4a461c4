import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card,CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
interface Scope { company_id:string|null;department_id:string|null }
interface Context {
  account_active:boolean;login_linked:boolean;
  memberships:(Scope & {active:boolean;role:string|null})[];
  roles:(Scope & {role:string})[];scopes:Scope[];
  overrides:(Scope & {permission:string;mode:string})[];legacy_roles:string[];
}
export function UserAccessContextCard({userAccountId,companies}:{userAccountId:string;companies:{id:string;name:string;departments:{id:string;name:string}[]}[]}) {
 const query=useQuery({queryKey:['user-access-context',userAccountId],retry:false,queryFn:async()=>{
  const {data,error}=await supabase.rpc('admin_user_access_context',{_account:userAccountId});if(error)throw error;return data as unknown as Context;
 }});
 const scope=(r:Scope)=>`${r.company_id?(companies.find(c=>c.id===r.company_id)?.name??'Ukjent selskap'):'Ikke selskapsavgrenset'}${r.department_id?` / ${companies.flatMap(c=>c.departments).find(d=>d.id===r.department_id)?.name??'Ukjent avdeling'}`:' / uten avdelingsgrense'}`;
 return <Card data-testid="user-access-context"><CardContent className="pt-5 space-y-4">
  <div><h3 className="font-semibold">Rolle, omfang og arv</h3><p className="text-sm text-muted-foreground">Arbeidsgiver er ikke tilgang. Dette er lagrede tilgangskilder, ikke en bekreftelse på innsyn i hvert enkelt objekt.</p></div>
  {query.isLoading && <p>Henter tilgangsgrunnlag…</p>}
  {query.error && <div role="alert"><p>Kunne ikke hente tilgangsgrunnlag. Oversikten krever global systemadministrasjon.</p><Button variant="outline" onClick={()=>query.refetch()}>Prøv igjen</Button></div>}
  {query.data && <>
   <Badge variant={query.data.account_active?'outline':'destructive'}>{query.data.account_active?'Aktiv konto':'Deaktivert konto'}</Badge>
   {!query.data.account_active && <p className="text-sm">Lagrede roller er ikke bevis på aktiv tilgang. Kontoen er deaktivert; historikk og rolletildelinger er ikke endret.</p>}
   {!query.data.login_linked && <p className="text-sm">Ingen verifisert innloggingskobling registrert på kontoen.</p>}
   <div><h4 className="text-sm font-medium">Medlemskap og medlemskapsrolle</h4><ul className="text-sm space-y-1">{query.data.memberships.map((m,i)=><li key={i}>{scope(m)} · {m.active?'Aktivt':'Inaktivt'} · {m.role??'Ingen medlemskapsrolle'}</li>)}</ul>{!query.data.memberships.some(m=>m.active)&&<p className="text-sm text-muted-foreground">Ingen aktive medlemskap. Eventuelle konkrete oppdrags- eller modultilganger må vurderes separat.</p>}</div>
   <div><h4 className="text-sm font-medium">Tildelte systemroller</h4><ul className="text-sm space-y-1">{query.data.roles.map((r,i)=><li key={i}>{r.role} · {scope(r)}</li>)}</ul>{!query.data.roles.length&&<p className="text-sm text-muted-foreground">Ingen separate systemroller.</p>}</div>
   <div><h4 className="text-sm font-medium">Registrert dataomfang</h4><ul className="text-sm">{query.data.scopes.map((s,i)=><li key={i}>{scope(s)}</li>)}</ul>{!query.data.scopes.length&&<p className="text-sm text-muted-foreground">Ikke registrert. Manglende omfang gir ikke automatisk all tilgang.</p>}</div>
   {query.data.legacy_roles.length>0 && <p className="text-sm">Eldre rollegrunnlag: {query.data.legacy_roles.join(', ')}. Kan gi andre svar enn moduloversikten; endring krever før/etter-kontroll.</p>}
   <details><summary className="text-sm cursor-pointer">Personlige overstyringer ({query.data.overrides.length})</summary><ul className="text-xs space-y-1 pt-2">{query.data.overrides.map((o,i)=><li key={i}>{o.permission} · {o.mode==='deny'?'Avslag':'Tillatelse'} · {scope(o)}</li>)}</ul></details>
   <p className="text-xs text-muted-foreground">Avdelingsomfang er registrert grunnlag, men bred avdelingsbegrensning er ikke aktivert. Eksplisitt oppdragsdeltakelse gir ikke selskapsadministrasjon.</p>
  </>}
 </CardContent></Card>;
}
