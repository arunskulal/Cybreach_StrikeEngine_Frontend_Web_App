"use client";

// ============================================================================
// ReportsPage — Lists all reports generated from completed engagements.
// Report cards + filters + summary dialog.
// ============================================================================

import { useMemo, useState } from "react";
import { ReportCard } from "./ReportCard";
import { ReportFilters, type ReportFilterState } from "./ReportFilters";
import { ReportSummaryDialog } from "./ReportSummaryDialog";
import { mockReports } from "@/lib/mock-data";
import type { Report } from "@/lib/types";

export function ReportsPage() {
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
        <div className="text-center py-12 text-sm text-muted-foreground border border-dashed border-border rounded-lg">
          No reports match the current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((r) => (
            <ReportCard key={r.id} report={r} onOpenSummary={setSummaryReport} />
          ))}
        </div>
      )}

      <ReportSummaryDialog
        report={summaryReport}
        open={!!summaryReport}
        onOpenChange={(o) => !o && setSummaryReport(null)}
      />
    </div>
  );
}
