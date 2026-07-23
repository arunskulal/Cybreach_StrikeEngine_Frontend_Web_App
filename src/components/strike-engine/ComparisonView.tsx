"use client";

// ============================================================================
// ComparisonView — F17: Side-by-side comparison of two engagements.
// Success rate, evidence count, stage durations, detected/missed techniques,
// resilience score change.
// ============================================================================

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppStore } from "@/lib/store";
import { mockEngagements, mockEngagementComparison } from "@/lib/mock-data";
import { cn } from "@/lib/se-theme";
import { ArrowRight, Check, X } from "lucide-react";

export function ComparisonView() {
  const open = useAppStore((s) => s.comparisonOpen);
  const setOpen = useAppStore((s) => s.setComparisonOpen);

  const selectable = mockEngagements.filter((e) => e.status === "Completed");
  const [aId, setAId] = useState(mockEngagementComparison.engagementA.id);
  const [bId, setBId] = useState(mockEngagementComparison.engagementB.id);

  const cmp = mockEngagementComparison;
  const scoreDelta = cmp.engagementB.resilienceScore - cmp.engagementA.resilienceScore;

  const stages = cmp.engagementA.stageDurations.map((s) => s.stage);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto se-scroll">
        <DialogHeader>
          <DialogTitle>Compare Engagements</DialogTitle>
          <DialogDescription>Side-by-side comparison of two engagements.</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="cmp-a" className="text-xs">Engagement A</Label>
            <Select value={aId} onValueChange={setAId}>
              <SelectTrigger id="cmp-a"><SelectValue /></SelectTrigger>
              <SelectContent>
                {selectable.map((e) => <SelectItem key={e.id} value={e.id}>{e.id} — {e.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cmp-b" className="text-xs">Engagement B</Label>
            <Select value={bId} onValueChange={setBId}>
              <SelectTrigger id="cmp-b"><SelectValue /></SelectTrigger>
              <SelectContent>
                {selectable.map((e) => <SelectItem key={e.id} value={e.id}>{e.id} — {e.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Engagement A summary */}
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">{cmp.engagementA.name}</CardTitle></CardHeader>
            <CardContent className="space-y-1 text-xs">
              <Row label="Success rate" value={`${cmp.engagementA.successRate}%`} />
              <Row label="Evidence events" value={`${cmp.engagementA.evidenceCount}`} />
              <Row label="Resilience score" value={`${cmp.engagementA.resilienceScore}%`} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">{cmp.engagementB.name}</CardTitle></CardHeader>
            <CardContent className="space-y-1 text-xs">
              <Row label="Success rate" value={`${cmp.engagementB.successRate}%`} />
              <Row label="Evidence events" value={`${cmp.engagementB.evidenceCount}`} />
              <Row label="Resilience score" value={`${cmp.engagementB.resilienceScore}%`} />
            </CardContent>
          </Card>
        </div>

        {/* Score delta */}
        <div className="rounded-lg border border-border p-3 flex items-center justify-between">
          <span className="text-sm font-medium">Resilience score change</span>
          <span className={cn("text-lg font-bold tabular-nums", scoreDelta > 0 ? "text-[var(--se-green)]" : scoreDelta < 0 ? "text-[var(--se-red)]" : "text-muted-foreground")}>
            {scoreDelta > 0 ? "+" : ""}{scoreDelta} points
          </span>
        </div>

        {/* Stage duration comparison */}
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Stage Duration (minutes)</CardTitle></CardHeader>
          <CardContent>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-1.5 font-medium">Stage</th>
                  <th className="text-right py-1.5 font-medium">Engagement A</th>
                  <th className="text-right py-1.5 font-medium">Engagement B</th>
                  <th className="text-right py-1.5 font-medium">Δ</th>
                </tr>
              </thead>
              <tbody>
                {stages.map((stage, i) => {
                  const a = cmp.engagementA.stageDurations[i].durationMinutes;
                  const b = cmp.engagementB.stageDurations[i].durationMinutes;
                  const d = b - a;
                  return (
                    <tr key={stage} className="border-b border-border last:border-0">
                      <td className="py-1.5">{stage}</td>
                      <td className="text-right tabular-nums">{a}</td>
                      <td className="text-right tabular-nums">{b}</td>
                      <td className={cn("text-right tabular-nums font-medium", d < 0 ? "text-[var(--se-green)]" : d > 0 ? "text-[var(--se-orange)]" : "text-muted-foreground")}>
                        {d > 0 ? "+" : ""}{d}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Techniques detected vs missed */}
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Techniques Detected in B but Missed in A</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {cmp.engagementB.detectedTechniques.filter((t) => cmp.engagementA.missedTechniques.includes(t)).map((t) => (
                <li key={t} className="flex items-center gap-2 text-xs">
                  <Check className="w-3.5 h-3.5 text-[var(--se-green)]" aria-hidden="true" />
                  <code className="font-mono">{t}</code>
                  <span className="text-[var(--se-green)]">detected in B</span>
                </li>
              ))}
              {cmp.engagementB.detectedTechniques.filter((t) => cmp.engagementA.missedTechniques.includes(t)).length === 0 && (
                <li className="text-xs text-muted-foreground">No improvements detected.</li>
              )}
            </ul>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </div>
  );
}
