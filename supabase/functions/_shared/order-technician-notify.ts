// Pure core for «melding til montør» e-mail. No I/O here.
import { jobInfoAction } from "./job-access-policy.ts";

export interface AssignedTech { id: string; name: string | null; email: string | null; user_id: string | null; event_id: string }
export type RecipientPlan = { tech: AssignedTech; action: "send" | "no_email" | "skip_self" };

/** One recipient per technician (first job wins), never the sender themself. */
export function planTechnicianRecipients(techs: AssignedTech[], senderUserId: string | null): RecipientPlan[] {
  const seen = new Set<string>();
  const out: RecipientPlan[] = [];
  for (const t of techs) {
    if (seen.has(t.id)) continue;
    seen.add(t.id);
    if (senderUserId && t.user_id === senderUserId) { out.push({ tech: t, action: "skip_self" }); continue; }
    out.push({ tech: t, action: t.email && /@/.test(t.email) ? "send" : "no_email" });
  }
  return out;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export interface TechMailInput {
  senderName: string; senderCompany: string | null; jobRef: string; jobTitle: string;
  body: string; attachmentNames: string[]; eventId: string; messageId: string;
}

export function buildTechnicianMessageEmail(i: TechMailInput): { subject: string; html: string } {
  const from = i.senderCompany ? `${i.senderName}, ${i.senderCompany}` : i.senderName;
  const subject = `Ny melding på jobb ${i.jobRef} – ${i.jobTitle}`.slice(0, 250);
  const files = i.attachmentNames.length
    ? `<p style="margin:12px 0 4px;font-weight:600;">Vedlegg (${i.attachmentNames.length})</p><ul style="margin:0;padding-left:18px;">${i.attachmentNames.map((n) => `<li>${esc(n)}</li>`).join("")}</ul><p style="color:#555;font-size:13px;">Vedleggene åpnes i jobbinfo etter innlogging.</p>`
    : "";
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111;">
<p style="margin:0 0 4px;color:#555;">Jobb ${esc(i.jobRef)}</p>
<h2 style="margin:0 0 12px;font-size:18px;">${esc(i.jobTitle)}</h2>
<p style="margin:0 0 6px;"><strong>Fra:</strong> ${esc(from)}</p>
<div style="white-space:pre-wrap;border-left:3px solid #2563b0;padding:8px 12px;background:#f5f7fb;">${esc(i.body)}</div>
${files}
${jobInfoAction(i.eventId)}
<p style="color:#888;font-size:12px;">Melding-ID ${esc(i.messageId)}. Denne e-posten er sendt automatisk fra MCS Hub.</p>
</div>`;
  return { subject, html };
}

/** Graph 202 = accepted. Network/unknown is ambiguous and must never auto-replay. */
export function classifySendOutcome(r: { ok: boolean; reason?: string | null }): "accepted" | "unknown" | "failed" {
  if (r.ok) return "accepted";
  return r.reason === "network_error" || r.reason === "unknown_graph_outcome" ? "unknown" : "failed";
}

/** Only a definite failure (or missing e-mail later fixed) may be retried by a person. */
export const RETRYABLE = new Set(["failed", "no_email"]);
