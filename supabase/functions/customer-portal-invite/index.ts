import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { handlePortalInvite } from "../_shared/portal-invite-containment.ts";

// Object- and recipient-bound invitations. The service client may only record delivery status;
// it never mints Auth links, creates accounts or grants access. The response never contains the link.
Deno.serve(async (req) => {
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const client = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") || "" } },
    });
    const service = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    return await handlePortalInvite(req, client, service, corsHeaders);
  } catch {
    return new Response(JSON.stringify({ error: "invitation_failed" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
