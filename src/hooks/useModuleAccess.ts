import { useCallback } from "react";
import { usePermissions } from "@/hooks/usePermissions";
import { useModuleVisibility } from "@/hooks/useModuleVisibility";
import { useCompanyModuleAccess } from "@/hooks/useCompanyModuleAccess";
import { useEffectiveAppRole } from "@/hooks/usePreviewMode";
import { getModule, resolveModuleAccess } from "@/lib/module-registry";

/** One effective module check for desktop menu, mobile menu and route gate. */
export function useModuleAccess() {
  const { hasPermission, loading: pl } = usePermissions();
  const { modules, userOverrides, loading: ml } = useModuleVisibility();
  const company = useCompanyModuleAccess();
  const { isAdmin, isSuperAdmin } = useEffectiveAppRole();
  const access = useCallback((key: string) => {
    const mod = getModule(key);
    const setting = (modules ?? []).find((m: any) => m.module_key === key);
    return resolveModuleAccess(key, {
      isSuperAdmin, isLegacyAdmin: isAdmin && !isSuperAdmin,
      individual: null,
      roleGrants: !!mod?.permission && hasPermission(mod.permission),
      companyAllows: m => company.can(m),
      globallyEnabled: setting ? setting.is_enabled : undefined,
      userHidden: (userOverrides ?? []).some((o: any) => o.module_key === key && o.is_hidden),
    });
  }, [modules, userOverrides, company, isAdmin, isSuperAdmin, hasPermission]);
  return { access, can: (key: string) => access(key).allowed, loading: pl || ml || company.loading };
}
