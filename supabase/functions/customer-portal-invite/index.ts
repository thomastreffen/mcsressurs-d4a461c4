import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { containedPortalInvite } from "../_shared/portal-invite-containment.ts";

// Fail closed until object-bound recipient verification and a trusted delivery channel are verified.
// No service-role client, Auth link generation, grants, account linking or e-mail delivery here.
Deno.serve(async (req) => {
  try {
    const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") || "" } },
    });
    return await containedPortalInvite(req, client, corsHeaders);
  } catch {
    return new Response(JSON.stringify({ error: "portal_invitation_temporarily_disabled" }), {
      status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});