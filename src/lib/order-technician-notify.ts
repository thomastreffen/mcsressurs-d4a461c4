// Presentation of technician e-mail outcomes. Sent ≠ read: «Akseptert» means
// Microsoft took the e-mail, not that the technician has read it.
export const TECH_NOTIFY_LABEL: Record<string, string> = {
  pending: "Sendes…",
  accepted: "E-post akseptert av Microsoft",
  failed: "E-post feilet",
  unknown: "Ukjent utfall – kontroller før nytt forsøk",
  no_email: "Mangler e-postadresse",
  no_assignee: "Ingen tildelt montør – ikke varslet",
  skipped_self: "Ikke varslet (avsender selv)",
};
export const techNotifyRetryable = (status: string) => status === "failed" || status === "no_email";
