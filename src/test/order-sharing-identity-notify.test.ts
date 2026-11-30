import { describe, it, expect } from "vitest";
import { buildSubmissionOverview, isOrderNotificationEcho, baseKey } from "@/lib/order-overview";
import { getMessageSenderLabel, resolveSenderKind } from "@/lib/order-message-sender";
import { deriveOrderConversationState } from "@/lib/order-request-state";
import { resolveTrackingSender } from "../../supabase/functions/_shared/order-sender-identity";
import { planTechnicianRecipients, buildTechnicianMessageEmail, classifySendOutcome, RETRYABLE } from "../../supabase/functions/_shared/order-technician-notify";

// Shapes copied from BST-000077 Skygard (suffixed template keys).
const fields = [
  { field_key: "firmanavn_mn7aqiio0", label: "Firmanavn", field_type: "short_text" },
  { field_key: "oppdragssted_mn7bo1l2", label: "Oppdragssted", field_type: "short_text" },
  { field_key: "oppdragssted_mn7argp9", label: "Addresse", field_type: "short_text" },
  { field_key: "arbeidsbeskrivelse_mn7au5bl", label: "Arbeidsbeskrivelse", field_type: "long_text" },
  { field_key: "oensket_dato_mn7auqvq", label: "Ønsket dato", field_type: "date" },
  { field_key: "hva_skaffer_service_mn7aul1x2", label: "Hva skaffer Service", field_type: "long_text" },
  { field_key: "vedlegg_bilder_mn7auh3u1", label: "Bilder", field_type: "image_upload" },
  { field_key: "kontaktperson_kunde_mn7aqiio2", label: "Kontaktperson", field_type: "short_text" },
];
const values = [
  { field_key: "firmanavn_mn7aqiio0", value: "Skygard" },
  { field_key: "oppdragssted_mn7bo1l2", value: "Skygard" },
  { field_key: "oppdragssted_mn7argp9", value: "Østre Aker vei" },
  { field_key: "arbeidsbeskrivelse_mn7au5bl", value: "Da gjelder timeskriving her" },
  { field_key: "oensket_dato_mn7auqvq", value: "2026-11-25" },
  { field_key: "hva_skaffer_service_mn7aul1x2", value: "Dere tar med kabel og rekkeklemmer." },
  { field_key: "vedlegg_bilder_mn7auh3u1", value: ["x.jpg"] },
  { field_key: "kontaktperson_kunde_mn7aqiio2", value: "N/A" },
];

describe("innsendt bestilling", () => {
  it("suffixed template keys are recognised (root cause of empty summary)", () => {
    expect(baseKey("firmanavn_mn7aqiio0")).toBe("firmanavn");
    const groups = buildSubmissionOverview(fields, values);
    const flat = Object.fromEntries(groups.flatMap((g) => g.items.map((i) => [i.label, { g: g.id, v: i.value }])));
    expect(flat["Arbeidsbeskrivelse"]).toEqual({ g: "work", v: "Da gjelder timeskriving her" });
    expect(flat["Addresse"].g).toBe("site");
    expect(flat["Ønsket dato"].v).toBe("25.11.2026");
    expect(flat["Hva skaffer Service"].g).toBe("material");
    expect(flat["Bilder"]).toBeUndefined(); // files shown as attachments, not text
    expect(flat["Kontaktperson"]).toBeUndefined(); // "N/A" is not information
  });
  it("the re-ingested «Ny bestilling» e-mail is hidden from the conversation, real replies are kept", () => {
    const echo = { id: "e", source: "email", sender_type: "customer", sender_name: "MCS Service - Postkontor", body: "Ny bestilling: BST-000075 Granitor", is_visible_to_customer: true, message_type: "message", created_at: "2026-11-19T07:52:46Z" };
    const reply = { ...echo, id: "r", body: "Takk, passer fint", sender_name: "Eirik Oseth" };
    expect(isOrderNotificationEcho(echo)).toBe(true);
    expect(isOrderNotificationEcho(reply)).toBe(false);
    const ids = deriveOrderConversationState("task_created", [echo, reply] as any).conversation.map((m: any) => m.id);
    expect(ids).toContain("r");
    expect(ids).not.toContain("e");
  });
});

const sub = { submitter_name: "Eirik Oseth", submitter_email: "eirik.oseth@mcselektrotavler.no" };
const elektro = { id: "a2", name: "MCS Elektrotavler AS" };

