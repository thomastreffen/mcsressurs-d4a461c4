import { useId } from 'react';
import { Label } from '@/components/ui/label';
import { SCOPE_LABEL, validateOrganizationChoice, type DepartmentOption, type OrganizationChoice, type ResourceScope } from '@/lib/organization-scope';

export function OrganizationScopeField({ value, departments, onChange, disabled = false }: {
  value: OrganizationChoice; departments: DepartmentOption[]; onChange: (choice: OrganizationChoice) => void; disabled?: boolean;
}) {
  const id = useId();
  const options = departments.filter(d => d.company_id === value.company_id && d.is_active !== false);
  const error = validateOrganizationChoice(value, departments);
  const selectClass = 'h-11 w-full rounded-md border border-input bg-background px-3 text-sm';
  return <fieldset className="space-y-3" disabled={disabled}>
    <div className="space-y-1"><Label htmlFor={`${id}-scope`}>Organisatorisk plassering</Label>
      <select id={`${id}-scope`} className={selectClass} value={value.resource_scope} onChange={e => onChange({ ...value, resource_scope: e.target.value as ResourceScope, department_id: null })}>
        {Object.entries(SCOPE_LABEL).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </div>
    {value.resource_scope === 'department' && <div className="space-y-1"><Label htmlFor={`${id}-department`}>Avdeling</Label>
      <select id={`${id}-department`} className={selectClass} value={value.department_id ?? ''} onChange={e => onChange({ ...value, department_id: e.target.value || null })}>
        <option value="">Velg avdeling</option>{options.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
      </select>
    </div>}
    {error && <p role="status" className="text-sm text-destructive">{error}</p>}
    <p className="text-xs text-muted-foreground">Plassering er ikke en ny rettighet. Samhandling på tvers krever tilgang til det konkrete objektet.</p>
  </fieldset>;
}
