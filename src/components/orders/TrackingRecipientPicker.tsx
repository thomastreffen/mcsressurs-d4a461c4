import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import type { RecipientSelection } from "../../../supabase/functions/_shared/order-recipient-selection";

export interface RecipientChoice { id: string; name: string; has_email?: boolean }
export function TrackingRecipientPicker({ value, onChange, technicians, participants, disabled }: {
  value: RecipientSelection; onChange: (v: RecipientSelection) => void;
  technicians: RecipientChoice[]; participants: RecipientChoice[]; disabled?: boolean;
}) {
  const choice = (id: string, checked: boolean, label: string, hint: string, change: (v: boolean) => void) => (
    <label htmlFor={id} className="flex min-h-11 items-start gap-3 rounded-md border border-border px-3 py-3 text-sm cursor-pointer">
      <Checkbox id={id} checked={checked} onCheckedChange={v => change(v === true)} disabled={disabled} className="mt-0.5" />
      <span className="min-w-0 break-words"><span className="block font-medium">{label}</span>{hint && <span className="block text-xs text-muted-foreground">{hint}</span>}</span>
    </label>
  );
  return <fieldset disabled={disabled} className="space-y-2" data-testid="tracking-audience-picker">
    <legend className="text-sm font-medium mb-2">Mottakere</legend>
    <div className="grid gap-2 sm:grid-cols-2">
      {choice("recipient-customer", value.customer, "Bestiller", "Kundesynlig på sporingssiden", customer => onChange({ ...value, customer }))}
      {choice("recipient-technicians", value.technicians, "Tildelte montører", technicians.length ? technicians.map(t => t.name).join(", ") : "Ingen montør tildelt – ingen e-post kan sendes", technicians => onChange({ ...value, technicians }))}
    </div>
    {participants.length > 0 && <div className="space-y-2"><p className="text-xs font-medium">Interne deltakere</p>
      {participants.map(p => choice(`recipient-${p.id}`, value.internal_participant_ids.includes(p.id), p.name, p.has_email === false ? "Mangler e-postadresse" : "", checked => onChange({ ...value, internal_participant_ids: checked ? [...value.internal_participant_ids, p.id] : value.internal_participant_ids.filter(id => id !== p.id) })))}
    </div>}
    <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => onChange({ customer: true, technicians: technicians.length > 0, internal_participant_ids: participants.map(p => p.id) })}>Velg alle relevante</Button>
    <p className="text-xs font-medium">{value.customer ? "Delt med bestiller" : "Kun internt – ikke synlig for bestiller"}</p>
  </fieldset>;
}