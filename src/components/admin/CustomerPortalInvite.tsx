import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { invokeWithSession } from "@/lib/invoke-session";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultCompanyId?: string;
  defaultCustomerId?: string;
  defaultProjectIds?: string[];
  defaultEmail?: string;
  defaultAccountId?: string;
}

const MESSAGES: Record<string, string> = {
  accepted_by_provider: "Invitasjonen er overlevert til e-posttjenesten for mottakeren. Det betyr ikke at den er lest eller levert.",
  unavailable: "Invitasjonen er lagret, men sikker e-postlevering er ikke slått på. Ingen lenke er sendt, og ingen kan bruke den.",
  failed: "Invitasjonen ble lagret, men e-posten kunne ikke sendes. Prøv igjen senere.",
  forbidden: "Du har ikke tilgang til å invitere for denne kunden.",
  project_not_bound_to_customer: "Et valgt prosjekt tilhører ikke denne kunden.",
  email_bound_to_other_customer: "E-postadressen er allerede knyttet til en annen kunde.",
  invalid_request: "Sjekk e-postadressen og prøv igjen.",
};

/** The inviting administrator never sees, copies or receives the invitation link. */
export function CustomerPortalInvite({ open, onOpenChange, defaultCustomerId, defaultProjectIds, defaultEmail }: Props) {
  const [email, setEmail] = useState(defaultEmail ?? "");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const submit = async () => {
    if (!defaultCustomerId) return;
    setBusy(true);
    setResult(null);
    try {
      const { data, error } = await invokeWithSession<{ delivery?: string; error?: string }>("customer-portal-invite", {
        body: { customer_id: defaultCustomerId, email, full_name: name || null, project_ids: defaultProjectIds ?? [] },
      });
      let key = (data as any)?.delivery ?? (data as any)?.error;
      if (!key && error) key = await (error as any).context?.json?.().then((b: any) => b?.error).catch(() => null);
      key = key ?? "failed";
      setResult(MESSAGES[key] ?? MESSAGES.failed);
    } catch {
      setResult(MESSAGES.failed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Inviter kunde til portalen</DialogTitle>
          <DialogDescription>Invitasjonen sendes direkte til mottakeren og gjelder bare denne kunden og de valgte prosjektene i 72 timer.</DialogDescription>
        </DialogHeader>
        {!defaultCustomerId ? (
          <p role="status" className="text-sm text-muted-foreground">Åpne invitasjonen fra en kunde for å velge hvem den gjelder.</p>
        ) : (
          <div className="space-y-3">
            <div className="space-y-1"><Label htmlFor="portal-invite-email">E-post</Label><Input id="portal-invite-email" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
            <div className="space-y-1"><Label htmlFor="portal-invite-name">Navn (valgfritt)</Label><Input id="portal-invite-name" value={name} onChange={e => setName(e.target.value)} /></div>
            {result && <p role="status" className="text-sm text-muted-foreground">{result}</p>}
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Lukk</Button>
          <Button disabled={!defaultCustomerId || !email || busy} onClick={submit}>Send invitasjon</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
