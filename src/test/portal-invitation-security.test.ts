import { describe, it, expect, vi } from "vitest";
vi.mock("../../supabase/functions/_shared/m365-sender.ts", () => ({ sendMail: vi.fn() }));
import { handlePortalInvite, parseInviteBody, invitationMail } from "../../supabase/functions/_shared/portal-invite-containment";
import { readInvitationToken } from "@/lib/portal-invitation";

const cors = { "Access-Control-Allow-Origin": "*" };
const cust = "11111111-1111-4111-8111-111111111111";
const proj = "22222222-2222-4222-8222-222222222222";
const token = "a".repeat(64);
function clients(opts: { valid?: boolean; rpcError?: string } = {}) {
  const client = {
    auth: { getClaims: vi.fn(async () => ({ data: opts.valid === false ? null : { claims: { sub: "u" } }, error: null })) },
    rpc: vi.fn(async () => opts.rpcError ? { data: null, error: { message: opts.rpcError } } : { data: { invitation_id: "inv", token, email: "kunde@example.test" }, error: null }),
  };
  const service = { rpc: vi.fn(async () => ({ data: null, error: null })) };
  return { client, service };
}
const req = (body: unknown, auth = "Bearer synthetic") => new Request("https://x.test", { method: "POST", headers: { Authorization: auth }, body: JSON.stringify(body) });
const good = { customer_id: cust, email: "Kunde@Example.test", project_ids: [proj] };

describe("portal invitation", () => {
  it("never returns the link or token to the inviter and sends only to the bound address", async () => {
    const { client, service } = clients();
    const send = vi.fn(async (_m: { to: string }) => ({ ok: true as const, status: 202, via: "system" as const }));
    const res = await handlePortalInvite(req(good), client, service, cors, { send });
    const text = await res.text();
    expect(res.status).toBe(200);
    expect(text).not.toContain(token);
    expect(JSON.parse(text)).toEqual({ invitation_id: "inv", delivery: "accepted_by_provider" });
    expect(send.mock.calls[0]![0].to).toBe("kunde@example.test");
    expect(client.rpc).toHaveBeenCalledWith("create_portal_invitation", expect.objectContaining({ _customer_id: cust, _email: "kunde@example.test", _project_ids: [proj] }));
    expect(service.rpc).toHaveBeenCalledWith("set_portal_invitation_delivery", { _invitation_id: "inv", _status: "accepted_by_provider" });
  });
  it("blocked system sender leaves the invitation undelivered, not leaked", async () => {
    const { client, service } = clients();
    const res = await handlePortalInvite(req(good), client, service, cors, { send: async () => ({ ok: false, status: null, via: "system", reason: "pilot_blocked" }) });
    expect(res.status).toBe(202);
    const body = await res.json();
    expect(body).toEqual({ invitation_id: "inv", delivery: "unavailable" });
  });
  it.each(["forbidden", "project_not_bound_to_customer", "email_bound_to_other_customer"])("server refusal %s sends nothing", async (code) => {
    const { client, service } = clients({ rpcError: code });
    const send = vi.fn();
    const res = await handlePortalInvite(req(good), client, service, cors, { send });
    expect(res.status).toBe(403);
    expect((await res.json()).error).toBe(code);
    expect(send).not.toHaveBeenCalled();
    expect(service.rpc).not.toHaveBeenCalled();
  });
  it("anonymous and invalid sessions are rejected before any database call", async () => {
    const a = clients();
    expect((await handlePortalInvite(new Request("https://x.test", { method: "POST" }), a.client, a.service, cors)).status).toBe(401);
    const b = clients({ valid: false });
    expect((await handlePortalInvite(req(good), b.client, b.service, cors)).status).toBe(401);
    expect(b.client.rpc).not.toHaveBeenCalled();
  });
  it("rejects unknown fields such as a foreign account or extra grants", () => {
    expect(parseInviteBody({ ...good, account_id: "foreign" })).toBeNull();
    expect(parseInviteBody({ ...good, project_ids: ["not-a-uuid"] })).toBeNull();
    expect(parseInviteBody({ ...good, portal_role: "super_admin" })).toBeNull();
  });
  it("invitation link carries the token only in the URL fragment", () => {
    const m = invitationMail("kunde@example.test", token, "<b>x</b>");
    expect(m.html).toContain(`/portal/activate#invitation=${token}`);
    expect(m.html).not.toContain("<b>x</b>");
  });
  it("activation page only accepts a well-formed token", () => {
    const store = new Map<string, string>();
    const s = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    expect(readInvitationToken("#invitation=bad", s)).toBeNull();
    expect(readInvitationToken(`#invitation=${token}`, s)).toBe(token);
    expect(readInvitationToken("", s)).toBe(token);
  });
});
