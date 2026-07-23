"use client";

// ============================================================================
// ExportMenu — Download button for exporting evidence events in JSON or CSV.
// ============================================================================

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Download, FileJson, FileSpreadsheet } from "lucide-react";
import type { EvidenceEvent } from "@/lib/types";

interface ExportMenuProps {
  events: EvidenceEvent[];
}

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function toCSV(events: EvidenceEvent[]): string {
  const headers = [
    "id",
    "engagementId",
    "engagementName",
    "timestamp",
    "techniqueId",
    "eventType",
    "outcome",
    "detail",
  ];
  const rows = events.map((e) =>
    [
      e.id,
      e.engagementId,
      `"${e.engagementName.replace(/"/g, '""')}"`,
      e.timestamp,
      e.techniqueId,
      e.eventType,
      e.outcome,
      `"${e.detail.replace(/"/g, '""')}"`,
    ].join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}

export function ExportMenu({ events }: ExportMenuProps) {
  const handleJSON = () => {
    download("evidence-events.json", JSON.stringify(events, null, 2), "application/json");
  };
  const handleCSV = () => {
    download("evidence-events.csv", toCSV(events), "text/csv");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" aria-hidden="true" />
          Download
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleJSON} className="cursor-pointer">
          <FileJson className="w-4 h-4 mr-2" aria-hidden="true" />
          JSON (full payload)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleCSV} className="cursor-pointer">
          <FileSpreadsheet className="w-4 h-4 mr-2" aria-hidden="true" />
          CSV (spreadsheet)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
