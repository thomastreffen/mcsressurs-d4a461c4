import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { APP_MODULES, resolveModuleAccess, moduleForRoute, getModule } from "@/lib/module-registry";
import { PERMISSION_LABELS, MODULE_PERMISSION_KEYS } from "@/lib/permission-labels";

const base = { isSuperAdmin: false, isLegacyAdmin: false, individual: null, roleGrants: false, companyAllows: () => true } as const;

describe("module registry consistency", () => {
  it("every active permission-gated module is grantable in administration", () => {
    for (const m of APP_MODULES.filter(m => m.status === "active" && m.permission)) {
      expect(PERMISSION_LABELS[m.permission!], m.key).toBeTruthy();
      expect(MODULE_PERMISSION_KEYS, m.key).toContain(m.permission);
    }
  });
  it("retired modules are not grantable", () => {
    for (const m of APP_MODULES.filter(m => m.status === "retired")) expect(MODULE_PERMISSION_KEYS).not.toContain(m.permission);
  });
  it("every menu moduleKey is registered", () => {
    for (const f of ["src/components/AppSidebar.tsx", "src/components/MobileTabBar.tsx"]) {
      const src = readFileSync(f, "utf8");
      const keys = [...src.matchAll(/moduleKey: "([a-z_]+)"/g), ...src.matchAll(/canAccessModule\("([a-z_]+)"/g)].map(x => x[1]).filter(k => !k.startsWith("admin_"));
      for (const k of keys) expect(getModule(k), `${f}: ${k}`).not.toBeNull();
    }
  });
  it("backend seed matches the frontend registry", () => {
    const sql = readFileSync("drizzle/migrations/0142_central_module_registry_and_access_audit.sql", "utf8");
    for (const m of APP_MODULES) expect(sql, m.key).toContain(`('${m.key}','${m.label}',${m.permission ? `'${m.permission}'` : "NULL"},${m.companyModule ? `'${m.companyModule}'` : "NULL"},${!!m.selfService},'${m.status}')`);
  });
});

describe("resolveModuleAccess priority", () => {
  it("unregistered and retired modules are closed even for superadmin", () => {
    expect(resolveModuleAccess("new_module", { ...base, isSuperAdmin: true }).source).toBe("unregistered");
    expect(resolveModuleAccess("purchasing", { ...base, isSuperAdmin: true }).allowed).toBe(false);
  });
  it("individual deny beats role; allow grants without role", () => {
    expect(resolveModuleAccess("orders", { ...base, roleGrants: true, individual: "deny" })).toEqual({ allowed: false, source: "individual_deny" });
    expect(resolveModuleAccess("orders", { ...base, individual: "allow" })).toEqual({ allowed: true, source: "individual_allow" });
    expect(resolveModuleAccess("orders", base)).toEqual({ allowed: false, source: "not_granted" });
  });
  it("company scope closes company modules regardless of role", () => {
    const ctx = { ...base, roleGrants: true, companyAllows: () => false };
    expect(resolveModuleAccess("invoice_basis", ctx).source).toBe("company_blocked");
    expect(resolveModuleAccess("planning", ctx).allowed).toBe(false);
    expect(resolveModuleAccess("orders", ctx).allowed).toBe(true);
  });
  it("Rune in MCS Service: role/individual grants orders, planning, absence, invoice", () => {
    for (const k of ["orders", "planning", "absence", "invoice_basis", "fag", "hms"]) expect(resolveModuleAccess(k, { ...base, roleGrants: true }).allowed, k).toBe(true);
  });
  it("Rune switching to a company without grants loses company modules", () => {
    for (const k of ["planning", "invoice_basis", "hms", "resource_plan"]) expect(resolveModuleAccess(k, { ...base, roleGrants: true, companyAllows: () => false }).allowed, k).toBe(false);
  });
  it("technician without grants keeps only self-service", () => {
    expect(resolveModuleAccess("self_service", base).allowed).toBe(true);
    for (const k of ["orders", "fag", "invoice_basis", "sales"]) expect(resolveModuleAccess(k, base).allowed, k).toBe(false);
  });
  it("global switch off closes for everyone except superadmin", () => {
    expect(resolveModuleAccess("sales", { ...base, roleGrants: true, globallyEnabled: false }).allowed).toBe(false);
    expect(resolveModuleAccess("sales", { ...base, isSuperAdmin: true, globallyEnabled: false }).allowed).toBe(true);
  });
  it("legacy admin remains a visible, separate source", () => {
    expect(resolveModuleAccess("fag", { ...base, isLegacyAdmin: true }).source).toBe("legacy_admin");
  });
});

describe("direct URL routing", () => {
  it("gates module list pages but not participant/self-service pages", () => {
    expect(moduleForRoute("/fag")?.key).toBe("fag");
    expect(moduleForRoute("/invoice-basis")?.key).toBe("invoice_basis");
    expect(moduleForRoute("/orders/ansvar")?.key).toBe("orders");
    expect(moduleForRoute("/planlegging/123")?.key).toBe("planning");
    expect(moduleForRoute("/orders/abc")).toBeNull();
    expect(moduleForRoute("/hms/handbok")).toBeNull();
    expect(moduleForRoute("/fagx")).toBeNull();
  });
});
