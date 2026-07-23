"use client";

// ============================================================================
// PlaybookCard — Card representation of a single playbook from the Global
// Threat Library.
// ============================================================================

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Rocket, ChevronRight } from "lucide-react";
import type { Playbook } from "@/lib/types";
import { cn, seBadge } from "@/lib/se-theme";
import { useAppStore } from "@/lib/store";

interface PlaybookCardProps {
  playbook: Playbook;
  onOpenDetail: (playbook: Playbook) => void;
}

export function PlaybookCard({ playbook, onOpenDetail }: PlaybookCardProps) {
  const openWizard = useAppStore((s) => s.openWizard);

  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground">{playbook.id}</span>
          <span className="text-xs text-muted-foreground">
            {playbook.totalRuns} run{playbook.totalRuns === 1 ? "" : "s"}
          </span>
        </div>
        <h3 className="text-base font-bold leading-tight mt-1">{playbook.name}</h3>
      </CardHeader>

      <CardContent className="flex-1 space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">{playbook.description}</p>

        <div>
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1.5">MITRE techniques</p>
          <div className="flex flex-wrap gap-1.5">
            {playbook.mitreTags.map((t) => (
              <span
                key={t}
                className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded border", seBadge.grey)}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Avg. success rate</span>
          <span className="font-semibold tabular-nums">{playbook.averageSuccessRate}%</span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center gap-2 pt-0">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onOpenDetail(playbook)}
        >
          Details
          <ChevronRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
        </Button>
        <Button
          size="sm"
          className="flex-1 bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
          onClick={() => openWizard(playbook.id)}
        >
          <Rocket className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
          Launch with this
        </Button>
      </CardFooter>
    </Card>
  );
}
