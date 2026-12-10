import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { usePortal } from "@/hooks/usePortal";
import { Users, UserPlus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TeamMember {
  id: string;
  email: string;
  full_name: string | null;
  portal_role: string;
  status: string;
  last_login_at: string | null;
}

export default function PortalTeam() {
  const { user, isCustomerAdmin } = usePortal();
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  const loadMembers = async () => {
    if (!user?.accountId) { setLoading(false); return; }

    const { data } = await supabase
      .from("customer_portal_users")
      .select("id, email, full_name, portal_role, status, last_login_at")
      .eq("account_id", user.accountId)
      .order("created_at");

    setMembers(data || []);
    setLoading(false);
  };

  useEffect(() => { loadMembers(); }, [user]);

  const roleLabel = (r: string) => {
    switch (r) {
      case "customer_admin": return "Administrator";
      case "customer_finance": return "Økonomi";
      default: return "Bruker";
    }
  };

  if (!isCustomerAdmin) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        Kun administratorer kan administrere teamet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Teammedlemmer</h2>
        <Button disabled size="sm" title="Nye portalinvitasjoner er midlertidig sperret av sikkerhetshensyn">
          <UserPlus className="mr-1.5 h-4 w-4" />
          Inviter bruker
        </Button>
      </div>

      <p role="status" className="text-sm text-muted-foreground">
        Nye portalinvitasjoner er midlertidig sperret av sikkerhetshensyn. Eksisterende portaltilgang er ikke endret.
      </p>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[1, 2].map(i => <div key={i} className="h-16 rounded-xl bg-muted" />)}
        </div>
      ) : members.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12">
            <Users className="h-10 w-10 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">Ingen teammedlemmer ennå.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {members.map((m) => (
            <Card key={m.id}>
              <CardContent className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
                    {(m.full_name || m.email)[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {m.full_name || m.email}
                    </p>
                    <p className="text-xs text-muted-foreground">{m.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-[10px]">
                    {roleLabel(m.portal_role)}
                  </Badge>
                  <Badge
                    variant={m.status === "active" ? "default" : "outline"}
                    className="text-[10px]"
                  >
                    {m.status === "active" ? "Aktiv" : m.status === "pending" ? "Venter" : "Deaktivert"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}


    </div>
  );
}
