/** Organization metadata and previews only. Never substitutes for current RLS. */
export const ORGANIZATION_RESOURCES = [
  { key: 'events', label: 'Jobber og prosjekter' },
  { key: 'planning_projects', label: 'Planleggingsprosjekter' },
  { key: 'offers', label: 'Tilbud' },
  { key: 'documents', label: 'Dokumenter' },
  { key: 'calculations', label: 'Kalkyler' },
  { key: 'leads', label: 'Henvendelser' },
  { key: 'order_form_submissions', label: 'Bestillinger' },
] as const;
export type ResourceKind = typeof ORGANIZATION_RESOURCES[number]['key'];
export type ResourceScope = 'company_shared' | 'department' | 'unresolved';
export interface DepartmentOption { id: string; company_id: string; name: string; is_active?: boolean }
export interface OrganizationChoice { company_id: string | null; department_id: string | null; resource_scope: ResourceScope }
export interface OrganizationResource {
  id: string; kind: ResourceKind; company_id: string | null; department_id: string | null;
  resource_scope: ResourceScope | null; historical: boolean;
  parents: { kind: string; id: string | null }[];
}
export const SCOPE_LABEL: Record<ResourceScope, string> = {
  company_shared: 'Felles for selskapet', department: 'Tilhører avdeling', unresolved: 'Avdeling uavklart',
};
export function classifyOrganization(r: Pick<OrganizationResource, 'department_id' | 'resource_scope'>): ResourceScope {
  if (r.resource_scope) return r.resource_scope;
  // An existing department is evidence; null alone is never evidence of shared scope.
  return r.department_id ? 'department' : 'unresolved';
}
export function validateOrganizationChoice(choice: OrganizationChoice, departments: DepartmentOption[]): string | null {
  if (!choice.company_id) return 'Velg selskap før organisatorisk plassering.';
  if (!['company_shared','department','unresolved'].includes(choice.resource_scope)) return 'Velg gyldig organisatorisk plassering.';
  if (choice.resource_scope !== 'department') return choice.department_id ? 'Felles eller uavklart plassering kan ikke ha en avdeling.' : null;
  const d = departments.find(d => d.id === choice.department_id && d.company_id === choice.company_id && d.is_active !== false);
  return d ? null : 'Velg en aktiv avdeling i samme selskap.';
}
export interface OrganizationSuggestion { after: OrganizationChoice | null; source: string; uncertainty: string; references: string[] }
export function suggestOrganization(r: OrganizationResource, all: OrganizationResource[], departments: DepartmentOption[]): OrganizationSuggestion {
  const unchanged = { after: null, source: 'Ingen endring', references: [], uncertainty: 'Beholder eksisterende avdeling.' };
  if (classifyOrganization(r) !== 'unresolved') return unchanged;
  if (!r.company_id) return { ...unchanged, source: 'Mangler selskap', uncertainty: 'Krever manuell avklaring; selskap utledes ikke.' };
  const refs = [...new Map(r.parents.filter(p => p.id).map(p => [`${p.kind}:${p.id}`, p])).values()];
  if (!refs.length) return { ...unchanged, source: 'Ingen overordnet kilde', uncertainty: 'Dagens ansattprofil brukes aldri til historisk avdeling.' };
  const parents = refs.map(p => all.find(a => a.id === p.id && a.kind === p.kind));
  if (parents.some(p => !p || p.company_id !== r.company_id || classifyOrganization(p) === 'unresolved'))
    return { ...unchanged, source: 'Uavklart overordnet kilde', uncertainty: 'Manglende, uavklart eller annet selskaps objekt. Ingen forslag.' };
  const choices = parents.map(p => ({ company_id: r.company_id, department_id: p!.department_id, resource_scope: classifyOrganization(p!) }));
  const unique = new Set(choices.map(c => `${c.resource_scope}:${c.department_id}`));
  if (unique.size !== 1 || validateOrganizationChoice(choices[0], departments))
    return { ...unchanged, source: 'Motstridende kilder', uncertainty: 'Avdelingene er ulike eller ikke aktive i selskapet.' };
  return { after: choices[0], source: 'Entydig overordnet objekt', references: refs.map(p => `${p.kind}:${p.id}`), uncertainty: 'Teknisk samsvar, ikke godkjent historisk flytting.' };
}
/** For new forms only: caller supplies the *chosen* org context, never an inferred employment row. */
export function suggestNewOrganization(parent: OrganizationChoice | null, selectedContext: OrganizationChoice | null, companyId: string, departments: DepartmentOption[]) {
  for (const candidate of [parent, selectedContext]) {
    if (candidate?.company_id === companyId && !validateOrganizationChoice(candidate, departments)) return { ...candidate };
  }
  return { company_id: companyId, department_id: null, resource_scope: 'unresolved' as const };
}
export interface DepartmentDecisionInput {
  active: boolean; existingAllowed: boolean; superadmin: boolean; companyMember: boolean;
  companyWide: boolean; matchingDepartment: boolean; explicitRead: boolean; explicitWrite: boolean;
  action: 'view' | 'edit'; scope: ResourceScope; enforce: boolean;
}
/** Candidate AND-guard: cannot grant anything the current authoritative object rule denies. */
export function previewDepartmentDecision(i: DepartmentDecisionInput) {
  if (!i.active || !i.existingAllowed) return { allowed: false, review: false, reason: 'Eksisterende tilgang eller aktiv konto mangler' };
  if (!i.enforce) return { allowed: true, review: true, reason: 'Avdelingsbegrensning er ikke aktivert' };
  if (i.superadmin) return { allowed: true, review: false, reason: 'Global systemadministrasjon' };
  if (i.action === 'view' ? i.explicitRead : i.explicitWrite) return { allowed: true, review: false, reason: 'Eksplisitt tilgang til dette objektet' };
  if (i.scope === 'unresolved') return { allowed: true, review: true, reason: 'Uavklart avdeling – eksisterende regel beholdes' };
  if (!i.companyMember) return { allowed: false, review: false, reason: 'Ingen selskaps- eller objekttilknytning' };
  if (i.companyWide) return { allowed: true, review: false, reason: 'Eksplisitt selskapsomfang' };
  if (i.scope === 'company_shared') return { allowed: i.action === 'view', review: false, reason: i.action === 'view' ? 'Felles ressurs i eget selskap' : 'Endring krever selskapsomfang eller objektrettighet' };
  return { allowed: i.matchingDepartment, review: false, reason: i.matchingDepartment ? 'Eksplisitt omfang i samme avdeling' : 'Utenfor eget avdelingsomfang' };
}
