"use client";

// ============================================================================
// MitreCoverageMap — F12: Horizontal bar chart of MITRE ATT&CK tactic coverage.
// 0-30% red, 31-60% amber, 61-100% green. Hover shows techniques.
// Click navigates to Evidence page. Coverage score at top right.
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Info } from "lucide-react";
import { mockMitreCoverage } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/se-theme";

function coverageColor(pct: number): string {
  if (pct <= 30) return "var(--se-red)";
  if (pct <= 60) return "var(--se-orange)";
  return "var(--se-green)";
}

export function MitreCoverageMap() {
  const setSection = useAppStore((s) => s.setSection);

  const totalExec = mockMitreCoverage.reduce((s, t) => s + t.techniquesExecuted, 0);
  const totalAll = mockMitreCoverage.reduce((s, t) => s + t.techniquesTotal, 0);
  const overallPct = Math.round((totalExec / totalAll) * 100);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">MITRE ATT&amp;CK Coverage — Last 30 Days</CardTitle>
            <CardDescription>Technique coverage grouped by tactic.</CardDescription>
          </div>
          <div className="text-right shrink-0">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Coverage Score</p>
            <p className="text-2xl font-bold tabular-nums" style={{ color: coverageColor(overallPct) }}>{overallPct}%</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {mockMitreCoverage.map((t) => {
          const pct = Math.round((t.techniquesExecuted / t.techniquesTotal) * 100);
          return (
            <button
              key={t.tactic}
              type="button"
              onClick={() => setSection("evidence")}
              className="w-full text-left group"
              title={t.techniqueIds.join(", ")}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-medium group-hover:text-[var(--se-blue)] transition-colors">{t.tactic}</span>
                <span className="tabular-nums text-muted-foreground">
                  {t.techniquesExecuted} / {t.techniquesTotal} techniques
                </span>
              </div>
              <div
                className="h-2.5 w-full rounded-full bg-muted overflow-hidden"
                role="progressbar"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${t.tactic} coverage: ${pct}%`}
              >
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: coverageColor(pct) }}
                />
              </div>
            </button>
          );
        })}
        <p className="text-[11px] text-muted-foreground flex items-start gap-1 mt-3">
          <Info className="w-3 h-3 mt-0.5 shrink-0" aria-hidden="true" />
          Click a bar to view evidence filtered to that tactic. Hover for executed techniques.
        </p>
      </CardContent>
    </Card>
  );
}
