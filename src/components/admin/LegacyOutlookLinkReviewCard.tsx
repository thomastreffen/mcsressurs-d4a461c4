// Superadmin review of legacy Outlook→job links. Each link is confirmed or rejected explicitly (audited); never in bulk.
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { QueryErrorNotice } from "./QueryErrorNotice";
import { toast } from "sonner";

const fmt = (s: string) => new Date(s).toLocaleString("nb-NO", { timeZone: "Europe/Oslo", weekday: "short", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

export function LegacyOutlookLinkReviewCard() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["legacy-outlook-links"], queryFn: async () => {
    const { data, error } = await supabase.rpc("list_legacy_outlook_links");
    if (error) throw error;
    return data ?? [];
  } });
  const review = useMutation({
    mutationFn: async (v: { id: string; confirm: boolean }) => {
      const { error } = await supabase.rpc("review_legacy_outlook_link", { _block_id: v.id, _confirm: v.confirm });
      if (error) throw error;
    },
    onSuccess: (_d, v) => { toast.success(v.confirm ? "Koblingen er bekreftet" : "Koblingen er fjernet"); qc.invalidateQueries({ queryKey: ["legacy-outlook-links"] }); qc.invalidateQueries({ queryKey: ["schedule-blocks"] }); },
    onError: () => toast.error("Kunne ikke lagre valget. Ingenting er endret."),
  });
  return <section aria-label="Eldre Outlook-koblinger" className="rounded-md border border-border bg-card p-4 space-y-3">
    <div>
      <h2 className="font-semibold">Eldre Outlook-koblinger til gjennomgang</h2>
      <p className="text-sm text-muted-foreground">Avtaler som tidligere ble koblet til en jobb, men ikke er bekreftet. Bekreft eller fjern hver enkelt. Outlook endres ikke, og ingen varsler sendes.</p>
    </div>
    {q.isLoading && <p className="text-sm text-muted-foreground">Henter…</p>}
    {q.isError && <QueryErrorNotice what="eldre koblinger" error={q.error} onRetry={() => q.refetch()} retrying={q.isFetching} />}
    {q.data && q.data.length === 0 && <p className="text-sm text-muted-foreground">Ingen koblinger venter på gjennomgang.</p>}
    {q.data && q.data.length > 0 && <ul className="divide-y divide-border">
      {q.data.map((r) => <li key={r.id} className="py-2 flex flex-wrap items-center gap-3 justify-between">
        <div className="text-sm min-w-0">
          <div className="font-medium">{r.technician_name ?? "Ukjent montør"} · {fmt(r.start_at)}</div>
          <div className="text-muted-foreground truncate">Outlook: «{r.outlook_subject || "uten emne"}» → Jobb: {r.project_label || "ukjent jobb"}</div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" disabled={review.isPending} onClick={() => review.mutate({ id: r.id, confirm: true })}>Bekreft kobling</Button>
          <Button size="sm" variant="outline" disabled={review.isPending} onClick={() => review.mutate({ id: r.id, confirm: false })}>Fjern kobling</Button>
        </div>
      </li>)}
    </ul>}
  </section>;
}
