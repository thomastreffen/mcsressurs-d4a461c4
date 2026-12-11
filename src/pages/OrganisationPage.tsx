import { useSearchParams } from "react-router-dom";
import { OrganizationResourceReview } from "@/components/access-control/OrganizationResourceReview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building, FolderTree, Paintbrush, Bell } from "lucide-react";
import { CompaniesTab } from "@/components/access-control/CompaniesTab";
import { DepartmentsTab } from "@/components/access-control/DepartmentsTab";
import { CompanyProfileTab } from "@/components/access-control/CompanyProfileTab";
import { ReminderSettingsTab } from "@/components/access-control/ReminderSettingsTab";

export default function OrganisationPage() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "companies";
  const setTab = (value: string) => { const next = new URLSearchParams(params); next.set("tab", value); setParams(next); };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold">Organisasjon</h1>
        <p className="text-sm text-muted-foreground">
          Administrer selskaper, avdelinger og merkevare
        </p>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="h-auto flex flex-wrap justify-start">
          <TabsTrigger value="companies" className="gap-1.5">
            <Building className="h-3.5 w-3.5" />
            Selskaper
          </TabsTrigger>
          <TabsTrigger value="departments" className="gap-1.5">
            <FolderTree className="h-3.5 w-3.5" />
            Avdelinger
          </TabsTrigger>
          <TabsTrigger value="resources">Ressurser og avdeling</TabsTrigger>
          <TabsTrigger value="profile" className="gap-1.5">
            <Paintbrush className="h-3.5 w-3.5" />
            Profil & merkevare
          </TabsTrigger>
          <TabsTrigger value="reminders" className="gap-1.5">
            <Bell className="h-3.5 w-3.5" />
            Påminnelser
          </TabsTrigger>
        </TabsList>

        <TabsContent value="companies">
          <CompaniesTab />
        </TabsContent>
        <TabsContent value="departments">
          <DepartmentsTab />
        </TabsContent>
        <TabsContent value="resources">
          <OrganizationResourceReview />
        </TabsContent>
        <TabsContent value="profile">
          <CompanyProfileTab />
        </TabsContent>
        <TabsContent value="reminders">
          <ReminderSettingsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
