// Server-authoritative endpoint for messages sent from the public order
// tracking page (/bestilling/status/:token). Frontend cannot dictate
// sender_type/sender_name — those are resolved here based on the JWT.

import { createClient } from "npm:@supabase/supabase-js@2";
import { resolveTrackingSender } from "../_shared/order-sender-identity.ts";
import { resolveTrackingAudience } from "../_shared/tracking-audience.ts";
import { resolveOrderRecipients } from "../_shared/order-recipient-selection.ts";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;

const Body = z.object({
  tracking_token:z.string().min(1).max(200), body:z.string().max(8000).optional(),
  has_attachments:z.boolean().optional(), client_request_id:z.string().uuid().optional(),
  action:z.enum(["identity","send"]).optional(), audience:z.enum(["customer","technicians","internal"]).optional(),
  recipients:z.object({customer:z.boolean(),technicians:z.boolean(),internal_participant_ids:z.array(z.string().uuid()).max(50)}).optional(),
  customer_share_confirmed:z.boolean().optional(),
});

function json(status: number, payload: unknown) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json(400, { error: "Ugyldig melding eller mottakervalg", code:"invalid_input" });
  const payload = parsed.data;

  const token = (payload.tracking_token || "").trim();
  const body = (payload.body || "").trim();
  const hasAttachments = !!payload.has_attachments;

  if (!token) return json(400, { error: "tracking_token kreves" });
  if (payload.action !== "identity" && !body && !hasAttachments) {
    return json(400, { error: "Melding kan ikke være tom" });
  }
  if (body.length > 8000) {
    return json(400, { error: "Meldingen er for lang" });
  }

  const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // 1. Resolve submission via tracking token (security definer RPC)
  const { data: subRows, error: subErr } = await admin.rpc(
    "get_submission_by_tracking_token",
    { _token: token },
  );
  if (subErr) {
    console.error("submission_lookup_failed", subErr);
    return json(500, { error: "Kunne ikke slå opp bestilling" });
  }
  const submission = Array.isArray(subRows) ? subRows[0] : subRows;
  if (!submission?.id) {
    return json(404, { error: "Ugyldig sporingslenke" });
  }

  if (["closed", "rejected"].includes(String(submission.status))) {
    return json(409, { error: "Denne bestillingen er lukket" });
  }

  // 2. Resolve identity from the verified session only.
  const authHeader = req.headers.get("Authorization");
  let authUserId: string | null = null, authEmail: string | null = null, personName: string | null = null;
  let primaryCompany: { id: string; name: string | null } | null = null;
  let hasAccess = false;
  if (authHeader?.startsWith("Bearer ") && authHeader !== `Bearer ${ANON_KEY}`) {
    try {
      const userClient = createClient(SUPABASE_URL, ANON_KEY, { global: { headers: { Authorization: authHeader } }, auth: { persistSession: false, autoRefreshToken: false } });
      const { data: claims } = await userClient.auth.getClaims(authHeader.replace("Bearer ", ""));
      const uid = (claims?.claims?.sub as string | undefined) || null;
      if (uid) {
        authUserId = uid;
        authEmail = (claims?.claims?.email as string | undefined) || null;
        const { data: ua } = await admin.from("user_accounts").select("person_id, person:people(full_name,email)").eq("auth_user_id", uid).eq("is_active", true).maybeSingle();
        // deno-lint-ignore no-explicit-any
        personName = (ua as any)?.person?.full_name || null;
        if (ua?.person_id) {
          const { data: emp } = await admin.from("employment_profiles").select("company_id,is_primary,company:internal_companies(name)").eq("person_id", ua.person_id).is("archived_at", null).order("is_primary", { ascending: false }).limit(1).maybeSingle();
          // deno-lint-ignore no-explicit-any
          if (emp) primaryCompany = { id: emp.company_id, name: (emp as any).company?.name ?? null };
        }
        const { data: access } = await admin.rpc("user_has_company_access", { _auth_user_id: uid, _company_id: submission.company_id });
        hasAccess = access === true;
      }
    } catch (e) {
      console.warn("auth_resolve_failed", (e as Error).message);
    }
  }
  const who = resolveTrackingSender({ authUserId, authEmail, personName, primaryCompany, hasSubmissionCompanyAccess: hasAccess, submission });
  let technicians: { id: string; name: string | null; has_email: boolean }[] = [];
  let participants: any[] = [];
  if (who.senderType === "internal") {
    const {data: evs, error:evError} = await admin.from("events").select("id")
      .or(`source_order_form_id.eq.${submission.id}${submission.linked_event_id ? `,id.eq.${submission.linked_event_id}` : ""}`)
      .eq("company_id",submission.company_id).is("deleted_at",null);
    if(evError) return json(503,{error:"Kunne ikke kontrollere tildelingene",code:"assignment_lookup_failed"});
    const ids=(evs??[]).map(e=>e.id);
    const {data: rows,error:techError}=ids.length ? await admin.from("event_technicians").select("technician:technicians(id,name,email)").in("event_id",ids) : {data:[],error:null};
    const {data: ps,error:pError}=await admin.from("order_form_participants").select("id,name,participant_type,user_id,technician_id,email,is_active,auto_roles,receives_notifications").eq("submission_id",submission.id).eq("is_active",true);
    if(techError||pError) return json(503,{error:"Kunne ikke kontrollere mottakerne",code:"recipient_lookup_failed"});
    participants=ps??[];
    const seen=new Map();
    for(const row of rows??[]) { const t=(row as any).technician; if(t) seen.set(t.id,{id:t.id,name:t.name,has_email:!!t.email}); }
    technicians=[...seen.values()];
  }
  if(payload.action==="identity") return json(200,{ok:true,role:who.role,sender_name:who.senderName,company_name:who.companyName,audience_note:who.audienceNote,technicians:who.senderType==="internal"?technicians:null,internal_participants:who.senderType==="internal"?participants.filter(p=>p.participant_type==="internal_user"&&!p.technician_id&&!p.auto_roles.includes("bestiller")&&p.user_id&&p.user_id!==who.senderUserId).map(p=>({id:p.id,name:p.name,has_email:!!p.email})):null});
  let selected: ReturnType<typeof resolveOrderRecipients> | null = null;
  if(payload.recipients) {
    try {selected=resolveOrderRecipients(payload.recipients,participants,technicians.map(t=>t.id),who.senderType==="internal",payload.customer_share_confirmed===true);}
    catch(e) {return json(403,{error:"Mottakervalg er ikke tillatt eller kundedeling er ikke bekreftet",code:(e as Error).message});}
  }
  const isInternal = who.senderType === "internal";
  const internalUserId = who.senderUserId;
  const senderType = who.senderType;
  const senderName = who.senderName;
  const source = who.source;
  const aud = selected ? { audience:selected.shared ? "customer" : "internal", is_visible_to_customer:selected.shared, visibility:selected.shared ? "shared" : "internal", notify_technicians:selected.notifyTechnicians } : resolveTrackingAudience(payload.audience, isInternal);

  const clientRequestId = (payload.client_request_id || "").trim() || null;

  // 3b. Idempotency: if this client_request_id already produced a row, return it.
  if (clientRequestId) {
    const { data: existing } = await admin
      .from("order_form_messages")
      .select("id, created_at, sender_type, sender_name, sender_user_id, source")
      .eq("submission_id", submission.id)
      .eq("client_request_id", clientRequestId)
      .maybeSingle();
    if (existing) {
      return json(200, {
        ok: true,
        message: existing,
        sender_type: existing.sender_type,
        is_internal: isInternal,
        idempotent: true,
      });
    }
  }

  // 4. Insert message
  const { data: inserted, error: msgErr } = await admin
    .from("order_form_messages")
    .insert({
      submission_id: submission.id,
      sender_type: senderType,
      sender_user_id: internalUserId,
      sender_company_id: who.companyId,
      sender_company_name: who.companyName,
      sender_role: who.role,
      sender_name: senderName,
      message_type: "message",
      body: body || "(Vedlegg sendt)",
      is_visible_to_customer: aud.is_visible_to_customer,
      requires_reply: false,
      visibility: aud.visibility,
      notify_technicians: aud.notify_technicians,
      ...(selected ? {recipient_participant_ids:selected.ids,customer_share_confirmed:payload.customer_share_confirmed===true} : {}),
      email_notification_sent: false,
      source,
      client_request_id: clientRequestId,
    })
    .select("id, created_at, sender_type, sender_name, sender_user_id, source")
    .single();

  if (msgErr) {
    // Unique-violation on (submission_id, client_request_id) → another concurrent
    // request already inserted this exact submit. Fetch & return it.
    if (msgErr.code === "23505" && clientRequestId) {
      const { data: dup } = await admin
        .from("order_form_messages")
        .select("id, created_at, sender_type, sender_name, sender_user_id, source")
        .eq("submission_id", submission.id)
        .eq("client_request_id", clientRequestId)
        .maybeSingle();
      if (dup) {
        return json(200, {
          ok: true,
          message: dup,
          sender_type: dup.sender_type,
          is_internal: isInternal,
          idempotent: true,
        });
      }
    }
    console.error("message_insert_failed", msgErr);
    return json(500, {
      error: "Kunne ikke lagre meldingen",
      detail: msgErr.message,
      code: msgErr.code,
    });
  }

  // 5. Mirror to legacy comments table for backward compatibility
  if (body) {
    await admin.from("order_form_comments").insert({
      submission_id: submission.id,
      body,
      comment_type: isInternal ? "internal_note" : "customer_reply",
      visibility: aud.visibility,
      is_customer_reply: !isInternal,
      author_name: senderName,
      created_by: isInternal ? internalUserId : null,
    });
  }
  // Audit: who actually wrote, as resolved by the server.
  await admin.from("order_form_activity_log").insert({
    submission_id: submission.id,
    event_type: "tracking_message_sent",
    payload: { message_id: inserted.id, sender_role: who.role, sender_user_id: who.senderUserId, sender_name: who.senderName, sender_company: who.companyName, audience: aud.audience, recipient_participant_ids:selected?.ids ?? null },
  });

  // 6. Update submission timestamps
  const nowIso = new Date().toISOString();
  // deno-lint-ignore no-explicit-any
  const updates: any = { last_activity_at: nowIso };
  if (isInternal) {
    if (aud.audience === "customer") updates.last_admin_message_at = nowIso;
  } else {
    updates.last_customer_message_at = nowIso;
    updates.customer_last_reply_at = nowIso;
    updates.awaiting_customer_reply = false;
  }
  await admin
    .from("order_form_submissions")
    .update(updates)
    .eq("id", submission.id);

  return json(200, {
    ok: true,
    message: inserted,
    sender_type: senderType,
    is_internal: isInternal,
    audience: aud.audience,
  });
});
