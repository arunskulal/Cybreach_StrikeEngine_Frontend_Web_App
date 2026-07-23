"use client";

// ============================================================================
// AuditLogPage — F19: Platform-wide audit log of all administrative actions.
// Distinct from evidence log (simulation actions) and safety audit log (safety decisions).
// ============================================================================

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, ShieldCheck } from "lucide-react";
import { mockAuditLog } from "@/lib/mock-data";
import type { AuditAction } from "@/lib/types";
import { cn, formatDateTime } from "@/lib/se-theme";

const ACTION_LABELS: Record<AuditAction, string> = {
  user_login: "User Login",
  user_logout: "User Logout",
  engagement_created: "Engagement Created",
  engagement_aborted: "Engagement Aborted",
  settings_changed: "Settings Changed",
  user_added: "User Added",
  user_removed: "User Removed",
  manual_abort_triggered: "Manual Abort Triggered",
  report_downloaded: "Report Downloaded",
  rollback_triggered: "Rollback Triggered",
};

export function AuditLogPage() {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState<AuditAction | "all">("all");

  const filtered = useMemo(() => {
    return mockAuditLog.filter((e) => {
      if (actionFilter !== "all" && e.action !== actionFilter) return false;
      const q = search.trim().toLowerCase();
      if (q && !e.actor.toLowerCase().includes(q) && !e.target.toLowerCase().includes(q) && !e.detail.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [search, actionFilter]);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Platform Audit Log
          </CardTitle>
          <CardDescription>
            Append-only trail of all administrative actions. Distinct from the evidence log (simulation actions) and the safety audit log (safety decisions).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="audit-search" className="text-xs">Search (actor, target, detail)</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                <Input id="audit-search" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="audit-action" className="text-xs">Action</Label>
              <Select value={actionFilter} onValueChange={(v) => setActionFilter(v as AuditAction | "all")}>
                <SelectTrigger id="audit-action"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All actions</SelectItem>
                  {Object.entries(ACTION_LABELS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <ScrollArea className="max-h-[60vh] se-scroll">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50 sticky top-0">
                    <TableHead className="w-[160px]">Timestamp</TableHead>
                    <TableHead className="w-[140px]">Actor</TableHead>
                    <TableHead className="w-[170px]">Action</TableHead>
                    <TableHead className="w-[140px]">Target</TableHead>
                    <TableHead>Detail</TableHead>
                    <TableHead className="w-[130px]">IP Address</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-sm text-muted-foreground py-8">No audit entries match the current filters.</TableCell>
                    </TableRow>
                  )}
                  {filtered.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="text-xs text-muted-foreground tabular-nums">{formatDateTime(e.timestamp)}</TableCell>
                      <TableCell className="text-xs font-medium">{e.actor}</TableCell>
                      <TableCell>
                        <span className={cn("text-xs font-medium px-1.5 py-0.5 rounded border border-border")}>
                          {ACTION_LABELS[e.action]}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs font-mono">{e.target}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{e.detail}</TableCell>
                      <TableCell className="text-xs font-mono text-muted-foreground">{e.ipAddress}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </div>
          <p className="text-xs text-muted-foreground">Showing {filtered.length} of {mockAuditLog.length} entries.</p>
        </CardContent>
      </Card>
    </div>
  );
}
