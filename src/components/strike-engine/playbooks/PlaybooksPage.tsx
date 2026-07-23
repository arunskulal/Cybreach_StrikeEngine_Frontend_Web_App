"use client";

// ============================================================================
// PlaybooksPage — Lists all available attack simulation playbooks from the
// Global Threat Library as cards. Clicking a card opens the detail view.
// ============================================================================

import { useState } from "react";
import { PlaybookCard } from "./PlaybookCard";
import { PlaybookDetail } from "./PlaybookDetail";
import { mockPlaybooks } from "@/lib/mock-data";
import type { Playbook } from "@/lib/types";

export function PlaybooksPage() {
  const [selected, setSelected] = useState<Playbook | null>(null);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Browse the Global Threat Library. Each playbook can be launched directly or inspected for its full stage breakdown.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {mockPlaybooks.map((p) => (
          <PlaybookCard key={p.id} playbook={p} onOpenDetail={setSelected} />
        ))}
      </div>

      <PlaybookDetail
        playbook={selected}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      />
    </div>
  );
}