describe("avsenderidentitet på sporingssiden", () => {
  it("Eirik logged in as the requester is recorded as himself, with his own company, not MCS Service", () => {
    const w = resolveTrackingSender({ authUserId: "u1", authEmail: "Eirik.Oseth@mcselektrotavler.no", personName: "Eirik Oseth", primaryCompany: elektro, hasSubmissionCompanyAccess: false, submission: sub });
    expect(w).toMatchObject({ role: "requester", senderType: "customer", senderName: "Eirik Oseth", companyName: "MCS Elektrotavler AS", senderUserId: "u1" });
  });
  it("staff of the receiving company are internal under their own name", () => {
    const w = resolveTrackingSender({ authUserId: "u2", authEmail: "thomas@mcsservice.no", personName: "Thomas Treffen", primaryCompany: { id: "a1", name: "MCS Service AS" }, hasSubmissionCompanyAccess: true, submission: sub });
    expect(w).toMatchObject({ role: "internal", senderType: "internal", senderName: "Thomas Treffen" });
  });
  it("a signed-in user without access never becomes staff nor impersonates the requester", () => {
    const w = resolveTrackingSender({ authUserId: "u3", authEmail: "x@y.no", personName: "Ola", primaryCompany: null, hasSubmissionCompanyAccess: false, submission: sub });
    expect(w).toMatchObject({ role: "signed_in_other", senderType: "customer", senderName: "Ola" });
  });
  it("an anonymous token holder is still the external requester", () => {
    expect(resolveTrackingSender({ authUserId: null, authEmail: null, personName: null, primaryCompany: null, hasSubmissionCompanyAccess: false, submission: sub })).toMatchObject({ role: "anonymous", senderName: "Eirik Oseth", senderUserId: null });
  });
  it("labels show the real person (with company) instead of «MCS Service»", () => {
    const internal = { sender_type: "admin", sender_name: "Eirik Oseth", sender_user_id: "u1", sender_company_name: "MCS Elektrotavler AS" };
    expect(getMessageSenderLabel(internal, sub, "customer")).toBe("Eirik Oseth, MCS Elektrotavler AS");
    expect(getMessageSenderLabel(internal, sub, "admin")).toBe("Eirik Oseth, MCS Elektrotavler AS");
    const requester = { sender_type: "customer", sender_name: "Eirik Oseth", sender_user_id: "u1", sender_role: "requester" };
    expect(resolveSenderKind(requester, sub)).toBe("customer");
    expect(getMessageSenderLabel({ sender_type: "customer", sender_name: "MCS Service - Postkontor" }, sub, "customer")).toBe("MCS Service");
  });
});

describe("varsling til montør", () => {
  const techs = [
    { id: "t1", name: "Marcus", email: "marcus@mcselektrotavler.no", user_id: "m1", event_id: "e1" },
    { id: "t1", name: "Marcus", email: "marcus@mcselektrotavler.no", user_id: "m1", event_id: "e2" },
    { id: "t2", name: "Uten e-post", email: null, user_id: null, event_id: "e1" },
    { id: "t3", name: "Eirik", email: "eirik@x.no", user_id: "u1", event_id: "e1" },
  ];
  it("one recipient per technician, missing e-mail flagged, sender never notifies himself", () => {
    expect(planTechnicianRecipients(techs, "u1").map((p) => [p.tech.id, p.action])).toEqual([["t1", "send"], ["t2", "no_email"], ["t3", "skip_self"]]);
  });
  it("e-mail names sender, job and content, escapes HTML and links to authenticated job info", () => {
    const m = buildTechnicianMessageEmail({ senderName: "Eirik Oseth", senderCompany: "MCS Elektrotavler AS", jobRef: "60579", jobTitle: "Skygard Service", body: "Ta med <kabel>", attachmentNames: ["skisse.pdf"], eventId: "e1", messageId: "msg1" });
    expect(m.subject).toBe("Ny melding på jobb 60579 – Skygard Service");
    expect(m.html).toContain("Eirik Oseth, MCS Elektrotavler AS");
    expect(m.html).toContain("Ta med &lt;kabel&gt;");
    expect(m.html).toContain("skisse.pdf");
    expect(m.html).toContain("/job-info/e1");
  });
  it("ambiguous outcomes are never treated as retryable failures", () => {
    expect(classifySendOutcome({ ok: true })).toBe("accepted");
    expect(classifySendOutcome({ ok: false, reason: "network_error" })).toBe("unknown");
    expect(classifySendOutcome({ ok: false, reason: "graph_forbidden" })).toBe("failed");
    expect(RETRYABLE.has("unknown")).toBe(false);
    expect(RETRYABLE.has("accepted")).toBe(false);
    expect(RETRYABLE.has("failed")).toBe(true);
  });
});
