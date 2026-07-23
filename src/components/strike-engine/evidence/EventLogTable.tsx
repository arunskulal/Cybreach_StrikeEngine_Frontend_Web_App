"use client";

// ============================================================================
// EventLogTable — Scrollable table of evidence events.
// ============================================================================

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { EvidenceEvent, EvidenceOutcome, EvidenceEventType } from "@/lib/types";
import { cn, seBadge, seText, formatDateTime } from "@/lib/se-theme";

const OUTCOME_COLOR: Record<EvidenceOutcome, "green" | "orange" | "red"> = {
  Success: "green",
  Partial: "orange",
  Blocked: "red",
};

const EVENT_TYPE_LABEL: Record<EvidenceEventType, string> = {
  technique_execution: "Technique execution",
  safety_check: "Safety check",
  rollback: "Rollback",
  credential_rotation: "Credential rotation",
};

interface EventLogTableProps {
  events: EvidenceEvent[];
}

export function EventLogTable({ events }: EventLogTableProps) {
  if (events.length === 0) {
    return (
      <div className="text-center py-12 text-sm text-muted-foreground border border-dashed border-border rounded-lg">
        No evidence events match the current filters.
      </div>
    );
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <ScrollArea className="max-h-[60vh] se-scroll">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50 sticky top-0">
              <TableHead className="w-[170px]">Timestamp</TableHead>
              <TableHead className="w-[160px]">Engagement</TableHead>
              <TableHead className="w-[110px]">Technique</TableHead>
              <TableHead className="w-[150px]">Event type</TableHead>
              <TableHead className="w-[100px]">Outcome</TableHead>
              <TableHead>Detail</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.map((ev) => {
              const color = OUTCOME_COLOR[ev.outcome];
              return (
                <TableRow key={ev.id}>
                  <TableCell className="text-xs text-muted-foreground tabular-nums" title={ev.timestamp}>
                    {formatDateTime(ev.timestamp)}
                  </TableCell>
                  <TableCell className="text-xs">
                    <div className="font-medium text-foreground">{ev.engagementName}</div>
                    <div className="font-mono text-muted-foreground">{ev.engagementId}</div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-xs">{ev.techniqueId}</span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {EVENT_TYPE_LABEL[ev.eventType]}
                  </TableCell>
                  <TableCell>
                    <span className={cn("text-xs font-medium px-1.5 py-0.5 rounded border", seBadge[color], seText[color])}>
                      {ev.outcome}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{ev.detail}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
}
