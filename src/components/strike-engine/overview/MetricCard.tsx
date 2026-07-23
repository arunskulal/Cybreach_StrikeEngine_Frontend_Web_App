"use client";

// ============================================================================
// MetricCard — Reusable card for a single dashboard metric.
// ============================================================================

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/se-theme";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "blue" | "green" | "orange" | "red" | "purple" | "grey";
  hint?: string;
}

const ACCENT_BG: Record<NonNullable<MetricCardProps["accent"]>, string> = {
  blue: "bg-[var(--se-blue)]/10 text-[var(--se-blue)]",
  green: "bg-[var(--se-green)]/10 text-[var(--se-green)]",
  orange: "bg-[var(--se-orange)]/10 text-[var(--se-orange)]",
  red: "bg-[var(--se-red)]/10 text-[var(--se-red)]",
  purple: "bg-[var(--se-purple)]/10 text-[var(--se-purple)]",
  grey: "bg-[var(--se-grey)]/10 text-[var(--se-grey)]",
};

export function MetricCard({ label, value, icon: Icon, accent = "blue", hint }: MetricCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5 flex items-start gap-4">
        <div className={cn("w-11 h-11 rounded-lg flex items-center justify-center shrink-0", ACCENT_BG[accent])}>
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold mt-1 tabular-nums">{value}</p>
          {hint && <p className="text-xs text-muted-foreground mt-1">{hint}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
