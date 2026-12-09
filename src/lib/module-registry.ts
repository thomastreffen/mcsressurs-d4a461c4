/**
 * Central module registry — the single source for menu (desktop + mobile),
 * route gate, administration catalog and the backend `app_modules` table.
 * A module or menu key that is not registered here is closed (fail closed).
 */
import type { CompanyModule } from "@/lib/company-module-access";

export interface AppModuleDef {
  key: string;
  label: string;
  /** module.* permission granted by roles or individual allow/deny. */
  permission: string | null;
  /** Company-module matrix gate (company scope); null = not company-gated. */
  companyModule: CompanyModule | null;
  /** Route prefixes owned by the module (list/admin pages). */
  routes: string[];
  /**
   * Self-service: menu + route open to every signed-in employee; data is scoped
   * by RLS (own jobs/absence/assignments, participation). Permission ignored.
   */
  selfService?: boolean;
  status: "active" | "retired";
}

export const APP_MODULES: AppModuleDef[] = [
  { key: "overview", label: "Hjem", permission: "module.overview", companyModule: null, routes: ["/overview"], status: "active" },
  { key: "planning", label: "Planlegging", permission: null, companyModule: "planning", routes: ["/planlegging"], selfService: true, status: "active" },
  { key: "projects", label: "Prosjekter", permission: "module.projects", companyModule: null, routes: [], status: "active" },
  { key: "resource_plan", label: "Ressursplan", permission: "module.resource_plan", companyModule: "resource_plan", routes: [], status: "active" },
  { key: "absence", label: "Fravær", permission: "module.absence", companyModule: null, routes: [], status: "active" },
  { key: "invoice_basis", label: "Fakturagrunnlag", permission: "module.invoice_basis", companyModule: "finance", routes: ["/invoice-basis"], status: "active" },
  { key: "orders", label: "Bestillinger", permission: "module.orders", companyModule: null, routes: ["/orders/ansvar"], status: "active" },
  { key: "fag", label: "Fagstøtte", permission: "module.fag", companyModule: null, routes: ["/fag"], status: "active" },
  { key: "hms", label: "HMS & HR", permission: "module.hms", companyModule: "hms", routes: [], status: "active" },
  { key: "sales", label: "Salg", permission: "module.sales", companyModule: "finance", routes: [], status: "active" },
  { key: "customers", label: "Kunder", permission: "module.customers", companyModule: "customers", routes: [], status: "active" },
  { key: "management", label: "Lederoversikt", permission: "module.management", companyModule: "finance", routes: [], status: "active" },
  { key: "inbox", label: "Postkontoret", permission: "module.inbox", companyModule: null, routes: [], status: "active" },
  { key: "self_service", label: "Egne HMS-sider", permission: null, companyModule: null, routes: [], selfService: true, status: "active" },
  { key: "products", label: "Produkter (fjernet)", permission: "module.products", companyModule: null, routes: [], status: "retired" },
  { key: "purchasing", label: "Innkjøp (fjernet)", permission: "module.purchasing", companyModule: null, routes: [], status: "retired" },
];

export function getModule(key: string | undefined | null): AppModuleDef | null {
  return APP_MODULES.find(m => m.key === key && m.status === "active") ?? null;
}

export type AccessSource =
  | "superadmin" | "self_service" | "individual_deny" | "individual_allow"
  | "role" | "legacy_admin" | "company_blocked" | "globally_disabled"
  | "user_hidden" | "not_granted" | "unregistered";

export interface ModuleAccessContext {
  isSuperAdmin: boolean;
  /** Legacy global admin role; kept as an explicit, visible source. */
  isLegacyAdmin: boolean;
  /** Individual override for the module permission in the active company. */
  individual: "allow" | "deny" | null;
  /** Some role grants the module permission. */
  roleGrants: boolean;
  /** Company-module matrix allows the module in the active company. */
  companyAllows: (m: CompanyModule) => boolean;
  /** module_settings global switch; undefined = no row (registered default on). */
  globallyEnabled?: boolean;
  userHidden?: boolean;
}

/**
 * Priority: unregistered → closed; global switch/user hidden; company scope;
 * superadmin; self-service; individual deny; individual allow; role; legacy admin; closed.
 */
export function resolveModuleAccess(key: string, ctx: ModuleAccessContext): { allowed: boolean; source: AccessSource } {
  const mod = getModule(key);
  if (!mod) return { allowed: false, source: "unregistered" };
  if (ctx.isSuperAdmin) return { allowed: true, source: "superadmin" };
  if (ctx.globallyEnabled === false) return { allowed: false, source: "globally_disabled" };
  if (ctx.userHidden) return { allowed: false, source: "user_hidden" };
  if (mod.companyModule && !ctx.companyAllows(mod.companyModule)) return { allowed: false, source: "company_blocked" };
  if (mod.selfService || !mod.permission) return { allowed: true, source: "self_service" };
  if (ctx.individual === "deny") return { allowed: false, source: "individual_deny" };
  if (ctx.individual === "allow") return { allowed: true, source: "individual_allow" };
  if (ctx.roleGrants) return { allowed: true, source: "role" };
  if (ctx.isLegacyAdmin) return { allowed: true, source: "legacy_admin" };
  return { allowed: false, source: "not_granted" };
}

/** Registered module that owns a route prefix (longest prefix wins). */
export function moduleForRoute(path: string): AppModuleDef | null {
  let best: AppModuleDef | null = null, len = -1;
  for (const m of APP_MODULES) {
    if (m.status !== "active") continue;
    for (const r of m.routes) if ((path === r || path.startsWith(r + "/")) && r.length > len) { best = m; len = r.length; }
  }
  return best;
}

export const ACCESS_SOURCE_LABEL: Record<AccessSource, string> = {
  superadmin: "Superadmin",
  self_service: "Egen tilgang (alle ansatte)",
  individual_deny: "Personlig avslag",
  individual_allow: "Personlig tillatelse",
  role: "Rolle",
  legacy_admin: "Gammel admin-rolle",
  company_blocked: "Ikke tilgang i valgt selskap",
  globally_disabled: "Slått av for alle",
  user_hidden: "Skjult for personen",
  not_granted: "Ikke tildelt",
  unregistered: "Ikke registrert modul",
};
