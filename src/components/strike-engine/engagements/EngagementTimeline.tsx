"use client";

// ============================================================================
// EngagementTimeline — F14: Vertical timeline showing the sequence of events
// for a running/completed engagement.
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockEngagementTimeline } from "@/lib/mock-data";
import type { TimelineEvent } from "@/lib/types";
import { cn } from "@/lib/se-theme";

const TYPE_DOT: Record<TimelineEvent["type"], string> = {
  engagement_started: "bg-[var(--se-blue)]",
  safety_check: "bg-[var(--se-purple)]",
  stage_success: "bg-[var(--se-green)]",
  stage_partial: "bg-[var(--se-orange)]",
  stage_blocked: "bg-[var(--se-red)]",
  kill_switch_warning: "bg-[var(--se-orange)]",
  rollback_triggered: "bg-[var(--se-red)]",
  rollback_verified: "bg-[var(--se-green)]",
};

interface EngagementTimelineProps {
  events?: TimelineEvent[];
}

export function EngagementTimeline({ events = mockEngagementTimeline }: EngagementTimelineProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Engagement Timeline</CardTitle>
        <CardDescription>Sequence of events in chronological order.</CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="relative border-l border-border ml-2 space-y-4">
          {events.map((ev) => (
            <li key={ev.id} className="ml-4">
              <span
                className={cn("absolute -left-[7px] w-3.5 h-3.5 rounded-full border-2 border-background", TYPE_DOT[ev.type])}
                aria-hidden="true"
              />
              <div className="flex items-start gap-2">
                <time className="text-xs font-mono text-muted-foreground tabular-nums shrink-0 mt-0.5" dateTime={ev.timestamp}>
                  {new Date(ev.timestamp).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
                </time>
                <div>
                  <p className="text-sm">{ev.label}</p>
                  {ev.detail && <p className="text-xs text-muted-foreground mt-0.5">{ev.detail}</p>}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
