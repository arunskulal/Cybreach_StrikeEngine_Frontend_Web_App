"use client";

// ============================================================================
// EngagementOutcomesChart — Donut showing engagement outcomes:
// completed / in_progress / aborted / rolled_back.
// ============================================================================

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockEngagementOutcomes } from "@/lib/mock-data";

const DATA = [
  { name: "Completed", value: 0, color: "var(--se-green)" },
  { name: "In Progress", value: 0, color: "var(--se-blue)" },
  { name: "Aborted", value: 0, color: "var(--se-red)" },
  { name: "Rolled Back", value: 0, color: "var(--se-orange)" },
];

export function EngagementOutcomesChart() {
  const data = [
    { ...DATA[0], value: mockEngagementOutcomes.completed },
    { ...DATA[1], value: mockEngagementOutcomes.in_progress },
    { ...DATA[2], value: mockEngagementOutcomes.aborted },
    { ...DATA[3], value: mockEngagementOutcomes.rolled_back },
  ];
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Engagement Outcomes</CardTitle>
        <CardDescription>Aggregate lifecycle status across all engagements.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full" role="img" aria-label="Donut chart of engagement outcomes">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={2}
                stroke="var(--card)"
              >
                {data.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: 12 }}
                formatter={(value: string) => <span className="text-muted-foreground">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-2">
          Total engagements: <span className="font-semibold text-foreground tabular-nums">{total}</span>
        </p>
      </CardContent>
    </Card>
  );
}
