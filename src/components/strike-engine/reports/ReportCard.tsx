"use client";

// ============================================================================
// ReportCard — Card representing a single report generated from a completed
// engagement.
// ============================================================================

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { FileText, Download, FileBarChart, FileCheck, FileCog } from "lucide-react";
import type { Report, ReportType } from "@/lib/types";
import { cn, seBadge, formatDateTime } from "@/lib/se-theme";

const TYPE_ICON: Record<ReportType, React.ComponentType<{ className?: string }>> = {
  "Compliance + Evidence": FileCheck,
  "Executive": FileBarChart,
  "Technical": FileCog,
  "Rollback Audit": FileText,
};

const TYPE_COLOR: Record<ReportType, "blue" | "green" | "orange" | "purple"> = {
  "Compliance + Evidence": "blue",
  "Executive": "green",
  "Technical": "orange",
  "Rollback Audit": "purple",
};

interface ReportCardProps {
  report: Report;
  onOpenSummary: (report: Report) => void;
}

export function ReportCard({ report, onOpenSummary }: ReportCardProps) {
  const Icon = TYPE_ICON[report.reportType];
  const color = TYPE_COLOR[report.reportType];

  const handleDownload = () => {
    // AMBIGUOUS: Spec mentions a "Download button (PDF)" but no real PDF
    // backend exists; using a minimal fallback that downloads a text stub.
    const stub = `Strike Engine Report\n${"=".repeat(40)}\n\nName: ${report.name}\nEngagement: ${report.engagementId}\nType: ${report.reportType}\nGenerated: ${report.dateGenerated}\n\nSummary:\n${report.summary}\n`;
    const blob = new Blob([stub], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", seBadge[color])}>
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold leading-tight">{report.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{formatDateTime(report.dateGenerated)}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Engagement</span>
          <span className="font-mono">{report.engagementId}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Type</span>
          <span className={cn("font-medium px-1.5 py-0.5 rounded border", seBadge[color])}>
            {report.reportType}
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center gap-2 pt-0">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onOpenSummary(report)}
        >
          Summary
        </Button>
        <Button
          size="sm"
          className="flex-1 bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
          onClick={handleDownload}
        >
          <Download className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
          Download
        </Button>
      </CardFooter>
    </Card>
  );
}
