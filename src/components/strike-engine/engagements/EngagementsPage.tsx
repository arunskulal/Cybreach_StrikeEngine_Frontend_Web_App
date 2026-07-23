"use client";

// ============================================================================
// EngagementsPage — Hosts the New Engagement button (top-right), the
// Engagement History Table, filters/search, and the detail view.
//
// SURGICAL ADDITIONS (F1–F24):
//   - F20: Scheduled Engagements calendar section + "Scheduled" status support
//   - F21: Templates button to open TemplatesLibrary
//   - F17: Compare button to open ComparisonView
//   - F22: Empty state when no engagements match filters
// ============================================================================

import { useMemo, useState } from "react";
import { Plus, CalendarClock, Layers3, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EngagementFilters, type EngagementFilterState } from "./EngagementFilters";
import { EngagementHistoryTable } from "./EngagementHistoryTable";
import { EngagementDetail } from "./EngagementDetail";
import { ScheduledEngagements } from "./ScheduledEngagements";
import { EmptyState } from "../common/EmptyState";
import { useAppStore } from "@/lib/store";
import { mockEngagements, mockEngagementDetail, mockPlaybooks, mockScheduledEngagements } from "@/lib/mock-data";
import type { Engagement, EngagementDetail as EngagementDetailType } from "@/lib/types";

export function EngagementsPage() {
  const openWizard = useAppStore((s) => s.openWizard);
  const setTemplatesOpen = useAppStore((s) => s.setTemplatesOpen);
  const setComparisonOpen = useAppStore((s) => s.setComparisonOpen);

  const [filters, setFilters] = useState<EngagementFilterState>({
    search: "",
    status: "all",
    playbookId: "all",
  });
  const [selected, setSelected] = useState<Engagement | null>(null);

  // Combine historical + scheduled engagements (F20)
  const allEngagements = useMemo(() => [...mockEngagements, ...mockScheduledEngagements], []);

  const filtered = useMemo(() => {
    return allEngagements.filter((e) => {
      const q = filters.search.trim().toLowerCase();
      const matchesSearch =
        !q || e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q);
      const matchesStatus = filters.status === "all" || e.status === filters.status;
      const matchesPlaybook =
        filters.playbookId === "all" || e.playbookId === filters.playbookId;
      return matchesSearch && matchesStatus && matchesPlaybook;
    });
  }, [filters, allEngagements]);

  const detail: EngagementDetailType | null = useMemo(() => {
    if (!selected) return null;
    return { engagement: selected, stages: mockEngagementDetail.stages };
  }, [selected]);

  return (
    <div className="space-y-4">
      {/* Header row with New Engagement button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">
            Launch new breach simulations and review the full engagement history.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" onClick={() => setTemplatesOpen(true)}>
            <Layers3 className="w-4 h-4 mr-1.5" aria-hidden="true" />
            Templates
          </Button>
          <Button variant="outline" onClick={() => setComparisonOpen(true)}>
            <GitCompare className="w-4 h-4 mr-1.5" aria-hidden="true" />
            Compare
          </Button>
          <Button
            onClick={() => openWizard(null)}
            className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
          >
            <Plus className="w-4 h-4 mr-1" aria-hidden="true" />
            New Engagement
          </Button>
        </div>
      </div>

      {/* F20: Scheduled engagements calendar */}
      <ScheduledEngagements />

      {/* Filters */}
      <EngagementFilters
        value={filters}
        onChange={setFilters}
        playbookOptions={mockPlaybooks.map((p) => ({ id: p.id, name: p.name }))}
      />

      {/* History table or F22 empty state */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="No engagements yet"
          message="Run your first simulation to see results here."
          primaryAction={{ label: "+ New Engagement", onClick: () => openWizard(null) }}
        />
      ) : (
        <EngagementHistoryTable
          engagements={filtered}
          onSelect={setSelected}
          selectedId={selected?.id}
        />
      )}

      {/* Detail panel */}
      <EngagementDetail
        detail={detail}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      />
    </div>
  );
}
