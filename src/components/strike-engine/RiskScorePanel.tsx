"use client";

// ============================================================================
// RiskScorePanel — F13: Overall security score gauge + 4 sub-scores + 7-day trend.
// 0-49 red, 50-74 amber, 75-89 blue, 90-100 green. Letter grade.
// Info tooltip explaining score calculation.
// ============================================================================

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  YAxis,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Info, TrendingUp, TrendingDown, Minus, AlertTriangle } from "lucide-react";
import { mockRiskScore } from "@/lib/mock-data";
import { cn } from "@/lib/se-theme";

function scoreColor(score: number): string {
  if (score < 50) return "var(--se-red)";
  if (score < 75) return "var(--se-orange)";
  if (score < 90) return "var(--se-blue)";
  return "var(--se-green)";
}

function scoreGrade(score: number): "A" | "B" | "C" | "D" | "F" {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function TrendIcon({ trend }: { trend: string }) {
  if (trend.startsWith("↑")) return <TrendingUp className="w-3 h-3 text-[var(--se-green)]" aria-hidden="true" />;
  if (trend.startsWith("↓")) return <TrendingDown className="w-3 h-3 text-[var(--se-green)]" aria-hidden="true" />;
  return <Minus className="w-3 h-3 text-muted-foreground" aria-hidden="true" />;
}

export function RiskScorePanel() {
  const rs = mockRiskScore;
  const color = scoreColor(rs.overall);
  const grade = scoreGrade(rs.overall);

  // Check for >5 point drop in a day
  const hasDropAlert = rs.sevenDayTrend.some((d, i) => i > 0 && rs.sevenDayTrend[i - 1].score - d.score > 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              Overall Security Score
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-muted text-[10px] cursor-help"
                title="Score is calculated by Module 3 (Assurance) based on: how many techniques were detected vs missed; severity of missed detections; engagement coverage breadth; rollback success rate."
              >
                <Info className="w-3 h-3 text-muted-foreground" aria-hidden="true" />
              </span>
            </CardTitle>
            <CardDescription>Risk &amp; resilience summary.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Gauge */}
        <div className="flex items-center justify-center">
          <div className="relative w-36 h-36">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="var(--muted)" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke={color}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(rs.overall / 100) * 2 * Math.PI * 42} ${2 * Math.PI * 42}`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold tabular-nums" style={{ color }}>{rs.overall}%</span>
              <span className="text-lg font-bold" style={{ color }}>Grade {grade}</span>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          {rs.overall >= 90 ? "Excellent" : rs.overall >= 75 ? "Good" : rs.overall >= 50 ? "Moderate risk" : "Critical risk"} —{" "}
          {rs.criticalRisks} critical risk{rs.criticalRisks === 1 ? "" : "s"}
        </p>

        {/* 7-day trend */}
        <div>
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">7-day trend</p>
          <div className="h-20 w-full" role="img" aria-label="7-day risk score trend">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={rs.sevenDayTrend} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <YAxis hide domain={["dataMin - 5", "dataMax + 5"]} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                  formatter={(v: number) => [`${v}%`, "Score"]}
                />
                <Area type="monotone" dataKey="score" stroke={color} strokeWidth={2} fill="url(#riskGrad)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          {hasDropAlert && (
            <div role="alert" className="flex items-center gap-1.5 text-xs text-[var(--se-red)] mt-1">
              <AlertTriangle className="w-3 h-3" aria-hidden="true" />
              Score dropped more than 5 points in a day.
            </div>
          )}
        </div>

        {/* Breakdown */}
        <div className="space-y-1.5 pt-2 border-t border-border">
          {[
            { label: "Resilience Score", value: `${rs.resilienceScore}%`, trend: rs.trends.resilience },
            { label: "Critical Risks", value: `${rs.criticalRisks}`, trend: rs.trends.critical },
            { label: "Medium Risks", value: `${rs.mediumRisks}`, trend: rs.trends.medium },
            { label: "Low Risks", value: `${rs.lowRisks}`, trend: rs.trends.low },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{row.label}</span>
              <span className="flex items-center gap-1.5 font-medium">
                <TrendIcon trend={row.trend} />
                <span className="tabular-nums">{row.value}</span>
                <span className="text-muted-foreground text-[11px]">{row.trend}</span>
              </span>
            </div>
          ))}
        </div>

        {/* Critical risks list */}
        {rs.criticalRisksList.length > 0 && (
          <div className="pt-2 border-t border-border">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1.5">Critical risks</p>
            <ul className="space-y-1">
              {rs.criticalRisksList.map((r) => (
                <li key={r.id} className="flex items-center justify-between text-xs">
                  <span>{r.name}</span>
                  <span className={cn("font-medium", r.severity === "Critical" ? "text-[var(--se-red)]" : "text-[var(--se-orange)]")}>{r.severity}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
