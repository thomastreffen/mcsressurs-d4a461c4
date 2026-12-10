/** Permanent portal invitation: object-bound, recipient-bound, direct delivery, never returns credentials. */
import { sendMail, type MailInput, type SendResult } from "./m365-sender.ts";

export const PORTAL_ORIGIN = "https://mcsressurs.lovable.app";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type InviteBody = { customer_id: string; email: string; full_name?: string | null; portal_role?: string; project_ids: string[] };

export function parseInviteBody(raw: unknown): InviteBody | null {
  if (!raw || typeof raw !== "object") return null;
  const b = raw as Record<string, unknown>;
  const allowedKeys = new Set(["customer_id", "email", "full_name", "portal_role", "project_ids"]);
  if (Object.keys(b).some(k => !allowedKeys.has(k))) return null;
  if (typeof b.customer_id !== "string" || !UUID.test(b.customer_id)) return null;
  if (typeof b.email !== "string" || b.email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email.trim())) return null;
  if (b.full_name != null && (typeof b.full_name !== "string" || b.full_name.length > 200)) return null;
  if (b.portal_role != null && !["customer_admin", "customer_user", "customer_finance"].includes(b.portal_role as string)) return null;
  if (!Array.isArray(b.project_ids) || b.project_ids.length > 50 || b.project_ids.some(p => typeof p !== "string" || !UUID.test(p))) return null;
  return { customer_id: b.customer_id, email: b.email.trim().toLowerCase(), full_name: (b.full_name as string) ?? null, portal_role: (b.portal_role as string) ?? "customer_user", project_ids: [...new Set(b.project_ids as string[])] };
}

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export function invitationMail(to: string, token: string, name: string | null): MailInput {
  const link = `${PORTAL_ORIGIN}/portal/activate#invitation=${token}`;
  return {
    to,
    subject: "Invitasjon til MCS kundeportal",
    html: `<p>Hei${name ? " " + esc(name) : ""},</p><p>Du er invitert til MCS kundeportal. Lenken er personlig, gjelder kun for ${esc(to)} og utløper om 72 timer.</p><p><a href="${link}">Aktiver portaltilgang</a></p><p>Du må logge inn med denne e-postadressen for å ta imot invitasjonen. Har du ikke ventet denne e-posten, kan du se bort fra den.</p>`,
  };
}

type Deps = { send?: (m: MailInput) => Promise<SendResult> };

export async function handlePortalInvite(req: Request, client: any, service: any, corsHeaders: Record<string, string>, deps: Deps = {}) {
  const headers = { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" };
  const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers });
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const auth = req.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ") || !auth.slice(7).trim()) return json({ error: "unauthorized" }, 401);
  const { data, error } = await client.auth.getClaims(auth.slice(7));
  if (error || !data?.claims?.sub) return json({ error: "unauthorized" }, 401);
  const body = parseInviteBody(await req.json().catch(() => null));
  if (!body) return json({ error: "invalid_request" }, 400);
  // Caller bearer: the RPC authorizes the caller for the customer's own company and binds every project to that customer.
  const { data: inv, error: rpcErr } = await client.rpc("create_portal_invitation", {
    _customer_id: body.customer_id, _email: body.email, _full_name: body.full_name, _portal_role: body.portal_role, _project_ids: body.project_ids,
  });
  if (rpcErr || !inv?.token || !inv?.invitation_id) {
    const code = String(rpcErr?.message ?? "");
    const known = ["forbidden", "customer_not_found", "project_not_bound_to_customer", "email_bound_to_other_customer", "invalid_email", "too_many_projects", "invalid_role"].find(k => code.includes(k));
    return json({ error: known ?? "invitation_failed" }, known && known.startsWith("invalid") ? 400 : 403);
  }
  // Delivered only to the bound recipient through the system mailbox; never via the inviter, never echoed.
  const send = deps.send ?? ((m: MailInput) => sendMail(m, { personalToken: null, useSystem: true }));
  const result = await send(invitationMail(inv.email, inv.token, body.full_name ?? null));
  const reason = "reason" in result ? result.reason : null;
  const delivery = result.ok ? "accepted_by_provider" : (reason === "pilot_blocked" || reason === "system_sender_unavailable" || reason === "scope_not_proven" ? "unavailable" : "failed");
  await service.rpc("set_portal_invitation_delivery", { _invitation_id: inv.invitation_id, _status: delivery });
  return json({ invitation_id: inv.invitation_id, delivery }, result.ok ? 200 : 202);
}
