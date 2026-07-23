"use client";

// ============================================================================
// ReportsPage — Lists all reports generated from completed engagements.
// Report cards + filters + summary dialog.
//
// SURGICAL ADDITIONS (F1–F24):
//   - F13: Risk & Resilience Score panel shown on the Reports page
//   - F22: Proper empty state when no reports match filters
// ============================================================================

import { useMemo, useState } from "react";
import { FileText } from "lucide-react";
import { ReportCard } from "./ReportCard";
import { ReportFilters, type ReportFilterState } from "./ReportFilters";
import { ReportSummaryDialog } from "./ReportSummaryDialog";
import { RiskScorePanel } from "../RiskScorePanel";
import { EmptyState } from "../common/EmptyState";
import { useAppStore } from "@/lib/store";
import { mockReports } from "@/lib/mock-data";
import type { Report } from "@/lib/types";

export function ReportsPage() {
  const setSection = useAppStore((s) => s.setSection);
  const [filters, setFilters] = useState<ReportFilterState>({
    dateFrom: "",
    dateTo: "",
    engagementSearch: "",
    reportType: "all",
  });
  const [summaryReport, setSummaryReport] = useState<Report | null>(null);

  const filtered = useMemo(() => {
    return mockReports.filter((r) => {
      if (filters.reportType !== "all" && r.reportType !== filters.reportType) return false;
      if (filters.engagementSearch.trim()) {
        const q = filters.engagementSearch.trim().toLowerCase();
        if (
          !r.name.toLowerCase().includes(q) &&
          !r.engagementId.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (filters.dateFrom) {
        const from = new Date(filters.dateFrom).getTime();
        if (new Date(r.dateGenerated).getTime() < from) return false;
      }
      if (filters.dateTo) {
        const to = new Date(filters.dateTo).getTime() + 24 * 60 * 60 * 1000 - 1;
        if (new Date(r.dateGenerated).getTime() > to) return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Download reports generated from completed engagements. Each card provides a brief summary and a downloadable file.
      </p>

      <ReportFilters value={filters} onChange={setFilters} />

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No reports generated yet"
          message="Complete an engagement to generate your first report."
          primaryAction={{ label: "Go to Engagements", onClick: () => setSection("engagements") }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((r) => (
            <ReportCard key={r.id} report={r} onOpenSummary={setSummaryReport} />
          ))}
        </div>
      )}

      {/* F13: Risk & Resilience Score panel on the Reports page */}
      <div className="max-w-md">
        <RiskScorePanel />
      </div>

      <ReportSummaryDialog
        report={summaryReport}
        open={!!summaryReport}
        onOpenChange={(o) => !o && setSummaryReport(null)}
      />
    </div>
  );
}
