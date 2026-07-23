"use client";

// ============================================================================
// PipelineStatus — Small status indicator showing whether the evidence
// pipeline is currently healthy.
// ============================================================================

import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { mockEvidencePipelineStatus } from "@/lib/mock-data";

export function PipelineStatus() {
  const status = mockEvidencePipelineStatus;
  const Icon = status.healthy ? CheckCircle2 : AlertTriangle;
  const color = status.healthy ? "var(--se-green)" : "var(--se-red)";

  return (
    <Card className="border-l-4" style={{ borderLeftColor: color }}>
      <CardContent className="p-4 flex items-center gap-3">
        <Icon className="w-5 h-5 shrink-0" style={{ color }} aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-sm font-medium">
            Evidence pipeline:{" "}
            <span style={{ color }}>{status.healthy ? "Healthy" : "Degraded"}</span>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">{status.message}</p>
        </div>
      </CardContent>
    </Card>
  );
}
