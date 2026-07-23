"use client";

// ============================================================================
// ResourceUtilization — System-wide CPU, Memory, Network I/O.
// If any metric exceeds its safety threshold, an alert fires.
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Cpu, MemoryStick, Network, AlertTriangle } from "lucide-react";
import { mockResourceUtilization } from "@/lib/mock-data";
import { cn, seBar } from "@/lib/se-theme";

export function ResourceUtilization() {
  const r = mockResourceUtilization;
  const cpuExceeded = r.cpuPercent > r.thresholds.cpu;
  const memExceeded = r.memoryPercent > r.thresholds.memory;
  const netExceeded = r.networkIOMbps > r.networkThresholdMbps;
  const anyExceeded = cpuExceeded || memExceeded || netExceeded;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Resource Utilization</CardTitle>
        <CardDescription>
          System-wide usage. Execution is throttled automatically when a metric exceeds its threshold.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {anyExceeded && (
          <div
            role="alert"
            className="flex items-center gap-2 text-xs font-medium text-[var(--se-orange)] bg-[var(--se-orange)]/10 border border-[var(--se-orange)]/30 rounded px-3 py-2"
          >
            <AlertTriangle className="w-4 h-4" aria-hidden="true" />
            Threshold exceeded — execution is being throttled.
          </div>
        )}

        <Bar
          label="CPU usage"
          icon={Cpu}
          percent={r.cpuPercent}
          threshold={r.thresholds.cpu}
          exceeded={cpuExceeded}
        />
        <Bar
          label="Memory usage"
          icon={MemoryStick}
          percent={r.memoryPercent}
          threshold={r.thresholds.memory}
          exceeded={memExceeded}
        />

        {/* Network I/O shown as a usage vs threshold bar */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Network className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
              Network I/O
            </span>
            <span className="tabular-nums text-muted-foreground">
              {r.networkIOMbps} / {r.networkThresholdMbps} Mbps
            </span>
          </div>
          <div
            className="h-2.5 w-full rounded-full bg-muted overflow-hidden"
            role="progressbar"
            aria-valuenow={r.networkIOMbps}
            aria-valuemin={0}
            aria-valuemax={r.networkThresholdMbps}
            aria-label={`Network I/O ${r.networkIOMbps} of ${r.networkThresholdMbps} Mbps`}
          >
            <div
              className={cn(
                "h-full rounded-full transition-all",
                netExceeded ? seBar.red : seBar.blue
              )}
              style={{ width: `${Math.min(100, (r.networkIOMbps / r.networkThresholdMbps) * 100)}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Bar({
  label,
  icon: Icon,
  percent,
  threshold,
  exceeded,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  percent: number;
  threshold: number;
  exceeded: boolean;
}) {
  const color = exceeded ? "red" : percent > threshold * 0.8 ? "orange" : "blue";
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Icon className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
          {label}
        </span>
        <span className="tabular-nums text-muted-foreground">
          {percent}% <span className="text-muted-foreground/70">/ {threshold}% threshold</span>
        </span>
      </div>
      <div
        className="h-2.5 w-full rounded-full bg-muted overflow-hidden"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label}: ${percent}% (threshold ${threshold}%)`}
      >
        <div
          className={cn("h-full rounded-full transition-all", seBar[color])}
          style={{ width: `${Math.min(100, percent)}%` }}
        />
      </div>
    </div>
  );
}
