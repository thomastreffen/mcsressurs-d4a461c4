/** Caller-RLS and live company/action access must succeed before storage privileges exist. */
export class OfferPdfAccessError extends Error {
  constructor(public status: number, public code: string) { super(code); }
}

export async function authorizeOfferPdf(client: any, header: string | null, calculationId: string, preview: boolean) {
  if (!header?.startsWith("Bearer ") || !header.slice(7).trim()) throw new OfferPdfAccessError(401, "unauthorized");
  const { data: claims, error: authError } = await client.auth.getClaims(header.slice(7));
  const userId = claims?.claims?.sub;
  if (authError || !userId) throw new OfferPdfAccessError(401, "unauthorized");
  // No service-role read: a hidden, deleted or foreign object is indistinguishable from a missing one.
  const { data: calc, error } = await client.from("calculations").select("*")
    .eq("id", calculationId).is("deleted_at", null).maybeSingle();
  if (error || !calc?.company_id) throw new OfferPdfAccessError(403, "calculation_access_denied");
  const permission = await client.rpc("has_company_access", {
    _uid: userId, _company: calc.company_id, _module: "finance", _level: preview ? "view" : "edit",
  });
  if (permission.error || permission.data !== true) throw new OfferPdfAccessError(403, "offer_action_denied");
  const action = await client.rpc("can_generate_offer_pdf", { _calculation_id: calculationId, _preview: preview });
  if (action.error || action.data !== true) throw new OfferPdfAccessError(403, "offer_action_denied");
  return { userId, calc };
}