"use client";

// ============================================================================
// PlaybooksPage — Lists all available attack simulation playbooks from the
// Global Threat Library as cards. Clicking a card opens the detail view.
//
// SURGICAL ADDITION (F12): MITRE ATT&CK Coverage Map shown as a section
// below the playbook grid (spec says "Also appears in the Playbooks page
// as a tab view per playbook").
// ============================================================================

import { useState } from "react";
import { PlaybookCard } from "./PlaybookCard";
import { PlaybookDetail } from "./PlaybookDetail";
import { MitreCoverageMap } from "../MitreCoverageMap";
import { mockPlaybooks } from "@/lib/mock-data";
import type { Playbook } from "@/lib/types";

export function PlaybooksPage() {
  const [selected, setSelected] = useState<Playbook | null>(null);

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Browse the Global Threat Library. Each playbook can be launched directly or inspected for its full stage breakdown.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {mockPlaybooks.map((p) => (
          <PlaybookCard key={p.id} playbook={p} onOpenDetail={setSelected} />
        ))}
      </div>

      {/* F12: MITRE ATT&CK Coverage Map on the Playbooks page */}
      <MitreCoverageMap />

      <PlaybookDetail
        playbook={selected}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      />
    </div>
  );
}
