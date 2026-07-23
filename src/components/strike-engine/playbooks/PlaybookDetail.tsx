"use client";

// ============================================================================
// PlaybookDetail — Side panel showing:
//   - Full stage breakdown
//   - MITRE ATTACK technique for each stage
//   - Expected evidence events per stage
//   - Execution history: how many times run + average success rate
// ============================================================================

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Rocket, History, Target } from "lucide-react";
import type { Playbook } from "@/lib/types";
import { cn, seBadge } from "@/lib/se-theme";
import { useAppStore } from "@/lib/store";

interface PlaybookDetailProps {
  playbook: Playbook | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PlaybookDetail({ playbook, open, onOpenChange }: PlaybookDetailProps) {
  const openWizard = useAppStore((s) => s.openWizard);
  if (!playbook) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl md:max-w-2xl overflow-y-auto se-scroll" aria-label="Playbook details">
        <SheetHeader>
          <SheetDescription className="font-mono text-xs">{playbook.id}</SheetDescription>
          <SheetTitle>{playbook.name}</SheetTitle>
          <SheetDescription>{playbook.description}</SheetDescription>
        </SheetHeader>

        {/* MITRE tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {playbook.mitreTags.map((t) => (
            <span key={t} className={cn("text-[11px] font-medium px-2 py-0.5 rounded border", seBadge.grey)}>
              {t}
            </span>
          ))}
        </div>

        {/* Execution history */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-2">
            <History className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
            Execution history
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-border p-3">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Total runs</p>
              <p className="text-xl font-semibold tabular-nums mt-0.5">{playbook.totalRuns}</p>
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Average success rate</p>
              <p className="text-xl font-semibold tabular-nums mt-0.5">{playbook.averageSuccessRate}%</p>
            </div>
          </div>
        </section>

        {/* Stage breakdown */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
            Stage breakdown
          </h3>
          <ol className="space-y-3">
            {playbook.stages.map((stage) => (
              <li key={stage.index} className="rounded-lg border border-border p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-muted text-xs font-semibold flex items-center justify-center shrink-0">
                      {stage.index}
                    </span>
                    <span className="font-medium text-sm">{stage.name}</span>
                  </div>
                  <span className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-border">
                    {stage.mitreTechnique}
                  </span>
                </div>
                <div className="mt-2 pl-8">
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">
                    Expected evidence events
                  </p>
                  <ul className="text-xs space-y-0.5">
                    {stage.expectedEvidence.map((e) => (
                      <li key={e} className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[var(--se-purple)]" aria-hidden="true" />
                        <code className="font-mono">{e}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-6">
          <Button
            className="w-full bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
            onClick={() => {
              onOpenChange(false);
              openWizard(playbook.id);
            }}
          >
            <Rocket className="w-4 h-4 mr-1" aria-hidden="true" />
            Launch with this playbook
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
