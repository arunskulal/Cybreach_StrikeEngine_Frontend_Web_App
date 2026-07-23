"use client";

// ============================================================================
// EngagementHistoryTable — All past and present engagements.
// Clicking any row opens the detail view.
// ============================================================================

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Engagement, EngagementStatus } from "@/lib/types";
import { cn, seBadge, formatDateTime, formatRelativeTime } from "@/lib/se-theme";

const STATUS_COLOR: Record<EngagementStatus, "blue" | "green" | "red" | "grey" | "purple"> = {
  Running: "blue",
  Completed: "green",
  Aborted: "red",
  Paused: "grey",
  Scheduled: "purple",
};

interface EngagementHistoryTableProps {
  engagements: Engagement[];
  onSelect: (engagement: Engagement) => void;
  selectedId?: string;
}

export function EngagementHistoryTable({ engagements, onSelect, selectedId }: EngagementHistoryTableProps) {
  if (engagements.length === 0) {
    return (
      <div className="text-center py-12 text-sm text-muted-foreground border border-dashed border-border rounded-lg">
        No engagements match the current filters.
      </div>
    );
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-[140px]">ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="w-[180px]">Playbook</TableHead>
              <TableHead className="w-[110px]">Status</TableHead>
              <TableHead className="w-[160px]">Started</TableHead>
              <TableHead className="w-[120px] text-right">Credits</TableHead>
              <TableHead className="w-[120px] text-right">Blast radius</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {engagements.map((eng) => {
              const color = STATUS_COLOR[eng.status];
              const isSelected = eng.id === selectedId;
              return (
                <TableRow
                  key={eng.id}
                  onClick={() => onSelect(eng)}
                  className={cn(
                    "cursor-pointer transition-colors",
                    isSelected ? "bg-[var(--se-blue)]/5" : "hover:bg-muted/40"
                  )}
                  aria-selected={isSelected}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(eng);
                    }
                  }}
                >
                  <TableCell className="font-mono text-xs">{eng.id}</TableCell>
                  <TableCell className="font-medium">{eng.name}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{eng.playbookName}</TableCell>
                  <TableCell>
                    <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full border", seBadge[color])}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", `bg-current`)} aria-hidden="true" />
                      {eng.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground" title={formatDateTime(eng.startedAt)}>
                    {formatRelativeTime(eng.startedAt)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{eng.creditCost}</TableCell>
                  <TableCell className="text-right tabular-nums">{eng.blastRadiusPercent}%</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
