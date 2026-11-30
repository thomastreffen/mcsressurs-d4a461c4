import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { invokeWithSession } from "@/lib/invoke-session";
import { jobInfoFailure } from "@/lib/job-info-error";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Paperclip, Loader2 } from "lucide-react";
import type { OperationalJobBrief } from "../../supabase/functions/_shared/job-brief";
import { formatJobSchedule } from "../../supabase/functions/_shared/job-time";
type Info = { brief: OperationalJobBrief; status: string; start: string; end: string; planned_days?: { start: string; end: string }[]; approvals?: { name: string; own: boolean; status: string }[]; files: { key: string; name: string; available: boolean }[]; messages?: { id: string; from: string; body: string; at: string }[] };
export default function JobInformationPage() {
  const { id } = useParams();
  return <JobInformation eventId={id} />;
}
export function JobInformation({ eventId: id, embedded = false }: { eventId?: string; embedded?: boolean }) {
  const { session, loading } = useAuth();
  const [info, setInfo] = useState<Info | null>(null);
  const [error, setError] = useState("");
  const [needsLogin, setNeedsLogin] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [opening, setOpening] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    if (loading || !session || !id) return;
    setInfo(null); setError(""); setNeedsLogin(false);
    void (async () => {
      try {
        const { data, error } = await invokeWithSession<Info>("job-access", { body: { action: "read", event_id: id } });
        if (error || !data) throw error ?? new Error("Empty job response");
        if (active) setInfo(data);
      } catch (error) {
        const failure = await jobInfoFailure(error);
        if (active) { setError(failure.message); setNeedsLogin(failure.login); }
      }
    })();
    return () => { active = false; };
  }, [id, loading, session?.user.id, attempt]);
  const openFile = async (key: string) => {
    // Open synchronously so Safari does not block a new tab after the network call.
    const tab = window.open("about:blank", "_blank");
    if (tab) tab.opener = null;
    setOpening(key); setError("");
    try {
      const { data, error } = await invokeWithSession<{ url: string }>("job-access", { body: { action: "file", event_id: id, file_key: key } });
      if (error || !data?.url) { tab?.close(); setError("Vedlegget kunne ikke åpnes. Prøv igjen eller kontakt planlegger."); }
      else if (tab) tab.location.href = data.url;
      else window.location.assign(data.url);
    } catch (error) {
      tab?.close();
      const failure = await jobInfoFailure(error);
      setError(failure.message); setNeedsLogin(failure.login);
    } finally { setOpening(null); }
  };
  const login = `/login?next=${encodeURIComponent(`/job-info/${id}`)}`;
  if (loading) return <div className="p-8"><Loader2 className="animate-spin" /></div>;
  if (!session) return <main className="mx-auto max-w-xl px-5 py-12 space-y-5"><h1 className="text-2xl font-semibold">Jobbinfo og vedlegg</h1><p>Logg inn med jobbkontoen din. Jobbinfo er tilgjengelig også etter godkjenning.</p><Button asChild><Link to={login}>Logg inn på MCS Hub</Link></Button></main>;
  const b = info?.brief;
  const when = info ? formatJobSchedule(info.start, info.end) : null;
  const days = info?.planned_days?.length ? info.planned_days : info ? [{ start: info.start, end: info.end }] : [];
  const ownApproval = info?.approvals?.find(a => a.own);
  const labels: Record<string, string> = { pending: "Venter på svar", approved: "Godkjent", rejected: "Avviste oppdraget", reschedule_requested: "Ønsker annen tid" };
  return <main className={embedded ? "space-y-5" : "mx-auto max-w-3xl px-5 py-6 pb-16 space-y-6"}>
    {!embedded && <Button variant="ghost" asChild><Link to="/my-day"><ArrowLeft className="mr-2 h-4 w-4" />Min dag</Link></Button>}
    {error && <div className="space-y-3"><p role="alert" className="text-destructive">{error}</p>{needsLogin ? <Button asChild><Link to={login}>Logg inn på nytt</Link></Button> : !info && <Button variant="outline" onClick={() => setAttempt(n => n + 1)}>Hent jobbinfo på nytt</Button>}</div>}
    {!info && !error && <Loader2 className="animate-spin" />}
    {b && <><header className="space-y-2"><p className="text-sm text-muted-foreground">MCS Hub · {b.jobNumber}</p>{!embedded && <h1 className="text-2xl font-semibold break-words">{b.title}</h1>}{info.status === "cancelled" && <p className="text-destructive font-semibold">Oppdraget er avlyst</p>}{days.map(day => { const schedule = formatJobSchedule(day.start, day.end); return <p key={`${day.start}|${day.end}`}>{schedule.startDate} · {schedule.startTime}–{schedule.endTime}</p>; })}</header>
    {!!info.approvals?.length && <section aria-label="Montørsvar" className="space-y-2"><h2 className="font-semibold">Svar på oppdraget</h2>{info.approvals.map((a, i) => <p key={i}>{a.own ? "Du" : a.name}: {labels[a.status] ?? "Uavklart"}</p>)}{ownApproval?.status === "pending" && <p className="text-sm text-muted-foreground">Du har ikke svart på oppdraget ennå. Kontakt planlegger for å bekrefte oppdraget eller avklare bemanningen. Jobbinformasjonen er fortsatt tilgjengelig selv om en annen montør har avvist.</p>}</section>}
    <dl className="grid gap-4 sm:grid-cols-2">{[["Oppdragssted", b.siteName], ["Adresse", b.address], ["Kunde", b.customer], ["Kontaktperson", b.contactName], ["Telefon", b.contactPhone], ["E-post", b.contactEmail]].filter(([,v]) => v).map(([label,v]) => <div key={label}><dt className="text-sm text-muted-foreground">{label}</dt><dd className="break-words">{v}</dd></div>)}</dl>
    {[ ["Arbeidsbeskrivelse", b.workDescription], ["Praktisk info / adgang", b.practicalInfo], ["Materiell", b.materialResponsibility], ["MCS Service skaffer", b.serviceMustProcure] ].filter(([,v]) => v).map(([label,v]) => <section key={label}><h2 className="font-semibold mb-2">{label}</h2><p className="whitespace-pre-wrap break-words">{v}</p></section>)}
    {!!info.messages?.length && <section className="border-t border-border pt-5 space-y-3" data-testid="job-tech-messages"><h2 className="font-semibold">Meldinger til montør</h2>{info.messages.map(m => <div key={m.id} className="rounded-md border border-border p-3"><p className="text-xs text-muted-foreground">{m.from} · {new Date(m.at).toLocaleString("nb-NO", { timeZone: "Europe/Oslo", dateStyle: "short", timeStyle: "short" })}</p><p className="text-sm whitespace-pre-wrap break-words mt-1">{m.body}</p></div>)}</section>}
    <section className="border-t border-border pt-5 space-y-3"><h2 className="font-semibold">Vedlegg</h2>{!info.files.length && <p className="text-sm text-muted-foreground">Ingen vedlegg registrert på oppdraget.</p>}{info.files.map(f => <div key={f.key}><Button variant="outline" className="min-h-11 h-auto w-full justify-start whitespace-normal text-left py-3" disabled={!f.available || !!opening} onClick={() => openFile(f.key)}><Paperclip className="h-4 w-4 mr-2 shrink-0" /><span className="break-words min-w-0">{f.name}</span>{opening === f.key && <Loader2 className="h-4 w-4 ml-2 animate-spin" />}</Button>{!f.available && <p className="text-sm text-muted-foreground">Kilden må fornyes av planlegger.</p>}</div>)}</section>
    {!embedded && <Button variant="outline" asChild><Link to={`/projects/${id}`}>Åpne hele oppdraget</Link></Button>}</>}
  </main>;
}