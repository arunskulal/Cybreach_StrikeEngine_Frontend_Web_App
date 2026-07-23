"use client";

// ============================================================================
// OverviewPage — Dashboard Overview. First page after login.
// Shows: metric cards, charts (evidence events / engagement outcomes /
// playbook execution), and a live activity feed.
// ============================================================================

import {
  Crosshair,
  Activity,
  CreditCard,
  Undo2,
  ScrollText,
} from "lucide-react";
import { MetricCard } from "./MetricCard";
import { EvidenceEventsChart } from "./EvidenceEventsChart";
import { EngagementOutcomesChart } from "./EngagementOutcomesChart";
import { PlaybookExecutionChart } from "./PlaybookExecutionChart";
import { ActivityFeed } from "./ActivityFeed";
import { mockDashboardMetrics } from "@/lib/mock-data";

export function OverviewPage() {
  const m = mockDashboardMetrics;

  return (
    <div className="space-y-6">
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
    </div>
  );
}
