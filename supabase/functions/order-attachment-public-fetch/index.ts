import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";
import { signOrderAttachment } from "../_shared/order-attachment-access.ts";

const BodySchema = z.object({ tracking_token: z.string().trim().min(1).max(200), attachment_id: z.string().uuid() });
Deno.serve(async (req) => {
  const json = (status: number, payload: unknown) => new Response(JSON.stringify(payload), {
    status, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
  if (req.method === "OPTIONS") return json(200, {});
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
  try {
    const parsed = BodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json(400, { error: "Ugyldig sporingslenke eller vedleggsvalg" });
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const result = await signOrderAttachment(admin, parsed.data.tracking_token, parsed.data.attachment_id);
    return json(result.status, result.payload);
  } catch {
    console.error("order_attachment_fetch_failed");
    return json(500, { error: "Kunne ikke hente vedlegget" });
  }
});