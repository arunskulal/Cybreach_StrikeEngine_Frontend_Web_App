"use client";

// ============================================================================
// EngagementsPage — Hosts the New Engagement button (top-right), the
// Engagement History Table, filters/search, and the detail view.
// ============================================================================

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EngagementFilters, type EngagementFilterState } from "./EngagementFilters";
import { EngagementHistoryTable } from "./EngagementHistoryTable";
import { EngagementDetail } from "./EngagementDetail";
import { useAppStore } from "@/lib/store";
import { mockEngagements, mockEngagementDetail, mockPlaybooks } from "@/lib/mock-data";
import type { Engagement, EngagementDetail as EngagementDetailType } from "@/lib/types";

export function EngagementsPage() {
  const openWizard = useAppStore((s) => s.openWizard);

  const [filters, setFilters] = useState<EngagementFilterState>({
    search: "",
    status: "all",
    playbookId: "all",
  });
  const [selected, setSelected] = useState<Engagement | null>(null);

  const filtered = useMemo(() => {
    return mockEngagements.filter((e) => {
      const q = filters.search.trim().toLowerCase();
      const matchesSearch =
        !q || e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q);
      const matchesStatus = filters.status === "all" || e.status === filters.status;
      const matchesPlaybook =
        filters.playbookId === "all" || e.playbookId === filters.playbookId;
      return matchesSearch && matchesStatus && matchesPlaybook;
    });
  }, [filters]);

  // AMBIGUOUS: The spec describes an Engagement Detail view but does not
  // specify whether it opens as a side panel, modal, or dedicated route.
  // Using a right-side Sheet as a minimal fallback.
  const detail: EngagementDetailType | null = useMemo(() => {
    if (!selected) return null;
    // For the demo we always return the same stage breakdown; in a real app
    // this would be fetched per engagement ID.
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
        <Button
          onClick={() => openWizard(null)}
          className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
        >
          <Plus className="w-4 h-4 mr-1" aria-hidden="true" />
          New Engagement
        </Button>
      </div>

      {/* Filters */}
      <EngagementFilters
        value={filters}
        onChange={setFilters}
        playbookOptions={mockPlaybooks.map((p) => ({ id: p.id, name: p.name }))}
      />

      {/* History table */}
      <EngagementHistoryTable
        engagements={filtered}
        onSelect={setSelected}
        selectedId={selected?.id}
      />

      {/* Detail panel */}
      <EngagementDetail
        detail={detail}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      />
    </div>
  );
}
