/** Shared validation only; authorization remains in the existing server/RLS model. */
export interface ImportChoice {
  microsoftId: string; name: string; email: string; company_id: string; department_id: string | null;
  role_id: string; relationship_type: string; include_in_hms_people: boolean; is_plannable_resource: boolean; send_invite: boolean;
}
export interface ImportOrganization { id: string; name: string; is_active?: boolean }
export interface ImportDepartment { id: string; company_id: string; name: string; is_active?: boolean }
export function validateImportChoices(rows: ImportChoice[], companies: ImportOrganization[], departments: ImportDepartment[], roles: { id: string; name: string }[], existingEmails: string[] = []) {
  const microsoftIds = new Set<string>(), seen = new Set<string>(), existing = new Set(existingEmails.map(e => e.trim().toLowerCase()));
  return rows.map(row => {
    const errors: string[] = [], email = row.email.trim().toLowerCase();
    if (!row.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Navn og gyldig e-post kreves');
    if (!companies.some(c => c.id === row.company_id && c.is_active !== false)) errors.push('Velg et aktivt primært selskap');
    const deps = departments.filter(d => d.company_id === row.company_id && d.is_active !== false);
    if (deps.length && !row.department_id) errors.push('Velg relevant avdeling');
    if (row.department_id && !deps.some(d => d.id === row.department_id)) errors.push('Avdelingen tilhører ikke valgt selskap');
    if (!roles.some(r => r.id === row.role_id && r.name.trim().toLowerCase() !== 'superadmin')) errors.push('Velg en eksisterende rettighetsprofil (ikke Superadmin)');
    if (!['employee', 'contractor'].includes(row.relationship_type)) errors.push('Velg Ansatt eller Innleid; ekstra tilgang er ikke ansettelse');
    if ([row.include_in_hms_people, row.is_plannable_resource, row.send_invite].some(v => typeof v !== 'boolean')) errors.push('Velg HMS, planleggbarhet og invitasjon');
    if (!row.microsoftId.trim() || microsoftIds.has(row.microsoftId)) errors.push('Microsoft-identiteten mangler eller er valgt flere ganger');
    microsoftIds.add(row.microsoftId);
    if (seen.has(email)) errors.push('Duplikat i utvalget');
    if (existing.has(email)) errors.push('Finnes allerede – bruk personens organisasjonsside, ingen automatisk flytting');
    seen.add(email);
    return { ...row, email, errors, valid: errors.length === 0 };
  });
}
