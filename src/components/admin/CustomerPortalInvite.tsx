import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultCompanyId?: string;
  defaultCustomerId?: string;
  defaultProjectIds?: string[];
  defaultEmail?: string;
  defaultAccountId?: string;
}

/** Invitation credentials must never be displayed or copied by the inviting administrator. */
export function CustomerPortalInvite({ open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Inviter kunde til portalen</DialogTitle>
          <DialogDescription>Nye portalinvitasjoner er midlertidig sperret av sikkerhetshensyn.</DialogDescription>
        </DialogHeader>
        <p role="status" className="text-sm text-muted-foreground">
          Eksisterende portaltilgang er ikke endret. Invitasjoner åpnes igjen når kontrollert mottaker og sikker e-postlevering er verifisert.
        </p>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Lukk</Button>
          <Button disabled>Send invitasjon</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}