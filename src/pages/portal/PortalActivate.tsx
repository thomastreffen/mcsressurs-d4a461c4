import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { readInvitationToken, INVITATION_STORAGE_KEY } from "@/lib/portal-invitation";

const ERRORS: Record<string, string> = {
  email_mismatch: "Du er innlogget med en annen e-postadresse enn invitasjonen gjelder. Logg ut og bruk adressen invitasjonen ble sendt til.",
  invalid_invitation: "Invitasjonen er ugyldig, allerede brukt, tilbakekalt eller utløpt. Be om en ny invitasjon.",
  email_bound_to_other_customer: "E-postadressen er knyttet til en annen kunde. Ta kontakt med MCS.",
};

/** Accepts only a recipient-bound invitation: the signed-in, verified e-mail must match the invitation. */
export default function PortalActivate() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "signin" | "sent" | "success" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const token = readInvitationToken(window.location.hash, localStorage);
    if (window.location.hash.includes("invitation=")) history.replaceState(null, "", window.location.pathname);
    if (!token) {
      // Ordinary portal sign-in link (no invitation): the portal itself verifies access.
      supabase.auth.getSession().then(({ data: { session } }) => navigate(session ? "/portal" : "/portal/login", { replace: true }));
      return;
    }
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { setStatus("signin"); return; }
      const { error } = await supabase.rpc("accept_portal_invitation", { _token: token });
      if (error) {
        const key = Object.keys(ERRORS).find(k => error.message.includes(k));
        setErrorMsg(ERRORS[key ?? "invalid_invitation"]);
        setStatus("error");
        return;
      }
      localStorage.removeItem(INVITATION_STORAGE_KEY);
      setStatus("success");
      setTimeout(() => navigate("/portal", { replace: true }), 1500);
    })();
  }, [navigate]);

  const sendCode = async () => {
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim().toLowerCase(), options: { emailRedirectTo: `${window.location.origin}/portal/activate` } });
    if (error) { setErrorMsg("Innloggingslenken kunne ikke sendes. Prøv igjen."); setStatus("error"); return; }
    setStatus("sent");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center gap-6 rounded-xl border bg-card p-8 shadow-sm text-center">
          {status === "loading" && (<><Loader2 className="h-10 w-10 animate-spin text-primary" /><h2 className="text-lg font-semibold">Kontrollerer invitasjonen...</h2></>)}
          {status === "signin" && (
            <div className="w-full space-y-3 text-left">
              <h2 className="text-lg font-semibold text-center">Bekreft e-postadressen din</h2>
              <p className="text-sm text-muted-foreground">Skriv inn adressen invitasjonen ble sendt til. Du får en innloggingslenke på e-post.</p>
              <Label htmlFor="portal-activate-email">E-post</Label>
              <Input id="portal-activate-email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
              <Button className="w-full" disabled={!email} onClick={sendCode}>Send innloggingslenke</Button>
            </div>
          )}
          {status === "sent" && (<p role="status" className="text-sm text-muted-foreground">Sjekk e-posten din og åpne innloggingslenken i denne nettleseren for å fullføre.</p>)}
          {status === "success" && (<><CheckCircle className="h-10 w-10 text-primary" /><h2 className="text-lg font-semibold">Tilgangen er aktivert</h2></>)}
          {status === "error" && (
            <>
              <AlertCircle className="h-10 w-10 text-destructive" />
              <p className="text-sm text-muted-foreground">{errorMsg}</p>
              <Button onClick={() => navigate("/portal/login")}>Tilbake til innlogging</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
