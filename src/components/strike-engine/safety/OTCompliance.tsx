"use client";

// ============================================================================
// OTCompliance — Dedicated section for OT safety.
// Shows OT observe-only mode (Enabled/Disabled), list of monitored OT assets.
// Critical alert if any write operation reaches an OT asset.
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShieldCheck, ShieldAlert, Cpu } from "lucide-react";
import { mockOTCompliance } from "@/lib/mock-data";

export function OTCompliance() {
  const ot = mockOTCompliance;
  const critical = ot.writeOperationReachedOT;

  return (
    <Card className={critical ? "border-[var(--se-red)]/50" : "border-l-4 border-l-[var(--se-purple)]"}>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[var(--se-purple)]" aria-hidden="true" />
          OT Compliance
        </CardTitle>
        <CardDescription>
          Operational technology safety monitoring.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {critical && (
          <div
            role="alert"
            className="flex items-start gap-2 text-sm font-medium text-[var(--se-red)] bg-[var(--se-red)]/10 border border-[var(--se-red)]/40 rounded px-3 py-2"
          >
            <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              Critical — a write operation reached an OT asset. Engagement has been aborted immediately.
            </span>
          </div>
        )}

        <div className="flex items-center justify-between rounded-lg border border-border p-3">
          <div>
            <p className="text-sm font-medium">OT observe-only mode</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              When enabled, write operations to OT assets are blocked.
            </p>
          </div>
          {ot.observeOnlyEnabled ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--se-purple)]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Enabled
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--se-orange)]">
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              Disabled
            </span>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">
            Monitored OT assets ({ot.monitoredAssets.length})
          </p>
          <ScrollArea className="max-h-40 se-scroll">
            <ul className="grid grid-cols-2 gap-1.5">
              {ot.monitoredAssets.map((a) => (
                <li
                  key={a}
                  className="text-xs font-mono px-2 py-1.5 rounded border border-border bg-muted/30"
                >
                  {a}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
