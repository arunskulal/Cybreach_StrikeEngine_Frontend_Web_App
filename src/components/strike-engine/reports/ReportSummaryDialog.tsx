"use client";

// ============================================================================
// ReportSummaryDialog — Opens a brief text summary of key findings.
// ============================================================================

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Report } from "@/lib/types";

interface ReportSummaryDialogProps {
  report: Report | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReportSummaryDialog({ report, open, onOpenChange }: ReportSummaryDialogProps) {
  if (!report) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{report.name}</DialogTitle>
          <DialogDescription>
            {report.reportType} · {report.engagementId}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-72 se-scroll">
          <div className="text-sm text-muted-foreground leading-relaxed pr-2">
            {report.summary}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
