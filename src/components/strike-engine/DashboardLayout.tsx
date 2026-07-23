"use client";

// ============================================================================
// DashboardLayout — Authenticated shell: Sidebar + Topbar + active section.
// Also renders the global Engagement Wizard (mounted once, opened from
// anywhere via the app store) and inline toasts.
//
// SURGICAL ADDITIONS (F1–F24):
//   - ErrorBoundary wraps the whole shell (F24)
//   - OfflineBanner detects connection loss (F24)
//   - KeyboardHandler for Ctrl+K, ?, G+key, Esc (F4/F23)
//   - GlobalSearch overlay (F4)
//   - ShortcutsPanel (F23)
//   - HelpCenter slide-out (F9)
//   - SessionTimeoutWarning banner (F8)
//   - OnboardingTour (F16)
//   - ComparisonView dialog (F17)
//   - TemplatesLibrary dialog (F21)
//   - New sections wired: profile, integrations, wallet, audit-log, playbook-builder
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
import { ProfilePage } from "./profile/ProfilePage";
import { IntegrationsPage } from "./integrations/IntegrationsPage";
import { WalletPage } from "./wallet/WalletPage";
import { AuditLogPage } from "./audit-log/AuditLogPage";
import { PlaybookBuilderPage } from "./playbook-builder/PlaybookBuilderPage";
import { EngagementWizard } from "./engagements/EngagementWizard";
import { ToastViewport } from "./ToastViewport";
import { ErrorBoundary } from "./ErrorBoundary";
import { OfflineBanner } from "./OfflineBanner";
import { KeyboardHandler } from "./KeyboardHandler";
import { GlobalSearch } from "./GlobalSearch";
import { ShortcutsPanel } from "./ShortcutsPanel";
import { HelpCenter } from "./HelpCenter";
import { SessionTimeoutWarning } from "./SessionTimeoutWarning";
import { OnboardingTour } from "./onboarding/OnboardingTour";
import { ComparisonView } from "./ComparisonView";
import { TemplatesLibrary } from "./engagements/TemplatesLibrary";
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
  profile: ProfilePage,
  integrations: IntegrationsPage,
  wallet: WalletPage,
  "audit-log": AuditLogPage,
  "playbook-builder": PlaybookBuilderPage,
};

export function DashboardLayout() {
  const activeSection = useAppStore((s) => s.activeSection);
  const wizardVersion = useAppStore((s) => s.wizardVersion);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const SectionComponent = SECTION_COMPONENTS[activeSection];

  return (
    <ErrorBoundary>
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
        <GlobalSearch />
        <ShortcutsPanel />
        <HelpCenter />
        <SessionTimeoutWarning />
        <OnboardingTour />
        <ComparisonView />
        <TemplatesLibrary />
        <KeyboardHandler />
        <OfflineBanner />
      </div>
    </ErrorBoundary>
  );
}
