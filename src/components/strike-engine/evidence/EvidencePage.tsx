"use client";

// ============================================================================
// EvidencePage — Audit trail of every Strike Engine action.
// Top bar: pipeline status + live sparkline. Filters, event log table,
// export options.
// ============================================================================

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PipelineStatus } from "./PipelineStatus";
import { LiveSparkline } from "./LiveSparkline";
import { EvidenceFilters, type EvidenceFilterState } from "./EvidenceFilters";
import { EventLogTable } from "./EventLogTable";
import { ExportMenu } from "./ExportMenu";
import { EmptyState } from "../common/EmptyState";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/lib/store";
import { mockEvidenceEvents, mockEngagements } from "@/lib/mock-data";

export function EvidencePage() {
  const setSection = useAppStore((s) => s.setSection);
  const [filters, setFilters] = useState<EvidenceFilterState>({
    engagementId: "all",
    dateFrom: "",
    dateTo: "",
    techniqueId: "",
    outcome: "all",
    eventType: "all",
  });
  // Sparkline engagement selector — "all" aggregates across engagements.
  const [sparkEngagement, setSparkEngagement] = useState<string>("all");

  const filtered = useMemo(() => {
    return mockEvidenceEvents.filter((e) => {
      if (filters.engagementId !== "all" && e.engagementId !== filters.engagementId) return false;
      if (filters.outcome !== "all" && e.outcome !== filters.outcome) return false;
      if (filters.eventType !== "all" && e.eventType !== filters.eventType) return false;
      if (filters.techniqueId.trim()) {
        const q = filters.techniqueId.trim().toLowerCase();
        if (!e.techniqueId.toLowerCase().includes(q)) return false;
      }
      if (filters.dateFrom) {
        const from = new Date(filters.dateFrom).getTime();
        if (new Date(e.timestamp).getTime() < from) return false;
      }
      if (filters.dateTo) {
        // Include the entire "to" day.
        const to = new Date(filters.dateTo).getTime() + 24 * 60 * 60 * 1000 - 1;
        if (new Date(e.timestamp).getTime() > to) return false;
      }
      return true;
    });
  }, [filters]);

  const sparkLabel =
    sparkEngagement === "all"
      ? "All active engagements"
      : mockEngagements.find((e) => e.id === sparkEngagement)?.name ?? "Selected engagement";

  return (
    <div className="space-y-4">
      {/* Top bar: pipeline + sparkline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <PipelineStatus />
        <div className="lg:col-span-2">
          <LiveSparkline engagementLabel={sparkLabel} />
        </div>
      </div>

      {/* Sparkline engagement selector */}
      <div className="flex items-end gap-3">
        <div className="space-y-1.5 w-full sm:w-72">
          <Label htmlFor="spark-eng" className="text-xs">Sparkline engagement</Label>
          <Select value={sparkEngagement} onValueChange={setSparkEngagement}>
            <SelectTrigger id="spark-eng">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All active engagements</SelectItem>
              {mockEngagements.filter((e) => e.status === "Running").map((e) => (
                <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Filters */}
      <EvidenceFilters
        value={filters}
        onChange={setFilters}
        engagementOptions={mockEngagements.map((e) => ({ id: e.id, name: e.name }))}
      />

      {/* Export + count */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground tabular-nums">{filtered.length}</span>{" "}
          event{filtered.length === 1 ? "" : "s"}
        </p>
        <ExportMenu events={filtered} />
      </div>

      {/* Event log — F22 empty state with CTAs when no events */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No evidence events found"
          message="Start an engagement or adjust your filters."
          primaryAction={{ label: "Clear filters", onClick: () => setFilters({ engagementId: "all", dateFrom: "", dateTo: "", techniqueId: "", outcome: "all", eventType: "all" }) }}
          secondaryAction={{ label: "Go to Engagements", onClick: () => setSection("engagements") }}
        />
      ) : (
        <EventLogTable events={filtered} />
      )}
    </div>
  );
}
