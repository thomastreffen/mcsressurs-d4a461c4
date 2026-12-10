// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { authorizeOfferPdf } from "../../supabase/functions/_shared/offer-pdf-access";
import { containedPortalInvite } from "../../supabase/functions/_shared/portal-invite-containment";
import { operationalLog } from "../../supabase/functions/_shared/operational-log";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { z } from "zod";
import { OfferPdfAccessError } from "../../supabase/functions/_shared/offer-pdf-access";

const id = "00000000-0000-4000-8000-000000000001";
const company = "00000000-0000-4000-8000-000000000002";
const userId = "00000000-0000-4000-8000-000000000003";
const cors = { "Access-Control-Allow-Origin": "*" };
function client(options: { valid?: boolean; visible?: boolean; allowed?: boolean; actionAllowed?: boolean; rpcError?: boolean } = {}) {
  const calls: any[] = [];
  const calc = { id, company_id: company, total_price: 100, customer_name: "Syntetisk", project_title: "Isolert", ai_analysis: {}, created_by: "not-the-caller" };
  const c = {
    auth: { getClaims: vi.fn(async () => ({ data: options.valid === false ? null : { claims: { sub: userId } }, error: null })) },
    from: vi.fn((table: string) => {
      calls.push(["table", table]);
      const q: any = {};
      for (const method of ["select", "eq", "is", "order", "limit", "insert", "update"]) q[method] = (...args: any[]) => { calls.push([table, method, ...args]); return q; };
      const result = () => ({ data: table === "calculations" ? (options.visible === false ? null : calc) : table === "company_settings" ? { id: company, company_name: "Syntetisk selskap" } : table === "offers" ? { id, offer_number: "SYNTHETIC", content_hash: "old" } : [], count: 0, error: null });
      q.maybeSingle = q.single = async () => result();
      q.then = (ok: any, no: any) => Promise.resolve(result()).then(ok, no);
      return q;
    }),
    rpc: vi.fn(async (name: string, args: any) => { calls.push([name, args]); return { data: name === "can_generate_offer_pdf" ? options.actionAllowed !== false : options.allowed !== false, error: options.rpcError ? {} : null }; }),
  };
  return { c, calls };
}
afterEach(() => vi.restoreAllMocks());
describe("P0 server-side offer authorization", () => {
  it("anonymous cannot reach any object read", async () => {
    const { c } = client();
    await expect(authorizeOfferPdf(c, null, id, true)).rejects.toMatchObject({ status: 401 });
    expect(c.from).not.toHaveBeenCalled();
  });
  it("invalid authentication cannot reach object reads", async () => {
    const { c } = client({ valid: false });
    await expect(authorizeOfferPdf(c, "Bearer invalid", id, true)).rejects.toMatchObject({ status: 401 });
    expect(c.from).not.toHaveBeenCalled();
  });
  it("foreign, hidden or deleted object is denied without privilege", async () => {
    const { c, calls } = client({ visible: false });
    await expect(authorizeOfferPdf(c, "Bearer synthetic", id, true)).rejects.toMatchObject({ status: 403 });
    expect(c.rpc).not.toHaveBeenCalled();
    expect(calls).toContainEqual(["calculations", "is", "deleted_at", null]);
  });
  it("view action uses the object's actual company and authenticated caller", async () => {
    const { c } = client();
    expect((await authorizeOfferPdf(c, "Bearer synthetic", id, true)).userId).toBe(userId);
    expect(c.rpc).toHaveBeenCalledWith("has_company_access", { _uid: userId, _company: company, _module: "finance", _level: "view" });
  });
  it("generation requires edit, not merely view", async () => {
    const { c } = client({ allowed: false });
    await expect(authorizeOfferPdf(c, "Bearer synthetic", id, false)).rejects.toMatchObject({ status: 403 });
    expect(c.rpc).toHaveBeenCalledWith("has_company_access", { _uid: userId, _company: company, _module: "finance", _level: "edit" });
  });
  it("permission lookup failure is denied", async () => {
    await expect(authorizeOfferPdf(client({ rpcError: true }).c, "Bearer synthetic", id, false)).rejects.toMatchObject({ status: 403 });
  });
  it("company access alone cannot override a denied offer action", async () => {
    const { c } = client({ actionAllowed: false });
    await expect(authorizeOfferPdf(c, "Bearer synthetic", id, false)).rejects.toMatchObject({ status: 403 });
    expect(c.rpc).toHaveBeenCalledWith("can_generate_offer_pdf", { _calculation_id: id, _preview: false });
  });
});

