// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { signOrderAttachment } from "../../supabase/functions/_shared/order-attachment-access";
import { operationalLog, redactedWebhookEvidence } from "../../supabase/functions/_shared/operational-log";

afterEach(() => vi.restoreAllMocks());
function attachment(opts: { visible?: boolean; signError?: boolean; lookupError?: boolean } = {}) {
  const signer = vi.fn(async () => ({ data: opts.signError ? null : { signedUrl: "https://files.example.test/synthetic" }, error: opts.signError ? {} : null }));
  const from = vi.fn(() => ({ createSignedUrl: signer, list: vi.fn(() => { throw new Error("Filename search must never happen"); }) }));
  const admin = { rpc: vi.fn(async () => ({ data: opts.visible === false ? null : [{ file_path: "synthetic/exact.pdf", file_name: "original.pdf" }], error: opts.lookupError ? {} : null })), storage: { from } };
  return { admin, signer, from };
}
describe("exact token-authorized attachment signing", () => {
  it("legitimate customer token signs only returned object with fixed short expiry", async () => {
    const f = attachment();
    const r = await signOrderAttachment(f.admin, "synthetic-token", "synthetic-id");
    expect(r.status).toBe(200);
    expect(f.admin.rpc).toHaveBeenCalledWith("get_attachment_by_token", { _token: "synthetic-token", _attachment_id: "synthetic-id" });
    expect(f.from).toHaveBeenCalledWith("order-form-attachments");
    expect(f.signer).toHaveBeenCalledWith("synthetic/exact.pdf", 300);
  });
  it.each(["wrong token", "foreign object", "internal message", "deleted or revoked"])("%s: denied RPC result never reaches signing", async () => {
    const f = attachment({ visible: false });
    expect((await signOrderAttachment(f.admin, "denied", "foreign")).status).toBe(404);
    expect(f.from).not.toHaveBeenCalled();
  });
  it("signing failure cannot search or sign a similar filename", async () => {
    const f = attachment({ signError: true });
    expect((await signOrderAttachment(f.admin, "synthetic", "id")).status).toBe(500);
    expect(f.signer).toHaveBeenCalledTimes(1);
    expect(f.from.mock.results[0].value.list).not.toHaveBeenCalled();
  });
  it("lookup failure never signs anything", async () => {
    const f = attachment({ lookupError: true });
    expect((await signOrderAttachment(f.admin, "synthetic", "id")).status).toBe(500);
    expect(f.signer).not.toHaveBeenCalled();
  });
});

function extractHandler(content: string) {
  let source = readFileSync("supabase/functions/extract-user-document/index.ts", "utf8");
  const ast = ts.createSourceFile("handler.ts", source, ts.ScriptTarget.Latest, true);
  for (const s of [...ast.statements].reverse()) if (ts.isImportDeclaration(s)) source = source.slice(0, s.pos) + source.slice(s.end);
  const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None } }).outputText;
  let handler: any;
  const update = vi.fn(() => ({ eq: async () => ({ error: null }) }));
  const db = { auth: { getClaims: async () => ({ data: { claims: { sub: "synthetic" } } }) },
    storage: { from: () => ({ download: async () => ({ data: new Blob(["synthetic-file"], { type: "application/pdf" }), error: null }) }) },
    from: () => ({ update }) };
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ choices: [{ message: { content } }] })));
  new Function("serve", "createClient", "Deno", "fetch", "operationalLog", code)((h: any) => { handler = h; }, () => db,
    { env: { get: () => "synthetic" } }, fetchMock, operationalLog);
  return { handler, fetchMock, update };
}
describe("actual personal-document handler logging with no network", () => {
  it("new dead letters preserve Graph references without secrets or injected content", () => {
    expect(redactedWebhookEvidence({ subscriptionId: "synthetic-sub", resource: "users/synthetic/messages/id", changeType: "created", clientState: "secret", validationTokens: ["secret"], body: "private-content", email: "person@example.test" })).toEqual({ subscriptionId: "synthetic-sub", resource: "users/synthetic/messages/id", changeType: "created" });
  });
  it("parse failure neither logs nor returns provider content", async () => {
    const secret = "SYNTHETIC_SECRET person@example.test sensitive-body";
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const f = extractHandler(secret);
    const r = await f.handler(new Request("https://app.example.test", { method: "POST", headers: { Authorization: "Bearer synthetic" }, body: JSON.stringify({ document_id: "synthetic", file_path: "synthetic/exact.pdf" }) }));
    expect(r.status).toBe(500);
    const body = await r.json();
    expect(body.raw).toBeUndefined();
    expect(JSON.stringify(body)).not.toContain(secret);
    expect(log).toHaveBeenCalledWith('{"event":"FAILED_TO_PARSE_AI_RESPONSE"}');
    expect(JSON.stringify(log.mock.calls)).not.toContain("person@example.test");
    expect(f.update).not.toHaveBeenCalled();
  });
  it("valid extraction remains available without logging extracted fields", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const f = extractHandler(JSON.stringify({ doc_type: "hms_card", extracted_fields: { full_name: "Syntetisk person" }, confidence: { full_name: 95 } }));
    const r = await f.handler(new Request("https://app.example.test", { method: "POST", headers: { Authorization: "Bearer synthetic" }, body: JSON.stringify({ document_id: "synthetic", file_path: "synthetic/exact.pdf" }) }));
    expect(r.status).toBe(200);
    expect((await r.json()).extracted_fields).toEqual({ full_name: "Syntetisk person" });
    expect(f.update).toHaveBeenCalledOnce();
    expect(log).not.toHaveBeenCalled();
  });
});