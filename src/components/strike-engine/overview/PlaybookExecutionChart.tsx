"use client";

// ============================================================================
// PlaybookExecutionChart — Horizontal bar chart of how many times each
// playbook has been run.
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
import { mockPlaybookExecutions } from "@/lib/mock-data";

export function PlaybookExecutionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Playbook Execution Count</CardTitle>
        <CardDescription>How many times each playbook has been run.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full" role="img" aria-label="Horizontal bar chart of playbook execution counts">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={mockPlaybookExecutions}
              margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis
                type="number"
                tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                stroke="var(--border)"
                allowDecimals={false}
              />
              <YAxis
                type="category"
                dataKey="playbookName"
                width={140}
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                stroke="var(--border)"
                tickFormatter={(v: string) => (v.length > 22 ? v.slice(0, 20) + "…" : v)}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="runCount" name="Runs" fill="var(--se-purple)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
