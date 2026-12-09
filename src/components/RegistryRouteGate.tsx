import { Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useModuleAccess } from "@/hooks/useModuleAccess";
import { moduleForRoute } from "@/lib/module-registry";

/** Direct-URL gate using the same registry decision as the menus. */
export function RegistryRouteGate({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { can, loading } = useModuleAccess();
  const mod = moduleForRoute(pathname);
  if (!mod) return <>{children}</>;
  if (loading) return <div className="flex justify-center p-10"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;
  if (!can(mod.key)) return <Navigate to="/" replace />;
  return <>{children}</>;
}
