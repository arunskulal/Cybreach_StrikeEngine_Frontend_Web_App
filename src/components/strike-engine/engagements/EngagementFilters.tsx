"use client";

// ============================================================================
// EngagementFilters — Search box + Status + Playbook filter dropdowns.
// Per spec: "search box and filter dropdowns for Status and Playbook."
// ============================================================================

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { EngagementStatus } from "@/lib/types";

export interface EngagementFilterState {
  search: string;
  status: EngagementStatus | "all";
  playbookId: string | "all";
}

interface EngagementFiltersProps {
  value: EngagementFilterState;
  onChange: (next: EngagementFilterState) => void;
  playbookOptions: { id: string; name: string }[];
}

export function EngagementFilters({ value, onChange, playbookOptions }: EngagementFiltersProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="space-y-1.5">
        <Label htmlFor="eng-search" className="text-xs">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
          <Input
            id="eng-search"
            placeholder="Name or ID…"
            className="pl-9"
            value={value.search}
            onChange={(e) => onChange({ ...value, search: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="eng-status" className="text-xs">Status</Label>
        <Select
          value={value.status}
          onValueChange={(v) => onChange({ ...value, status: v as EngagementFilterState["status"] })}
        >
          <SelectTrigger id="eng-status">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="Running">Running</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
            <SelectItem value="Aborted">Aborted</SelectItem>
            <SelectItem value="Paused">Paused</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="eng-playbook" className="text-xs">Playbook</Label>
        <Select
          value={value.playbookId}
          onValueChange={(v) => onChange({ ...value, playbookId: v })}
        >
          <SelectTrigger id="eng-playbook">
            <SelectValue placeholder="All playbooks" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All playbooks</SelectItem>
            {playbookOptions.map((p) => (
              <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Spacer to keep grid alignment on large screens */}
      <div className="hidden lg:block" aria-hidden="true" />
    </div>
  );
}
