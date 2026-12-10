/** Presentation only: never infer an employer from a login home company or access grant. */
export interface EmploymentContext { is_primary?: boolean; relationship_type?: string; archived_at?: string | null }
export function primaryEmployment<T extends EmploymentContext>(profiles:T[]):T|null {
  const primary=profiles.filter(p=>p.is_primary && !p.archived_at && p.relationship_type==='employee');
  return primary.length===1?primary[0]:null;
}
export function employmentContextIssues(profiles:EmploymentContext[]):string[] {
  const active=profiles.filter(p=>!p.archived_at),issues:string[]=[];
  const primaries=active.filter(p=>p.is_primary);
  if(primaries.length===0)issues.push('Primær arbeidsgiver er ikke registrert. Ingen arbeidsgiver velges automatisk.');
  if(primaries.length>1)issues.push('Flere primærtilknytninger er registrert. Krever kontroll før endring.');
  if(primaries.some(p=>p.relationship_type!=='employee'))issues.push('Primærtilknytningen er ikke registrert som ansatt. Tilgang er ikke en ansettelse.');
  if(active.some(p=>p.relationship_type==='external_access'))issues.push('Ekstern tilgang er en gammel tilknytningstype, ikke dokumentasjon på arbeidsgiver. Ekstra systemtilgang vises separat under Rettigheter.');
  return issues;
}
