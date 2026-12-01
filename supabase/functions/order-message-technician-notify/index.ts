// Sends one e-mail per assigned technician for a message marked «til montør».
// Idempotent per (message_id, technician_id); results stored in
// order_message_technician_notifications. The message itself is never blocked.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { deliverOrderSelection } from "../_shared/order-multi-recipient-delivery.ts";
import { sendMail, systemSenderEnabled } from "../_shared/m365-sender.ts";
import { planTechnicianRecipients, buildTechnicianMessageEmail, classifySendOutcome, RETRYABLE, type AssignedTech } from "../_shared/order-technician-notify.ts";

const URL_ = Deno.env.get("SUPABASE_URL")!;
const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
const Body = z.object({ message_id: z.string().uuid(), retry_technician_id: z.string().uuid().optional(), retry_participant_id: z.string().uuid().optional(), action:z.enum(["send","status"]).optional() });

async function personalToken(admin: any, uid: string): Promise<string | null> {
  const { data } = await admin.auth.admin.getUserById(uid);
  const meta = data?.user?.user_metadata || {};
  if (!meta.ms_access_token) return null;
  if (!meta.ms_expires_at || new Date(meta.ms_expires_at) > new Date()) return meta.ms_access_token;
  if (!meta.ms_refresh_token) return null;
  const res = await fetch(`https://login.microsoftonline.com/${Deno.env.get("AZURE_TENANT_ID")}/oauth2/v2.0/token`, {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: Deno.env.get("AZURE_CLIENT_ID")!, client_secret: Deno.env.get("AZURE_CLIENT_SECRET")!, refresh_token: meta.ms_refresh_token, grant_type: "refresh_token", scope: "openid profile email User.Read Mail.Send offline_access" }),
  });
  if (!res.ok) { await res.text(); return null; }
  const t = await res.json();
  await admin.auth.admin.updateUserById(uid, { user_metadata: { ...meta, ms_access_token: t.access_token, ms_refresh_token: t.refresh_token || meta.ms_refresh_token, ms_expires_at: new Date(Date.now() + (t.expires_in || 3600) * 1000).toISOString() } });
  return t.access_token;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const auth = req.headers.get("Authorization") ?? "";
  if (!auth.startsWith("Bearer ")) return json({ error: "Logg inn", code: "unauthorized" }, 401);
  const caller = createClient(URL_, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: claims, error: claimErr } = await caller.auth.getClaims(auth.slice(7));
  const uid = claims?.claims?.sub as string | undefined;
  if (claimErr || !uid) return json({ error: "Logg inn", code: "unauthorized" }, 401);
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
  const { message_id, retry_technician_id, retry_participant_id, action } = parsed.data;
  const admin = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // Caller-bearer read: RLS decides whether this user may see the message at all.
  const { data: msg } = await caller.from("order_form_messages").select("id,submission_id,body,sender_name,sender_company_name,sender_user_id,notify_technicians,recipient_participant_ids,is_visible_to_customer").eq("id", message_id).maybeSingle();
  if (!msg) return json({ error: "Meldingen finnes ikke eller du har ikke tilgang", code: "message_unavailable" }, 404);
  if (!msg.notify_technicians && msg.recipient_participant_ids === null) return json({ error: "Meldingen er ikke merket til montør", code: "not_for_technicians" }, 409);
  const { data: sub } = await caller.from("order_form_submissions").select("id,company_id,submission_no,linked_event_id,public_tracking_token,inbound_token").eq("id", msg.submission_id).maybeSingle();
  if (!sub) return json({ error: "Ingen tilgang til bestillingen", code: "submission_unavailable" }, 403);
  const { data: canEdit } = await admin.rpc("user_has_company_access", { _auth_user_id: uid, _company_id: sub.company_id });
  if (canEdit !== true) return json({ error: "Ingen tilgang til å varsle montør", code: "forbidden" }, 403);

  if(action === "status") {
    const {data,error}=await admin.from("order_message_technician_notifications").select("participant_id,technician_id,status,reason,recipient:order_form_participants(name)").eq("message_id",message_id);
    if(error) return json({error:"Kunne ikke lese leveringsstatus"},503);
    return json({ok:true,results:(data??[]).map((r:any)=>({...r,name:r.recipient?.name??"Montør"}))});
  }
  const { data: events, error:eventError } = await admin.from("events").select("id,title,project_number,job_number,internal_number,company_id")
    .or(`source_order_form_id.eq.${sub.id}${sub.linked_event_id ? `,id.eq.${sub.linked_event_id}` : ""}`)
    .eq("company_id", sub.company_id).is("deleted_at", null);
  const eventIds = (events ?? []).map((e: any) => e.id);
  const { data: rows, error:assignmentError } = eventIds.length
    ? await admin.from("event_technicians").select("event_id,technician:technicians(id,name,email,user_id)").in("event_id", eventIds)
    : { data: [] as any[], error:null };
  const techs: AssignedTech[] = (rows ?? []).filter((r: any) => r.technician).map((r: any) => ({ ...r.technician, event_id: r.event_id }));
  if(eventError||assignmentError) return json({error:"Kunne ikke kontrollere tildelte montører",code:"assignment_lookup_failed"},503);
  if(msg.recipient_participant_ids !== null) {
    try { return json(await deliverOrderSelection({admin,msg,sub,uid,events:events??[],techs,token:systemSenderEnabled()?null:await personalToken(admin,uid),useSystem:systemSenderEnabled(),retryId:retry_participant_id})); }
    catch(e) { return json({error:"Meldingen er lagret, men varsling kunne ikke fullføres",code:(e as Error).message},503); }
  }
  const base = { message_id, submission_id: sub.id, company_id: sub.company_id, created_by: uid };

  if (techs.length === 0) {
    // Unique index makes a repeated call a no-op.
    await admin.from("order_message_technician_notifications").insert({ ...base, technician_id: null, status: "no_assignee", reason: eventIds.length ? "no_technician_assigned" : "no_job_linked", finished_at: new Date().toISOString() });
    return json({ ok: false, code: "no_assignee", results: [] });
  }

  const { data: atts } = await admin.from("order_form_submission_attachments").select("file_name,display_name").eq("message_id", message_id);
  const attachmentNames = (atts ?? []).map((a: any) => a.display_name || a.file_name);
  const useSystem = systemSenderEnabled();
  const token = useSystem ? null : await personalToken(admin, uid);
  const results: { technician_id: string; name: string | null; status: string; reason?: string | null }[] = [];

  for (const plan of planTechnicianRecipients(techs, msg.sender_user_id)) {
    const t = plan.tech;
    if (retry_technician_id && t.id !== retry_technician_id) continue;
    if (plan.action === "skip_self") { results.push({ technician_id: t.id, name: t.name, status: "skipped_self" }); continue; }
    // Claim: unique (message_id, technician_id). Existing rows are only re-opened on explicit retry of a definite failure.
    const ins = await admin.from("order_message_technician_notifications").insert({ ...base, event_id: t.event_id, technician_id: t.id, recipient_email: t.email, status: "pending" }).select("id").maybeSingle();
    let claimId = ins.data?.id as string | undefined;
    if (!claimId) {
      const { data: prev } = await admin.from("order_message_technician_notifications").select("id,status,attempts").eq("message_id", message_id).eq("technician_id", t.id).maybeSingle();
      if (!prev || !retry_technician_id || !RETRYABLE.has(prev.status)) { results.push({ technician_id: t.id, name: t.name, status: prev?.status ?? "unknown", reason: "duplicate" }); continue; }
      const re = await admin.from("order_message_technician_notifications").update({ status: "pending", attempts: prev.attempts + 1, recipient_email: t.email, reason: null, finished_at: null }).eq("id", prev.id).eq("status", prev.status).select("id").maybeSingle();
      if (!re.data) { results.push({ technician_id: t.id, name: t.name, status: "pending", reason: "concurrent" }); continue; }
      claimId = prev.id;
    }
    if (plan.action === "no_email") {
      await admin.from("order_message_technician_notifications").update({ status: "no_email", reason: "technician_has_no_email", finished_at: new Date().toISOString() }).eq("id", claimId);
      results.push({ technician_id: t.id, name: t.name, status: "no_email" }); continue;
    }
    const ev = (events ?? []).find((e: any) => e.id === t.event_id) as any;
    const jobRef = ev?.project_number || ev?.job_number || (ev?.internal_number ? `JOB-${String(ev.internal_number).padStart(6, "0")}` : sub.submission_no);
    const mail = buildTechnicianMessageEmail({ senderName: msg.sender_name || "Ukjent avsender", senderCompany: msg.sender_company_name, jobRef, jobTitle: ev?.title || sub.submission_no, body: msg.body || "", attachmentNames, eventId: t.event_id, messageId: message_id });
    let r;
    try { r = await sendMail({ to: t.email!, subject: mail.subject, html: mail.html }, { personalToken: token, useSystem }); }
    catch { r = { ok: false, status: null, reason: "unknown_graph_outcome" } as any; }
    const status = classifySendOutcome(r);
    await admin.from("order_message_technician_notifications").update({ status, graph_status: r.status, reason: r.ok ? null : r.reason, finished_at: new Date().toISOString() }).eq("id", claimId);
    results.push({ technician_id: t.id, name: t.name, status, reason: r.ok ? null : r.reason });
  }
  await admin.from("order_form_activity_log").insert({ submission_id: sub.id, event_type: "technician_message_notified", created_by: uid, payload: { message_id, results } });
  return json({ ok: results.every((x) => x.status === "accepted" || x.status === "skipped_self"), results });
});
