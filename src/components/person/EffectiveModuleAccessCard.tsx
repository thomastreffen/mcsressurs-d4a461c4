import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { APP_MODULES } from "@/lib/module-registry";

/** Server source keys from admin_effective_module_access → Norwegian labels. */
export const SERVER_SOURCE_LABEL: Record<string, string> = {
  superadmin: "Superadmin",
  global_off: "Slått av for alle",
  company_blocked: "Ikke tilgang i selskapet",
  self_service: "Alle ansatte",
  personal_deny: "Personlig avslag",
  personal_allow: "Personlig tillatelse",
  role: "Rolle",
  legacy_admin: "Gammel admin-rolle",
  none: "Ikke tildelt",
};

interface Row { company_id: string; module_key: string; allowed: boolean; source: string; server_allowed: boolean }

export function EffectiveModuleAccessCard({ userAccountId, companies }: { userAccountId: string; companies: { id: string; name: string }[] }) {
  const { data, error, isLoading } = useQuery({
    queryKey: ["effective-module-access", userAccountId],
    queryFn: async () => {
      const { data, error } = await (supabase.rpc as any)("admin_effective_module_access", { _account: userAccountId });
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });
  const label = (k: string) => APP_MODULES.find((m) => m.key === k)?.label ?? k;
  const byCompany = new Map<string, Row[]>();
  (data ?? []).forEach((r) => {
    const rows = byCompany.get(r.company_id) ?? [];
    if (!rows.some(existing => existing.module_key === r.module_key)) rows.push(r);
    byCompany.set(r.company_id, rows);
  });
  return (
    <Card data-testid="effective-module-access">
      <CardContent className="pt-5 space-y-4">
        <div>
          <h3 className="font-semibold">Effektiv modultilgang</h3>
          <p className="text-sm text-muted-foreground">Serverens modulresultat per selskap, med beregnet kilde. Dette er ikke full objekt-/handlingstilgang. Meny, eldre regler og personlige skjulvalg kan avvike.</p>
        </div>
        {isLoading && <p className="text-sm text-muted-foreground">Henter…</p>}
        {error && <p className="text-sm text-destructive">Kunne ikke hente effektiv tilgang. Du ser bare selskaper du selv administrerer.</p>}
        {!isLoading && !error && byCompany.size === 0 && <p className="text-sm text-muted-foreground">Ingen aktive selskapsmedlemskap du har innsyn i.</p>}
        {[...byCompany.entries()].map(([cid, rows]) => (
          <div key={cid} className="space-y-1">
            <p className="text-sm font-medium">{companies.find((c) => c.id === cid)?.name ?? "Selskap"}</p>
            <ul className="divide-y rounded-md border">
              {rows.map((r) => (
                <li key={r.module_key} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm">
                  <span>{label(r.module_key)}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-muted-foreground">{SERVER_SOURCE_LABEL[r.source] ?? r.source}</span>
                    <Badge variant={r.server_allowed ? "default" : "outline"}>{r.server_allowed ? "Server: tilgang" : "Server: ingen tilgang"}</Badge>
                    {r.allowed !== r.server_allowed && (
                      <Badge variant="destructive" title="Beregnet modulgrunnlag og serverkontroll er uenige. Faktisk meny er ikke målt her.">Avvik i beregning</Badge>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
