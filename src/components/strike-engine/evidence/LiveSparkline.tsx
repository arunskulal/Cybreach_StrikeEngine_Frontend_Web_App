"use client";

// ============================================================================
// LiveSparkline — Small real-time chart showing events per minute for the
// currently selected engagement. Pulses as new events arrive.
// ============================================================================

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  YAxis,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Activity } from "lucide-react";

const POINTS = 30; // 30 minutes of history

function seed(): { t: string; v: number }[] {
  const now = Date.now();
  return Array.from({ length: POINTS }, (_, i) => ({
    t: new Date(now - (POINTS - 1 - i) * 60_000).toISOString(),
    v: Math.floor(8 + Math.random() * 18),
  }));
}

interface LiveSparklineProps {
  engagementLabel: string;
}

export function LiveSparkline({ engagementLabel }: LiveSparklineProps) {
  const [data, setData] = useState(seed);

  useEffect(() => {
    // Simulate live updates every 3s by shifting the window.
    const timer = setInterval(() => {
      setData((prev) => {
        const next = [...prev.slice(1)];
        next.push({
          t: new Date().toISOString(),
          v: Math.floor(6 + Math.random() * 22),
        });
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const last = data[data.length - 1]?.v ?? 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--se-green)] animate-pulse" aria-hidden="true" />
              Events per minute
            </CardTitle>
            <CardDescription>{engagementLabel}</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold tabular-nums text-[var(--se-green)]">{last}</p>
            <p className="text-[11px] text-muted-foreground">live</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-28 w-full" role="img" aria-label="Sparkline of events per minute">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
              <defs>
                <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--se-green)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--se-green)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <YAxis hide domain={[0, "dataMax + 5"]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                labelFormatter={(_, payload) => {
                  const iso = payload?.[0]?.payload?.t;
                  return iso ? new Date(iso).toLocaleTimeString() : "";
                }}
                formatter={(value: number) => [`${value} ev/min`, "Rate"]}
              />
              <Area
                type="monotone"
                dataKey="v"
                stroke="var(--se-green)"
                strokeWidth={2}
                fill="url(#sparkGrad)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
