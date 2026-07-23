"use client";

// ============================================================================
// DashboardLayout — Authenticated shell: Sidebar + Topbar + active section.
// Also renders the global Engagement Wizard (mounted once, opened from
// anywhere via the app store) and inline toasts.
// ============================================================================

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { OverviewPage } from "./overview/OverviewPage";
import { EngagementsPage } from "./engagements/EngagementsPage";
import { PlaybooksPage } from "./playbooks/PlaybooksPage";
import { EvidencePage } from "./evidence/EvidencePage";
import { SafetyPage } from "./safety/SafetyPage";
import { ReportsPage } from "./reports/ReportsPage";
import { UsersPage } from "./users/UsersPage";
import { SettingsPage } from "./settings/SettingsPage";
import { EngagementWizard } from "./engagements/EngagementWizard";
import { ToastViewport } from "./ToastViewport";
import { useAppStore } from "@/lib/store";
import type { NavSection } from "@/lib/types";

const SECTION_COMPONENTS: Record<NavSection, React.ComponentType> = {
  dashboard: OverviewPage,
  engagements: EngagementsPage,
  playbooks: PlaybooksPage,
  evidence: EvidencePage,
  safety: SafetyPage,
  reports: ReportsPage,
  users: UsersPage,
  settings: SettingsPage,
};

export function DashboardLayout() {
  const activeSection = useAppStore((s) => s.activeSection);
  const wizardVersion = useAppStore((s) => s.wizardVersion);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const SectionComponent = SECTION_COMPONENTS[activeSection];

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar onOpenMobile={() => setMobileNavOpen(true)} />
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden" id="main-content">
          <SectionComponent />
        </main>
      </div>

      {/* Global overlays. The wizard is keyed by version so it remounts with
          fresh state every time it opens. */}
      <EngagementWizard key={wizardVersion} />
      <ToastViewport />
    </div>
  );
}
