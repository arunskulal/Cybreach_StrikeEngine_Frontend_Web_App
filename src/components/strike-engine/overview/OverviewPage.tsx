"use client";

// ============================================================================
// OverviewPage — Dashboard Overview. First page after login.
// Shows: metric cards, charts (evidence events / engagement outcomes /
// playbook execution), live activity feed.
//
// SURGICAL ADDITIONS (F1–F24):
//   - F5: Quick Actions row (below metric cards, above charts)
//   - F11: Export Dashboard button (top-right, next to New Engagement)
//   - F12: MITRE ATT&CK Coverage Map (below charts)
//   - F13: Risk & Resilience Score Panel (right side)
//   - F6: System Health Panel (bottom-right)
//   - dashboard-content id on the wrapper for F11 export targeting
// ============================================================================

import {
  Crosshair,
  Activity,
  CreditCard,
  Undo2,
  ScrollText,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricCard } from "./MetricCard";
import { EvidenceEventsChart } from "./EvidenceEventsChart";
import { EngagementOutcomesChart } from "./EngagementOutcomesChart";
import { PlaybookExecutionChart } from "./PlaybookExecutionChart";
import { ActivityFeed } from "./ActivityFeed";
import { QuickActions } from "./QuickActions";
import { ExportDashboard } from "./ExportDashboard";
import { MitreCoverageMap } from "../MitreCoverageMap";
import { RiskScorePanel } from "../RiskScorePanel";
import { SystemHealthPanel } from "../SystemHealthPanel";
import { mockDashboardMetrics } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";

export function OverviewPage() {
  const m = mockDashboardMetrics;
  const openWizard = useAppStore((s) => s.openWizard);
  const session = useAppStore((s) => s.session);
  const userRole = session?.user.role ?? "Viewer";

  return (
    <div className="space-y-6" id="dashboard-content">
      {/* Header row with New Engagement + Export (F11) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Complete picture of everything happening right now — active simulations, recent events, credit balance, and system health.
        </p>
        <div className="flex items-center gap-2">
          {userRole !== "Viewer" && (
            <Button onClick={() => openWizard(null)} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
              <Plus className="w-4 h-4 mr-1" aria-hidden="true" />
              New Engagement
            </Button>
          )}
          <ExportDashboard />
        </div>
      </div>

      {/* Metric cards */}
      <section aria-label="Key metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <MetricCard
          label="Total Engagements"
          value={m.totalEngagements}
          icon={Crosshair}
          accent="blue"
        />
        <MetricCard
          label="Active Now"
          value={m.activeEngagements}
          icon={Activity}
          accent="green"
          hint="Currently running"
        />
        <MetricCard
          label="Today's Evidence"
          value={m.todaysEvidenceEvents}
          icon={ScrollText}
          accent="purple"
          hint="Events captured today"
        />
        <MetricCard
          label="Credit Remaining"
          value={m.creditRemaining.toLocaleString()}
          icon={CreditCard}
          accent="orange"
        />
        <MetricCard
          label="Verified Rollbacks"
          value={m.verifiedRollbacks}
          icon={Undo2}
          accent="blue"
        />
      </section>

      {/* F5: Quick Actions row — below metric cards, above charts */}
      <QuickActions userRole={userRole} />

      {/* Charts row */}
      <section aria-label="Charts" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <EvidenceEventsChart />
        <EngagementOutcomesChart />
      </section>

      {/* Lower row: playbook execution + activity feed */}
      <section aria-label="Playbook execution and live activity" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <PlaybookExecutionChart />
        <ActivityFeed />
      </section>

      {/* F12: MITRE ATT&CK Coverage Map */}
      <MitreCoverageMap />

      {/* F13 + F6: Risk Score + System Health (right side, below MITRE map) */}
      <section aria-label="Risk score and system health" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RiskScorePanel />
        <SystemHealthPanel />
      </section>
    </div>
  );
}
