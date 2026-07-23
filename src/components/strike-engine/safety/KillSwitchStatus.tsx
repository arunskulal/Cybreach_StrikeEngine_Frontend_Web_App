"use client";

// ============================================================================
// KillSwitchStatus — Top section of the Safety page.
// Shows: daemon running/stopped, last heartbeat + seconds ago, Redis health,
// active watchers count, red "Trigger Manual Abort" button (with confirmation).
// Turns red and shows a critical alert if heartbeat > 30s.
// ============================================================================

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Activity, Database, Eye, Heart, AlertTriangle, Power } from "lucide-react";
import { mockKillSwitchStatus } from "@/lib/mock-data";
import { cn, formatRelativeTime } from "@/lib/se-theme";
import { useAppStore } from "@/lib/store";

const HEARTBEAT_THRESHOLD_SECONDS = 30;

export function KillSwitchStatus() {
  const status = mockKillSwitchStatus;
  const pushToast = useAppStore((s) => s.pushToast);
  const [aborting, setAborting] = useState(false);

  // Critical alert when heartbeat older than 30s.
  const isCritical = status.secondsSinceHeartbeat > HEARTBEAT_THRESHOLD_SECONDS || !status.daemonRunning;

  const handleAbort = () => {
    setAborting(true);
    setTimeout(() => {
      setAborting(false);
      pushToast({
        title: "Manual abort triggered",
        description: "Kill switch has fired. All active engagements are being halted.",
        variant: "destructive",
      });
    }, 600);
  };

  return (
    <Card className={cn("border-l-4", isCritical ? "border-l-[var(--se-red)]" : "border-l-[var(--se-green)]")}>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <CardTitle className="text-base flex items-center gap-2">
            <Power className="w-4 h-4" aria-hidden="true" />
            Kill Switch Status
          </CardTitle>
          {isCritical && (
            <div
              role="alert"
              className="mt-2 flex items-center gap-2 text-xs font-medium text-[var(--se-red)] bg-[var(--se-red)]/10 border border-[var(--se-red)]/30 rounded px-2 py-1"
            >
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              Critical — heartbeat not pulsed for more than 30 seconds.
            </div>
          )}
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="bg-[var(--se-red)] hover:bg-[var(--se-red)]/90">
              <Power className="w-4 h-4 mr-1" aria-hidden="true" />
              Trigger Manual Abort
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Trigger manual abort?</AlertDialogTitle>
              <AlertDialogDescription>
                This will immediately halt every active engagement across the platform and begin automatic rollback (if enabled in Settings). This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleAbort}
                disabled={aborting}
                className="bg-[var(--se-red)] hover:bg-[var(--se-red)]/90 text-white"
              >
                {aborting ? "Aborting…" : "Confirm abort"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Stat
            label="Daemon"
            value={status.daemonRunning ? "Running" : "Stopped"}
            color={status.daemonRunning ? "green" : "red"}
            Icon={Activity}
          />
          <Stat
            label="Heartbeat"
            value={`${status.secondsSinceHeartbeat}s ago`}
            color={status.secondsSinceHeartbeat > HEARTBEAT_THRESHOLD_SECONDS ? "red" : "green"}
            sub={`Last beat ${formatRelativeTime(status.lastHeartbeat)}`}
            Icon={Heart}
          />
          <Stat
            label="Redis"
            value={status.redisHealthy ? "OK" : "Error"}
            color={status.redisHealthy ? "green" : "red"}
            Icon={Database}
          />
          <Stat
            label="Active watchers"
            value={`${status.activeWatchers}`}
            color="blue"
            Icon={Eye}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({
  label,
  value,
  color,
  sub,
  Icon,
}: {
  label: string;
  value: string;
  color: "green" | "red" | "blue" | "orange";
  sub?: string;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  const colorVar = {
    green: "var(--se-green)",
    red: "var(--se-red)",
    blue: "var(--se-blue)",
    orange: "var(--se-orange)",
  }[color];
  return (
    <div className="rounded-lg border border-border p-3">
      <div className="flex items-center gap-2">
        <Icon className="w-3.5 h-3.5" style={{ color: colorVar }} aria-hidden="true" />
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      </div>
      <p className="text-base font-semibold mt-1" style={{ color: colorVar }}>{value}</p>
      {sub && <p className="text-[11px] text-muted-foreground mt-0.5">{sub}</p>}
    </div>
  );
}