function loadPdf(caller: any) {
  let source = readFileSync("supabase/functions/generate-offer-pdf/index.ts", "utf8");
  const ast = ts.createSourceFile("handler.ts", source, ts.ScriptTarget.Latest, true);
  for (const s of [...ast.statements].reverse()) if (ts.isImportDeclaration(s)) source = source.slice(0, s.pos) + source.slice(s.end);
  const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None } }).outputText;
  let handler: any;
  const storage = { upload: vi.fn(async () => ({ error: null })), createSignedUrl: vi.fn(async () => ({ data: { signedUrl: "https://files.example.test/synthetic" }, error: null })) };
  const privileged = { storage: { from: vi.fn(() => storage) } };
  const create = vi.fn((_url: string, key: string, _options?: any) => key === "synthetic-service" ? privileged : caller);
  const doc: any = { internal: { pageSize: { getWidth: () => 210, getHeight: () => 297 }, getNumberOfPages: () => 1 }, output: () => new ArrayBuffer(1), splitTextToSize: (s: string) => [s], getNumberOfPages: () => 1, getTextWidth: () => 10 };
  const docProxy = new Proxy(doc, { get: (obj, key) => obj[key] ?? (() => undefined) });
  new Function("serve", "createClient", "jsPDF", "corsHeaders", "z", "authorizeOfferPdf", "OfferPdfAccessError", "Deno", code)(
    (h: any) => { handler = h; }, create, function() { return docProxy; }, cors, z, authorizeOfferPdf, OfferPdfAccessError,
    { env: { get: (k: string) => k === "SUPABASE_SERVICE_ROLE_KEY" ? "synthetic-service" : "synthetic-anon" } },
  );
  return { handler, create, privileged };
}
describe("actual PDF endpoint with completely synthetic dependencies", () => {
  it("direct anonymous API request fails before creating either client", async () => {
    const h = loadPdf(client().c);
    expect((await h.handler(new Request("https://app.example.test", { method: "POST", body: JSON.stringify({ calculation_id: id }) }))).status).toBe(401);
    expect(h.create).not.toHaveBeenCalled();
  });
  it("invalid body rejected before storage privileges", async () => {
    const h = loadPdf(client().c);
    expect((await h.handler(new Request("https://app.example.test", { method: "POST", headers: { Authorization: "Bearer synthetic" }, body: '{"calculation_id":"bad"}' }))).status).toBe(400);
    expect(h.create).not.toHaveBeenCalled();
  });
  it("direct foreign-object request never creates privileged client", async () => {
    const h = loadPdf(client({ visible: false }).c);
    expect((await h.handler(new Request("https://app.example.test", { method: "POST", headers: { Authorization: "Bearer synthetic" }, body: JSON.stringify({ calculation_id: id }) }))).status).toBe(403);
    expect(h.create).toHaveBeenCalledTimes(1);
    expect(h.privileged.storage.from).not.toHaveBeenCalled();
  });
  it("authorized preview signs only generated object for five minutes", async () => {
    const { c, calls } = client();
    const h = loadPdf(c);
    const res = await h.handler(new Request("https://app.example.test", { method: "POST", headers: { Authorization: "Bearer synthetic" }, body: JSON.stringify({ calculation_id: id, preview_only: true, created_by: "forged" }) }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ pdf_url: "https://files.example.test/synthetic" });
    expect(calls).toContainEqual(["company_settings", "eq", "id", company]);
    const storage = h.privileged.storage.from.mock.results[0].value;
    expect(storage.createSignedUrl).toHaveBeenCalledWith(expect.stringContaining(id + "/preview-"), 300);
    expect(calls.some(c => c[1] === "insert")).toBe(false);
  });
  it("authorized generation writes with caller RLS and server identity, never submitted creator", async () => {
    const { c, calls } = client();
    const h = loadPdf(c);
    const res = await h.handler(new Request("https://app.example.test", { method: "POST", headers: { Authorization: "Bearer synthetic" }, body: JSON.stringify({ calculation_id: id, created_by: "forged" }) }));
    expect(res.status).toBe(200);
    const insert = calls.find(c => c[0] === "offers" && c[1] === "insert");
    expect(insert[2]).toMatchObject({ created_by: userId, company_id: company, calculation_id: id });
    expect(h.create.mock.calls[0][2].global.headers.Authorization).toBe("Bearer synthetic");
  });
});

describe("portal fail-closed containment and logging", () => {
  it.each(["staff-admin", "portal-admin", "external", "technician"])("%s cannot mint a link, mutate grants or send", async () => {
    const { c } = client();
    const req = new Request("https://app.example.test", { method: "POST", headers: { Authorization: "Bearer synthetic" }, body: JSON.stringify({ email: "someone@example.test", project_ids: [id], account_id: "foreign" }) });
    const res = await containedPortalInvite(req, c, cors);
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ error: "portal_invitation_temporarily_disabled" });
    expect(c.from).not.toHaveBeenCalled();
    expect(c.rpc).not.toHaveBeenCalled();
    expect((c.auth as any).admin).toBeUndefined();
  });
  it("anonymous portal request is rejected without object access", async () => {
    const { c } = client();
    expect((await containedPortalInvite(new Request("https://app.example.test", { method: "POST" }), c, cors)).status).toBe(401);
    expect(c.auth.getClaims).not.toHaveBeenCalled();
  });
  it("invalid portal authentication is rejected", async () => {
    expect((await containedPortalInvite(new Request("https://app.example.test", { method: "POST", headers: { Authorization: "Bearer invalid" } }), client({ valid: false }).c, cors)).status).toBe(401);
  });
  it("sensitive or untrusted log event is redacted rather than serialized", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    operationalLog("error", "Bearer synthetic-secret person@example.test");
    expect(log).toHaveBeenCalledWith('{"event":"REDACTED_EVENT"}');
    operationalLog("error", "AI_OUTPUT_PARSE_FAILED");
    expect(log).toHaveBeenLastCalledWith('{"event":"AI_OUTPUT_PARSE_FAILED"}');
  });
});