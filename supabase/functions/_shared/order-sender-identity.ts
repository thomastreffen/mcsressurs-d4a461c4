// Pure: who is writing on the public tracking page. Identity always comes from
// the verified session, never from browser-supplied sender fields.
export type TrackingSenderRole = "requester" | "internal" | "signed_in_other" | "anonymous";

export interface TrackingSenderInput {
  authUserId: string | null;
  authEmail: string | null;
  personName: string | null;
  primaryCompany: { id: string; name: string | null } | null;
  hasSubmissionCompanyAccess: boolean;
  submission: { submitter_name?: string | null; submitter_email?: string | null; notification_recipient_email?: string | null; notification_recipient_name?: string | null; company_name?: string | null };
}

export interface TrackingSender {
  role: TrackingSenderRole;
  senderType: "customer" | "internal";
  senderUserId: string | null;
  senderName: string;
  companyId: string | null;
  companyName: string | null;
  source: "public_tracking_customer" | "public_tracking_internal" | "public_tracking_requester";
  audienceNote: string;
}

const norm = (v?: string | null) => (v || "").trim().toLowerCase();

export function resolveTrackingSender(i: TrackingSenderInput): TrackingSender {
  const requesterName = i.submission.submitter_name || i.submission.notification_recipient_name || "Bestiller";
  if (!i.authUserId) {
    return { role: "anonymous", senderType: "customer", senderUserId: null, senderName: requesterName, companyId: null, companyName: null, source: "public_tracking_customer", audienceNote: "Meldingen sendes til MCS og vises på denne sporingssiden." };
  }
  const own = i.personName || i.authEmail || "Ukjent bruker";
  const email = norm(i.authEmail);
  const isRequester = !!email && (email === norm(i.submission.submitter_email) || email === norm(i.submission.notification_recipient_email));
  if (isRequester) {
    return { role: "requester", senderType: "customer", senderUserId: i.authUserId, senderName: own, companyId: i.primaryCompany?.id ?? null, companyName: i.primaryCompany?.name ?? null, source: "public_tracking_requester", audienceNote: "Du skriver som bestiller. Meldingen går til saksbehandler og vises på sporingssiden." };
  }
  if (i.hasSubmissionCompanyAccess) {
    return { role: "internal", senderType: "internal", senderUserId: i.authUserId, senderName: own, companyId: i.primaryCompany?.id ?? null, companyName: i.primaryCompany?.name ?? null, source: "public_tracking_internal", audienceNote: "Du skriver som intern bruker med ditt eget navn. Meldingen blir synlig for bestiller på sporingssiden." };
  }
  // Signed in, but neither the requester nor staff of the receiving company:
  // never impersonate the requester and never label as staff.
  return { role: "signed_in_other", senderType: "customer", senderUserId: i.authUserId, senderName: own, companyId: i.primaryCompany?.id ?? null, companyName: i.primaryCompany?.name ?? null, source: "public_tracking_customer", audienceNote: "Du skriver med ditt eget navn. Meldingen går til saksbehandler og vises på sporingssiden." };
}
