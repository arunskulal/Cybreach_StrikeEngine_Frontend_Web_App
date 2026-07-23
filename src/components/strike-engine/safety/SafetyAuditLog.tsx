"use client";

// ============================================================================
// SafetyAuditLog — Read-only, append-only audit trail of every safety check
// decision. Shows: engagement, technique, what was checked, decision, reasoning.
// ============================================================================

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Lock } from "lucide-react";
import { mockSafetyAuditLog } from "@/lib/mock-data";
import type { SafetyAuditEntry } from "@/lib/types";
import { cn, seText, formatDateTime } from "@/lib/se-theme";

const CHECK_LABEL: Record<SafetyAuditEntry["checkType"], string> = {
  blast_radius: "Blast radius",
  ot: "OT",
  scope: "Scope",
  kill_switch: "Kill switch",
};

export function SafetyAuditLog() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Lock className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
              Safety Audit Log
            </CardTitle>
            <CardDescription>
              Append-only audit trail of every safety check decision. Cannot be edited or deleted.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border border-border rounded-lg overflow-hidden">
          <ScrollArea className="max-h-[28rem] se-scroll">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50 sticky top-0">
                  <TableHead className="w-[160px]">Timestamp</TableHead>
                  <TableHead className="w-[150px]">Engagement</TableHead>
                  <TableHead className="w-[110px]">Technique</TableHead>
                  <TableHead className="w-[110px]">Check</TableHead>
                  <TableHead className="w-[80px]">Decision</TableHead>
                  <TableHead>Reasoning</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSafetyAuditLog.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="text-xs text-muted-foreground tabular-nums">
                      {formatDateTime(entry.timestamp)}
                    </TableCell>
                    <TableCell className="text-xs font-medium">{entry.engagementName}</TableCell>
                    <TableCell className="font-mono text-xs">{entry.technique}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {CHECK_LABEL[entry.checkType]}
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "text-xs font-semibold uppercase",
                          entry.decision === "pass" ? seText.green : seText.red
                        )}
                      >
                        {entry.decision}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{entry.reasoning}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
