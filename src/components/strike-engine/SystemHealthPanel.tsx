"use client";

// ============================================================================
// SystemHealthPanel — F6: Four service health indicators.
// Green=healthy, amber=degraded, red=down. Polls every 15 seconds.
// Red border + banner if any service is down; amber banner if any degraded.
// ============================================================================

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, Database, Radio, Wifi } from "lucide-react";
import { mockSystemHealth } from "@/lib/mock-data";
import type { ServiceHealthEntry } from "@/lib/types";
import { cn } from "@/lib/se-theme";

const ICON_MAP: Record<ServiceHealthEntry["service"], React.ComponentType<{ className?: string }>> = {
  "API Server": Server,
  "Redis": Radio,
  "Database": Database,
  "WebSocket": Wifi,
};

const STATUS_COLOR: Record<ServiceHealthEntry["status"], string> = {
  healthy: "var(--se-green)",
  degraded: "var(--se-orange)",
  down: "var(--se-red)",
};

const STATUS_LABEL: Record<ServiceHealthEntry["status"], string> = {
  healthy: "Healthy",
  degraded: "Degraded",
  down: "Down",
};

interface SystemHealthPanelProps {
  variant?: "card" | "embedded";
}

export function SystemHealthPanel({ variant = "card" }: SystemHealthPanelProps) {
  const [services, setServices] = useState<ServiceHealthEntry[]>(mockSystemHealth);
  const [lastChecked, setLastChecked] = useState(Date.now());

  // Poll every 15 seconds per spec
  useEffect(() => {
    const interval = setInterval(() => {
      // MOCK: simulate slight response-time variation
      setServices((prev) =>
        prev.map((s) => ({
          ...s,
          responseTimeMs: Math.max(1, s.responseTimeMs + Math.floor(Math.random() * 20 - 10)),
          lastChecked: new Date().toISOString(),
        }))
      );
      setLastChecked(Date.now());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const anyDown = services.some((s) => s.status === "down");
  const anyDegraded = services.some((s) => s.status === "degraded");
  const downService = services.find((s) => s.status === "down");
  const degradedService = services.find((s) => s.status === "degraded");
  const secondsAgo = Math.floor((Date.now() - lastChecked) / 1000);

  const content = (
    <>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">System Health</CardTitle>
        <p className="text-xs text-muted-foreground">Last checked: {secondsAgo === 0 ? "just now" : `${secondsAgo} second${secondsAgo === 1 ? "" : "s"} ago`}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {anyDown && downService && (
          <div role="alert" className="text-xs text-[var(--se-red)] bg-[var(--se-red)]/10 border border-[var(--se-red)]/30 rounded p-2">
            ⛔ System Health Issue — {downService.service} is unreachable. Engagements paused.
          </div>
        )}
        {!anyDown && anyDegraded && degradedService && (
          <div role="alert" className="text-xs text-[var(--se-orange)] bg-[var(--se-orange)]/10 border border-[var(--se-orange)]/30 rounded p-2">
            ⚠️ Performance Warning — {degradedService.service} response time elevated ({degradedService.responseTimeMs}ms). Monitoring.
          </div>
        )}
        <ul className="space-y-2">
          {services.map((s) => {
            const Icon = ICON_MAP[s.service];
            return (
              <li key={s.service} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: STATUS_COLOR[s.status] }}
                    aria-label={STATUS_LABEL[s.status]}
                  />
                  <Icon className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium truncate">{s.service}</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-medium" style={{ color: STATUS_COLOR[s.status] }}>{STATUS_LABEL[s.status]}</span>
                  <p className="text-[11px] text-muted-foreground">{s.responseTimeMs}ms</p>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </>
  );

  if (variant === "embedded") {
    return <div>{content}</div>;
  }

  return (
    <Card className={cn(anyDown && "border-[var(--se-red)]/50")}>
      {content}
    </Card>
  );
}
