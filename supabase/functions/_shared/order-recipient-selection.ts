export interface OrderRecipient {
  id: string; name: string; participant_type: string; user_id: string | null;
  technician_id: string | null; email: string | null; is_active: boolean;
  auto_roles?: string[]; receives_notifications?: boolean;
}
export interface RecipientSelection { customer: boolean; technicians: boolean; internal_participant_ids: string[] }

/** Inputs are intent only. The caller supplies live server-resolved participants/assignments. */
export function resolveOrderRecipients(selection: RecipientSelection, participants: OrderRecipient[], assignedIds: string[], isInternal: boolean, confirmed: boolean) {
  if (!isInternal) throw new Error("recipient_selection_forbidden");
  if (selection.customer && !confirmed) throw new Error("customer_share_confirmation_required");
  const active = participants.filter(p => p.is_active);
  const internalIds = [...new Set(selection.internal_participant_ids)];
  if (internalIds.some(id => !active.some(p => p.id === id && p.participant_type === "internal_user" && !p.technician_id && !p.auto_roles?.includes("bestiller")))) throw new Error("invalid_recipient");
  const recipients = active.filter(p =>
    (selection.customer && p.auto_roles?.includes("bestiller")) ||
    (selection.technicians && !!p.technician_id && assignedIds.includes(p.technician_id)) || internalIds.includes(p.id));
  if (selection.customer && !recipients.some(p => p.auto_roles?.includes("bestiller"))) throw new Error("requester_unavailable");
  return { ids: [...new Set(recipients.map(p => p.id))], shared: selection.customer,
    notifyTechnicians: selection.technicians, noAssignee: selection.technicians && assignedIds.length === 0 };
}

/** Same mailbox/user in several roles receives exactly one copy, customer role wins. */
export function dedupeOrderRecipients(participants: OrderRecipient[], senderId: string | null) {
  const seenEmails = new Set<string>(), seenUsers = new Set<string>();
  return [...participants].sort((a,b) => Number(!!b.auto_roles?.includes("bestiller")) - Number(!!a.auto_roles?.includes("bestiller"))).filter(p => {
    const email = p.email?.trim().toLowerCase();
    if (p.user_id && p.user_id === senderId) return false;
    if ((email && seenEmails.has(email)) || (p.user_id && seenUsers.has(p.user_id))) return false;
    if (email) seenEmails.add(email);
    if (p.user_id) seenUsers.add(p.user_id);
    return true;
  });
}

export function deliveryOutcome(r: { ok: boolean; status: number | null; reason?: string }) {
  if (r.ok) return "accepted";
  if (r.status === null && ["network_error", "unknown_graph_outcome"].includes(r.reason ?? "")) return "unknown";
  if (r.status !== null && (r.status >= 500 || [408,429].includes(r.status))) return "unknown";
  return "failed";
}