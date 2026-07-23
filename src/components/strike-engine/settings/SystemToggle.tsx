"use client";

// ============================================================================
// SystemToggle — Single row toggle for a system-wide setting.
// ============================================================================

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/se-theme";

interface SystemToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

export function SystemToggle({ label, description, checked, onChange }: SystemToggleProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4 p-4 rounded-lg border transition-colors",
        checked ? "border-[var(--se-green)]/30 bg-[var(--se-green)]/5" : "border-border"
      )}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onChange}
        aria-label={label}
      />
    </div>
  );
}
