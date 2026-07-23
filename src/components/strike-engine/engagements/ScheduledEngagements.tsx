"use client";

// ============================================================================
// ScheduledEngagements — F20: Calendar view showing upcoming scheduled engagements.
// Also adds "Scheduled" status support to the engagement table.
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Mail } from "lucide-react";
import { mockScheduledEngagements } from "@/lib/mock-data";
import { cn, seBadge, seText, formatDateTime } from "@/lib/se-theme";

export function ScheduledEngagements() {
  // Group by date for a simple calendar list view
  const grouped = mockScheduledEngagements.reduce<Record<string, typeof mockScheduledEngagements>>((acc, eng) => {
    const date = eng.scheduledFor ? new Date(eng.scheduledFor).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" }) : "Unscheduled";
    if (!acc[date]) acc[date] = [];
    acc[date].push(eng);
    return acc;
  }, {});

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Calendar className="w-4 h-4" aria-hidden="true" />
          Scheduled Engagements
        </CardTitle>
        <CardDescription>Upcoming engagements scheduled for off-peak hours.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockScheduledEngagements.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-6">No scheduled engagements. Schedule one from the New Engagement wizard.</p>
        )}
        {Object.entries(grouped).map(([date, engs]) => (
          <div key={date}>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">{date}</p>
            <ul className="space-y-2">
              {engs.map((eng) => (
                <li key={eng.id} className="rounded-lg border border-border p-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">{eng.name}</span>
                      <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded border", seBadge.blue, seText.blue)}>Scheduled</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {eng.id} · {eng.playbookName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {eng.scheduledFor ? formatDateTime(eng.scheduledFor) : "—"}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted-foreground">{eng.creditCost} credits</p>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1 justify-end mt-1">
                      <Mail className="w-3 h-3" aria-hidden="true" />
                      Email on start
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
