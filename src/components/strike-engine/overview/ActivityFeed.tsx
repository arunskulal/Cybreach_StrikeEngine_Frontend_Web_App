"use client";

// ============================================================================
// ActivityFeed — Live scrolling list of the latest evidence events from all
// active engagements. Per spec: "Operator do not need to refresh."
// We simulate the "live" feel with a polling interval that rotates the list
// (no real backend; mock-only).
// ============================================================================

import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Radio } from "lucide-react";
import { mockActivityFeed } from "@/lib/mock-data";
import type { ActivityFeedEvent } from "@/lib/types";
import { seDot, seText, formatRelativeTime, cn } from "@/lib/se-theme";

const OUTCOME_COLOR: Record<ActivityFeedEvent["outcome"], "green" | "orange" | "red"> = {
  Success: "green",
  Partial: "orange",
  Blocked: "red",
};

export function ActivityFeed() {
  const [events, setEvents] = useState<ActivityFeedEvent[]>(mockActivityFeed);
  const counterRef = useRef(0);

  useEffect(() => {
    // Simulate live updates by rotating the head of the list every 5s.
    const timer = setInterval(() => {
      setEvents((prev) => {
        const next = [...prev];
        const head = next.shift();
        if (head) {
          counterRef.current += 1;
          // Re-inject the rotated head at the bottom with a "new" id + bumped
          // timestamp so it appears fresh.
          next.push({
            ...head,
            id: `af-${counterRef.current}`,
            timestamp: new Date().toISOString(),
          });
        }
        return next;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base">Recent Activity Feed</CardTitle>
          <CardDescription>Live evidence events from active engagements.</CardDescription>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--se-green)] font-medium">
          <Radio className="w-3.5 h-3.5 animate-pulse" aria-hidden="true" />
          Live
        </span>
      </CardHeader>
      <CardContent className="flex-1 min-h-0">
        <ScrollArea className="h-80 se-scroll" aria-label="Live activity feed">
          <ul className="space-y-1">
            {events.map((ev) => {
              const color = OUTCOME_COLOR[ev.outcome];
              return (
                <li
                  key={ev.id}
                  className="flex items-start gap-3 p-2.5 rounded-md hover:bg-muted/50 transition-colors"
                >
                  <span className={cn("w-2 h-2 rounded-full mt-1.5 shrink-0", seDot[color])} aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-snug">
                      <span className="font-medium">{ev.engagementName}</span>
                      {" — "}
                      <span className={seText[color]}>{ev.outcome}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {ev.techniqueId} · {ev.techniqueName}
                    </p>
                  </div>
                  <time className="text-[11px] text-muted-foreground tabular-nums shrink-0" dateTime={ev.timestamp}>
                    {formatRelativeTime(ev.timestamp)}
                  </time>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
