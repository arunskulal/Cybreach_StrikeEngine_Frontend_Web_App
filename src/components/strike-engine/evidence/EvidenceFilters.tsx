"use client";

// ============================================================================
// EvidenceFilters — Filters for the event log:
//   - Engagement (select one or all)
//   - Date range (from / to)
//   - Technique ID (search by MITRE ID)
//   - Outcome (Success / Partial / Blocked)
//   - Event type (technique_execution / safety_check / rollback / credential_rotation)
// ============================================================================

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { EvidenceOutcome, EvidenceEventType } from "@/lib/types";

export interface EvidenceFilterState {
  engagementId: string; // "all" or engagement id
  dateFrom: string; // yyyy-mm-dd
  dateTo: string;
  techniqueId: string;
  outcome: EvidenceOutcome | "all";
  eventType: EvidenceEventType | "all";
}

interface EvidenceFiltersProps {
  value: EvidenceFilterState;
  onChange: (next: EvidenceFilterState) => void;
  engagementOptions: { id: string; name: string }[];
}

export function EvidenceFilters({ value, onChange, engagementOptions }: EvidenceFiltersProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
      <div className="space-y-1.5">
        <Label htmlFor="ev-eng" className="text-xs">Engagement</Label>
        <Select
          value={value.engagementId}
          onValueChange={(v) => onChange({ ...value, engagementId: v })}
        >
          <SelectTrigger id="ev-eng">
            <SelectValue placeholder="All engagements" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All engagements</SelectItem>
            {engagementOptions.map((e) => (
              <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="ev-from" className="text-xs">Date from</Label>
        <Input
          id="ev-from"
          type="date"
          value={value.dateFrom}
          onChange={(e) => onChange({ ...value, dateFrom: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="ev-to" className="text-xs">Date to</Label>
        <Input
          id="ev-to"
          type="date"
          value={value.dateTo}
          onChange={(e) => onChange({ ...value, dateTo: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="ev-tech" className="text-xs">Technique ID</Label>
        <Input
          id="ev-tech"
          placeholder="e.g. T1486"
          value={value.techniqueId}
          onChange={(e) => onChange({ ...value, techniqueId: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="ev-outcome" className="text-xs">Outcome</Label>
        <Select
          value={value.outcome}
          onValueChange={(v) => onChange({ ...value, outcome: v as EvidenceFilterState["outcome"] })}
        >
          <SelectTrigger id="ev-outcome">
            <SelectValue placeholder="All outcomes" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All outcomes</SelectItem>
            <SelectItem value="Success">Success</SelectItem>
            <SelectItem value="Partial">Partial</SelectItem>
            <SelectItem value="Blocked">Blocked</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5 lg:col-span-2 xl:col-span-1">
        <Label htmlFor="ev-type" className="text-xs">Event type</Label>
        <Select
          value={value.eventType}
          onValueChange={(v) => onChange({ ...value, eventType: v as EvidenceFilterState["eventType"] })}
        >
          <SelectTrigger id="ev-type">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="technique_execution">Technique execution</SelectItem>
            <SelectItem value="safety_check">Safety check</SelectItem>
            <SelectItem value="rollback">Rollback</SelectItem>
            <SelectItem value="credential_rotation">Credential rotation</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
