"use client";

// ============================================================================
// ActiveAlerts — List of all current safety alerts.
// Each alert: severity, engagement, issue, triggered time, status.
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, AlertOctagon } from "lucide-react";
import { mockSafetyAlerts } from "@/lib/mock-data";
import type { AlertSeverity, AlertStatus } from "@/lib/types";
import { cn, seBadge, seText, formatRelativeTime } from "@/lib/se-theme";

const SEVERITY_COLOR: Record<AlertSeverity, "orange" | "red"> = {
  Warning: "orange",
  Critical: "red",
};

const STATUS_COLOR: Record<AlertStatus, "blue" | "green"> = {
  Active: "blue",
  Resolved: "green",
};

export function ActiveAlerts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Active Alerts</CardTitle>
        <CardDescription>Current safety alerts across all engagements.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="max-h-96 se-scroll">
          <ul className="space-y-2">
            {mockSafetyAlerts.map((alert) => {
              const sevColor = SEVERITY_COLOR[alert.severity];
              const SevIcon = alert.severity === "Critical" ? AlertOctagon : AlertTriangle;
              return (
                <li
                  key={alert.id}
                  className={cn(
                    "rounded-lg border p-3",
                    alert.status === "Active"
                      ? sevColor === "orange"
                        ? "border-l-4 border-l-[var(--se-orange)]"
                        : "border-l-4 border-l-[var(--se-red)]"
                      : "border-border opacity-75"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 min-w-0">
                      <SevIcon
                        className={cn("w-4 h-4 mt-0.5 shrink-0", seText[sevColor])}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={cn("text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded border", seBadge[sevColor], seText[sevColor])}>
                            {alert.severity}
                          </span>
                          <span className="text-sm font-medium">{alert.engagementName}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{alert.issue}</p>
                        <p className="text-[11px] text-muted-foreground mt-1">
                          Triggered {formatRelativeTime(alert.triggeredAt)}
                        </p>
                      </div>
                    </div>
                    <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded border shrink-0", seBadge[STATUS_COLOR[alert.status]])}>
                      {alert.status}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
