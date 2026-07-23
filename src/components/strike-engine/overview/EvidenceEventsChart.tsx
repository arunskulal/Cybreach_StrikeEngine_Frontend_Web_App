"use client";

// ============================================================================
// EvidenceEventsChart — Bar chart of evidence events over the last 5 days.
// ============================================================================

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockEvidenceEventsLast5Days } from "@/lib/mock-data";

export function EvidenceEventsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Evidence Events — Last 5 Days</CardTitle>
        <CardDescription>Daily volume of immutable evidence events captured.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full" role="img" aria-label="Bar chart of evidence events per day for the last 5 days">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockEvidenceEventsLast5Days} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={(d: string) => d.slice(5)}
                tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                stroke="var(--border)"
              />
              <YAxis
                tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                stroke="var(--border)"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                labelStyle={{ color: "var(--foreground)" }}
              />
              <Bar dataKey="events" name="Events" fill="var(--se-blue)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
