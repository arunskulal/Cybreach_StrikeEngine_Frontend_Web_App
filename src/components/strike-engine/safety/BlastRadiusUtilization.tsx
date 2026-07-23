"use client";

// ============================================================================
// BlastRadiusUtilization — Horizontal progress bars, one per active
// engagement, showing the percentage of authorized scope touched.
// Color bands: 0-70 blue, 71-85 orange, 86-95 red.
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockBlastRadius } from "@/lib/mock-data";
import { blastRadiusColor, seBar, cn } from "@/lib/se-theme";

export function BlastRadiusUtilization() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Blast Radius Utilization</CardTitle>
        <CardDescription>
          Percentage of authorized scope touched per active engagement.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <Legend color="blue" label="0–70% normal" />
          <Legend color="orange" label="71–85% warning" />
          <Legend color="red" label="86–95% danger — auto-abort imminent" />
        </div>

        <ul className="space-y-3">
          {mockBlastRadius.map((entry) => {
            const color = blastRadiusColor(entry.percent);
            return (
              <li key={entry.engagementId}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium truncate">{entry.engagementName}</span>
                  <span className="tabular-nums text-muted-foreground">{entry.percent}%</span>
                </div>
                <div
                  className="h-2.5 w-full rounded-full bg-muted overflow-hidden"
                  role="progressbar"
                  aria-valuenow={entry.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Blast radius for ${entry.engagementName}: ${entry.percent}%`}
                >
                  <div
                    className={cn("h-full rounded-full transition-all", seBar[color])}
                    style={{ width: `${entry.percent}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

function Legend({ color, label }: { color: "blue" | "orange" | "red"; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("w-2.5 h-2.5 rounded-sm", seBar[color])} aria-hidden="true" />
      <span className="text-muted-foreground">{label}</span>
    </span>
  );
}
