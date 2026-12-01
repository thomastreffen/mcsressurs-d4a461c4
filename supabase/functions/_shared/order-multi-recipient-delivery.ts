import { dedupeOrderRecipients, deliveryOutcome, type OrderRecipient } from "./order-recipient-selection.ts";
import { buildTechnicianMessageEmail } from "./order-technician-notify.ts";
import { sendMail } from "./m365-sender.ts";

const escape = (s: string) => s.replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c] ?? c));
const baseUrl = "https://mcsressurs.lovable.app";

/** Reuses the existing message/technician delivery journal and Microsoft sender.
 * Only the frozen selection is considered; assignments are rechecked before sending.
 * Duplicate/pending/accepted/unknown claims are never replayed.
 */
export async function deliverOrderSelection({ admin, msg, sub, uid, events, techs, token, useSystem, retryId }: {
  admin: any; msg: any; sub: any; uid: string; events: any[]; techs: any[];
  token: string | null; useSystem: boolean; retryId?: string;
}) {
  const { data: participants, error } = await admin.from("order_form_participants").select("*").in("id", msg.recipient_participant_ids.length ? msg.recipient_participant_ids : ["00000000-0000-0000-0000-000000000000"]).eq("submission_id", sub.id);
  if (error) throw new Error("recipient_lookup_failed");
  const { data: atts, error: attError } = await admin.from("order_form_submission_attachments").select("file_name,display_name").eq("message_id", msg.id).is("deleted_at", null);
  if (attError) throw new Error("attachment_lookup_failed");
  const names = (atts ?? []).map((a: any) => a.display_name || a.file_name);
  const all = (participants ?? []) as OrderRecipient[];
  const self = all.filter(p => p.user_id === msg.sender_user_id);
  const recipients = [...dedupeOrderRecipients(all, msg.sender_user_id), ...self.slice(0,1)];
  const results: any[] = [];
  const base = { message_id: msg.id, submission_id: sub.id, company_id: sub.company_id, created_by: uid };
  for (const p of recipients) {
    if (retryId && p.id !== retryId) continue;
    const customer = !!p.auto_roles?.includes("bestiller");
    const t = p.technician_id ? techs.find((t: any) => t.id === p.technician_id) : null;
    const inactive = !p.is_active || (!!p.technician_id && !t) || (customer && !msg.is_visible_to_customer);
    const email = (t?.email || p.email)?.trim().toLowerCase() || null;
    const key = email || `participant:${p.id}`;
    const initial = p.user_id === msg.sender_user_id ? "skipped_self" : inactive ? "skipped_inactive" : !email ? "no_email" : p.receives_notifications === false ? "skipped_inactive" : "pending";
    const insert = await admin.from("order_message_technician_notifications").insert({ ...base, participant_id:p.id, recipient_key:key, technician_id:p.technician_id, event_id:t?.event_id ?? null, recipient_email:email, status:initial }).select("id").maybeSingle();
    let claim = insert.data?.id;
    if (!claim) {
      const { data: prior } = await admin.from("order_message_technician_notifications").select("id,status,attempts,recipient_email").eq("message_id", msg.id).eq("participant_id", p.id).maybeSingle();
      // A changed address is not an invitation to resend an earlier accepted/unknown copy.
      if (!prior) throw new Error("delivery_claim_failed");
      if (retryId && ["failed","no_email"].includes(prior.status) && initial === "pending") {
        const { data: reopened } = await admin.from("order_message_technician_notifications").update({ status:"pending", recipient_email:email, recipient_key:key, attempts:prior.attempts+1, finished_at:null }).eq("id",prior.id).eq("status",prior.status).select("id").maybeSingle();
        claim = reopened?.id;
      }
      if (!claim) { results.push({ participant_id:p.id, name:p.name, status:prior.status }); continue; }
    }
    if (initial !== "pending") { results.push({participant_id:p.id,name:p.name,status:initial}); continue; }
    if (!customer && p.user_id) {
      await admin.from("notifications").insert({ user_id:p.user_id, company_id:sub.company_id, type:"order_message_addressed", priority:"important", title:`Melding til deg på ${sub.submission_no}`, message:msg.body.slice(0,200), link_url:t ? `/job-info/${t.event_id}` : `/orders/${sub.id}`, entity_type:"order_message", entity_id:msg.id, actor_user_id:msg.sender_user_id, actor_name:msg.sender_name });
    }
    const ev = events.find((e:any)=>e.id===t?.event_id);
    const link = customer ? `${baseUrl}/bestilling/status/${sub.public_tracking_token}` : `${baseUrl}/orders/${sub.id}`;
    const mail = t && !customer ? buildTechnicianMessageEmail({ senderName:msg.sender_name, senderCompany:msg.sender_company_name, jobRef:ev?.project_number || ev?.job_number || sub.submission_no, jobTitle:ev?.title || sub.submission_no, body:msg.body, attachmentNames:names, eventId:t.event_id, messageId:msg.id }) : {
      subject:`Melding på ${sub.submission_no}`,
      html:`<p>Fra ${escape(msg.sender_name)}${msg.sender_company_name ? `, ${escape(msg.sender_company_name)}` : ""}</p><div style="white-space:pre-wrap">${escape(msg.body)}</div>${names.length ? `<p>Vedlegg: ${names.map(escape).join(", ")}</p>` : ""}<p><a href="${escape(link)}">Åpne melding og vedlegg</a></p>`,
    };
    let outcome;
    try { outcome = await sendMail({to:email, ...mail, replyTo:customer && sub.inbound_token ? `order-msg+${sub.inbound_token}@mcsservice.no` : !customer && (p as any).inbound_token ? `order-msg+${(p as any).inbound_token}@mcsservice.no` : null}, {personalToken:token,useSystem}); }
    catch { outcome = {ok:false,status:null,reason:"unknown_graph_outcome"}; }
    const status = deliveryOutcome(outcome);
    await admin.from("order_message_technician_notifications").update({status,graph_status:outcome.status,reason:outcome.ok ? null : outcome.reason,finished_at:new Date().toISOString()}).eq("id",claim);
    if (customer && status === "accepted") await admin.from("order_form_messages").update({email_notification_sent:true,email_notification_sent_at:new Date().toISOString()}).eq("id",msg.id);
    results.push({participant_id:p.id,name:p.name,status});
  }
  if (msg.notify_technicians && !all.some(p=>p.technician_id)) {
    await admin.from("order_message_technician_notifications").insert({...base,recipient_key:"no-assignee",status:"no_assignee",reason:"no_technician_assigned",finished_at:new Date().toISOString()});
    results.push({name:"Tildelte montører",status:"no_assignee"});
  }
  await admin.from("order_form_activity_log").insert({submission_id:sub.id,created_by:uid,event_type:"message_recipients_notified",payload:{message_id:msg.id,results}});
  return {ok:results.every(r=>["accepted","skipped_self"].includes(r.status)),results};
}