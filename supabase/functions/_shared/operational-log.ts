/** Operational logs accept fixed event codes only, never provider errors, tokens or business payloads. */
export function operationalLog(level: "log" | "info" | "warn" | "error", event: string) {
  const code = /^[A-Z][A-Z0-9_]{0,119}$/.test(event) ? event : "REDACTED_EVENT";
  console[level](JSON.stringify({ event: code }));
}

/** Failed webhook evidence keeps only Graph identifiers, not clientState, tokens or message contents. */
export function redactedWebhookEvidence(notification: Record<string, unknown>) {
  const identifier = (key: string) => typeof notification[key] === "string" ? (notification[key] as string).slice(0, 1000) : null;
  return { subscriptionId: identifier("subscriptionId"), resource: identifier("resource"), changeType: identifier("changeType") };
}