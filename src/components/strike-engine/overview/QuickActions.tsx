"use client";

// ============================================================================
// QuickActions — F5: Horizontal row of 5 quick action buttons on the dashboard.
// + New Engagement (blue), Launch Playbook (green), View Evidence (blue),
// Download Report (grey), Trigger Rollback (amber).
// Admin-only actions hidden for Viewer/Analyst.
// ============================================================================

import { useState } from "react";
import { Plus, Play, Search, Download, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppStore } from "@/lib/store";
import { mockEngagements, mockReports } from "@/lib/mock-data";
import { cn } from "@/lib/se-theme";
import type { UserRole } from "@/lib/types";

interface QuickActionsProps {
  userRole: UserRole;
}

interface ActionButton {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: "blue" | "green" | "orange" | "grey";
  adminOnly?: boolean;
  onClick: () => void;
}

export function QuickActions({ userRole }: QuickActionsProps) {
  const openWizard = useAppStore((s) => s.openWizard);
  const setSection = useAppStore((s) => s.setSection);
  const pushToast = useAppStore((s) => s.pushToast);

  const [rollbackOpen, setRollbackOpen] = useState(false);
  const [rollbackEngagementId, setRollbackEngagementId] = useState("");

  const handleRollback = () => {
    if (!rollbackEngagementId) return;
    const eng = mockEngagements.find((e) => e.id === rollbackEngagementId);
    pushToast({
      title: "Rollback triggered",
      description: `Rollback started for ${eng?.name ?? rollbackEngagementId}. This cannot be stopped.`,
      variant: "destructive",
    });
    setRollbackOpen(false);
    setRollbackEngagementId("");
  };

  const handleDownloadReport = (reportId: string) => {
    const report = mockReports.find((r) => r.id === reportId);
    if (!report) return;
    pushToast({ title: "Downloading report", description: `${report.name}.pdf` });
  };

  const actions: ActionButton[] = [
    { key: "new", label: "New Engagement", icon: Plus, color: "blue", onClick: () => openWizard(null) },
    { key: "playbook", label: "Launch Playbook", icon: Play, color: "green", adminOnly: true, onClick: () => setSection("playbooks") },
    { key: "evidence", label: "View Evidence", icon: Search, color: "blue", onClick: () => setSection("evidence") },
    {
      key: "report",
      label: "Download Report",
      icon: Download,
      color: "grey",
      onClick: () => pushToast({ title: "Select a report", description: "Use the dropdown to choose a report to download." }),
    },
    { key: "rollback", label: "Trigger Rollback", icon: RotateCcw, color: "orange", adminOnly: true, onClick: () => setRollbackOpen(true) },
  ];

  const visibleActions = actions.filter((a) => !a.adminOnly || userRole === "Admin");

  const colorClasses = {
    blue: "border-[var(--se-blue)]/30 text-[var(--se-blue)] hover:bg-[var(--se-blue)]/5 hover:border-[var(--se-blue)]",
    green: "border-[var(--se-green)]/30 text-[var(--se-green)] hover:bg-[var(--se-green)]/5 hover:border-[var(--se-green)]",
    orange: "border-[var(--se-orange)]/30 text-[var(--se-orange)] hover:bg-[var(--se-orange)]/5 hover:border-[var(--se-orange)]",
    grey: "border-border text-muted-foreground hover:bg-muted hover:border-foreground/30",
  };

  return (
    <section aria-label="Quick actions" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {visibleActions.map((a) => {
        const Icon = a.icon;
        if (a.key === "report") {
          // Download Report — dropdown of completed engagements' reports
          return (
            <DropdownMenu key={a.key}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-lg border bg-card transition-all hover:shadow-md",
                    colorClasses[a.color]
                  )}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-medium text-center">{a.label}</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                {mockReports.map((r) => (
                  <DropdownMenuItem key={r.id} onClick={() => handleDownloadReport(r.id)} className="cursor-pointer">
                    <div className="flex flex-col">
                      <span className="text-xs font-medium">{r.name}</span>
                      <span className="text-[11px] text-muted-foreground">{r.engagementId} · {r.reportType}</span>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          );
        }
        return (
          <button
            key={a.key}
            type="button"
            onClick={a.onClick}
            className={cn(
              "flex flex-col items-center gap-2 p-4 rounded-lg border bg-card transition-all hover:shadow-md",
              colorClasses[a.color]
            )}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-medium text-center">{a.label}</span>
          </button>
        );
      })}

      {/* Trigger Rollback confirmation dialog */}
      <Dialog open={rollbackOpen} onOpenChange={setRollbackOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[var(--se-orange)]">
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Trigger Rollback
            </DialogTitle>
            <DialogDescription>
              Select an engagement to roll back. This will undo all actions from the selected engagement. This cannot be stopped once started.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="rb-eng">Select engagement</label>
            <Select value={rollbackEngagementId} onValueChange={setRollbackEngagementId}>
              <SelectTrigger id="rb-eng"><SelectValue placeholder="Select…" /></SelectTrigger>
              <SelectContent>
                {mockEngagements.filter((e) => e.status === "Completed" || e.status === "Aborted").map((e) => (
                  <SelectItem key={e.id} value={e.id}>{e.id} — {e.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setRollbackOpen(false)}>Cancel</Button>
            <Button
              onClick={handleRollback}
              disabled={!rollbackEngagementId}
              className="bg-[var(--se-red)] hover:bg-[var(--se-red)]/90 text-white"
            >
              Confirm Rollback
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
