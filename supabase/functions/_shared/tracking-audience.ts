// Decides who a message written on the public tracking page reaches.
// Only a server-verified internal sender may choose; everyone else always
// writes to the responsible MCS contact (shared with the orderer).
export type TrackingAudience = "customer" | "technicians" | "internal";

export function resolveTrackingAudience(requested: unknown, isInternalSender: boolean) {
  const a: TrackingAudience = isInternalSender && (requested === "technicians" || requested === "internal") ? requested : "customer";
  const shared = a === "customer";
  return {
    audience: a,
    is_visible_to_customer: shared,
    visibility: shared ? "shared" : "internal",
    notify_technicians: a === "technicians",
  };
}
