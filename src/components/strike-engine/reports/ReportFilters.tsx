"use client";

// ============================================================================
// ReportFilters — Filter reports by date range, engagement name, playbook
// type, or report type.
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
import type { ReportType } from "@/lib/types";

export interface ReportFilterState {
  dateFrom: string;
  dateTo: string;
  engagementSearch: string;
  reportType: ReportType | "all";
}

interface ReportFiltersProps {
  value: ReportFilterState;
  onChange: (next: ReportFilterState) => void;
}

export function ReportFilters({ value, onChange }: ReportFiltersProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="space-y-1.5">
        <Label htmlFor="rep-from" className="text-xs">Date from</Label>
        <Input
          id="rep-from"
          type="date"
          value={value.dateFrom}
          onChange={(e) => onChange({ ...value, dateFrom: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="rep-to" className="text-xs">Date to</Label>
        <Input
          id="rep-to"
          type="date"
          value={value.dateTo}
          onChange={(e) => onChange({ ...value, dateTo: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="rep-eng" className="text-xs">Engagement name</Label>
        <Input
          id="rep-eng"
          placeholder="Search engagement…"
          value={value.engagementSearch}
          onChange={(e) => onChange({ ...value, engagementSearch: e.target.value })}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="rep-type" className="text-xs">Report type</Label>
        <Select
          value={value.reportType}
          onValueChange={(v) => onChange({ ...value, reportType: v as ReportFilterState["reportType"] })}
        >
          <SelectTrigger id="rep-type">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="Compliance + Evidence">Compliance + Evidence</SelectItem>
            <SelectItem value="Executive">Executive</SelectItem>
            <SelectItem value="Technical">Technical</SelectItem>
            <SelectItem value="Rollback Audit">Rollback Audit</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
