// Structured, read-only view of the originally submitted order.
// One source (order_form_submission_values + template labels) for the public
// tracking page and the internal job view. Additions/messages are never mixed in.

export interface OverviewField { field_key: string; label?: string | null; field_type?: string | null; sort_order?: number | null; section_order?: number | null }
export interface OverviewValue { field_key: string; value: unknown }
export interface OverviewItem { key: string; label: string; value: string; multiline: boolean }
export interface OverviewGroup { id: string; title: string; items: OverviewItem[] }

const FILE_TYPES = new Set(["file_upload", "image_upload", "signature", "file", "image"]);

const GROUPS: { id: string; title: string; prefixes: string[] }[] = [
  { id: "work", title: "Arbeid som skal utføres", prefixes: ["oppdragstittel", "arbeidsbeskrivelse", "beskrivelse"] },
  { id: "site", title: "Oppdragssted", prefixes: ["oppdragssted", "anleggsadresse", "adresse", "postnummer", "poststed"] },
  { id: "customer", title: "Kunde", prefixes: ["firmanavn", "kundenavn", "org_nr"] },
  { id: "contact", title: "Kontakt på stedet", prefixes: ["kontaktperson", "telefon_kunde", "epost_kunde"] },
  { id: "time", title: "Ønsket tidspunkt", prefixes: ["oensket_dato", "onsket_dato", "klokkeslett", "oensket_tid"] },
  { id: "material", title: "Materiell", prefixes: ["materialansvar", "hva_leverer_bestiller", "hva_skaffer_service", "materiell"] },
  { id: "requester", title: "Bestiller", prefixes: ["bestiller_"] },
  { id: "billing", title: "Faktura", prefixes: ["fakturamottaker", "fakturamerking", "referanse_po", "prismodell"] },
];

/** Template keys carry a random suffix (e.g. firmanavn_mn7aqiio0); match on the base. */
export function baseKey(key: string): string {
  return key.replace(/_m[a-z0-9]{6,}\d*$/i, "").toLowerCase();
}

const EMPTY = new Set(["", "n/a", "na", "-", "null", "undefined"]);

export function formatOverviewValue(raw: unknown, key: string): string {
  if (raw == null) return "";
  if (typeof raw === "object" && !Array.isArray(raw)) {
    const o = raw as Record<string, unknown>;
    if ("model" in o) {
      const model = o.model === "fastpris" ? `Fastpris${o.fixed_price ? ` kr ${o.fixed_price}` : ""}` : o.model === "timebasert" ? "Timebasert" : String(o.model ?? "");
      return [model, o.note ? String(o.note) : ""].filter(Boolean).join(" – ");
    }
    if ("address" in o || "adresse" in o) return String(o.address ?? o.adresse ?? "");
    return Object.values(o).filter((v) => v != null && typeof v !== "object").join(", ");
  }
  if (Array.isArray(raw)) return raw.map((v) => formatOverviewValue(v, key)).filter(Boolean).join(", ");
  const s = String(raw).trim();
  if (/dato/.test(baseKey(key)) && /^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const [y, m, d] = s.split("-");
    return `${d}.${m}.${y}`;
  }
  return s;
}

export function buildSubmissionOverview(fields: OverviewField[], values: OverviewValue[]): OverviewGroup[] {
  const meta = new Map(fields.map((f) => [f.field_key, f]));
  const order = new Map(fields.map((f, i) => [f.field_key, i]));
  const groups = new Map<string, OverviewGroup>();
  const seen = new Set<string>();
  const sorted = [...values].sort((a, b) => (order.get(a.field_key) ?? 999) - (order.get(b.field_key) ?? 999));
  for (const v of sorted) {
    const f = meta.get(v.field_key);
    if (v.field_key === "admin_message" || (f?.field_type && FILE_TYPES.has(f.field_type))) continue;
    const value = formatOverviewValue(v.value, v.field_key);
    if (EMPTY.has(value.trim().toLowerCase())) continue;
    const base = baseKey(v.field_key);
    const label = (f?.label || base.replace(/_/g, " ")).trim();
    // The same answer copied into several address fields is shown once.
    const dedupe = `${label.toLowerCase()}|${value.toLowerCase()}`;
    if (seen.has(dedupe)) continue;
    seen.add(dedupe);
    const def = GROUPS.find((g) => g.prefixes.some((p) => base.startsWith(p))) ?? { id: "other", title: "Andre opplysninger" };
    if (!groups.has(def.id)) groups.set(def.id, { id: def.id, title: def.title, items: [] });
    groups.get(def.id)!.items.push({ key: v.field_key, label, value, multiline: value.length > 80 || value.includes("\n") || f?.field_type === "long_text" });
  }
  const rank = (id: string) => { const i = GROUPS.findIndex((g) => g.id === id); return i < 0 ? 99 : i; };
  return [...groups.values()].sort((a, b) => rank(a.id) - rank(b.id));
}

/**
 * The internal «Ny bestilling: BST-…» notification can be picked up again by the
 * mailbox sync and stored as a conversation message. It is a copy of the order,
 * not a message from anyone, and is hidden from every conversation view.
 */
export function isOrderNotificationEcho(m: { source?: string | null; body?: string | null; sender_name?: string | null; sender_user_id?: string | null }): boolean {
  if (m.source !== "email" || m.sender_user_id) return false;
  const body = (m.body || "").trimStart();
  return /^Ny bestilling:\s*BST-\d+/i.test(body);
}
