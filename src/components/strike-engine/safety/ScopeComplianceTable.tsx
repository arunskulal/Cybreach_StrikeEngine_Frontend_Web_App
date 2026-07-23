"use client";

// ============================================================================
// ScopeComplianceTable — Table of all active engagements and their scope
// status: Engagement ID + name, scope definition (IP ranges, domains).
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
import { CheckCircle2, XCircle } from "lucide-react";
import { mockScopeCompliance } from "@/lib/mock-data";

export function ScopeComplianceTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Scope Compliance</CardTitle>
        <CardDescription>
          Active engagements and their authorized scope definitions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="w-[140px]">ID</TableHead>
                  <TableHead>Engagement</TableHead>
                  <TableHead>Scope definition</TableHead>
                  <TableHead className="w-[110px]">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockScopeCompliance.map((entry) => (
                  <TableRow key={entry.engagementId}>
                    <TableCell className="font-mono text-xs">{entry.engagementId}</TableCell>
                    <TableCell className="font-medium">{entry.engagementName}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {entry.scopeDefinition}
                    </TableCell>
                    <TableCell>
                      {entry.compliant ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--se-green)]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Compliant
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--se-red)]">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Violation
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
