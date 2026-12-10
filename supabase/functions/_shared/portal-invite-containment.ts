/** P0 containment: never mint credentials, mutate portal grants or send before a verified delivery path exists. */
export async function containedPortalInvite(req: Request, client: any, corsHeaders: Record<string, string>) {
  const headers = { ...corsHeaders, "Content-Type": "application/json" };
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "method_not_allowed" }), { status: 405, headers });
  const auth = req.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ") || !auth.slice(7).trim()) return new Response(JSON.stringify({ error: "unauthorized" }), { status: 401, headers });
  const { data, error } = await client.auth.getClaims(auth.slice(7));
  if (error || !data?.claims?.sub) return new Response(JSON.stringify({ error: "unauthorized" }), { status: 401, headers });
  return new Response(JSON.stringify({
    error: "portal_invitation_temporarily_disabled",
    message: "Nye portalinvitasjoner er midlertidig sperret av sikkerhetshensyn. Eksisterende portaltilgang er ikke endret.",
  }), { status: 503, headers });
}