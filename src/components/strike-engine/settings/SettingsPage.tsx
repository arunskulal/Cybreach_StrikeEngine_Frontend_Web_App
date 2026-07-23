"use client";

// ============================================================================
// SettingsPage — System-wide configuration options. Changes here affect all
// engagements.
// ============================================================================

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SystemToggle } from "./SystemToggle";
import { mockSystemSettings } from "@/lib/mock-data";
import type { SystemSettings } from "@/lib/types";
import { useAppStore } from "@/lib/store";

const TOGGLE_DEFS: Array<{
  key: keyof SystemSettings;
  label: string;
  description: string;
}> = [
  {
    key: "automaticRollbackOnAbort",
    label: "Automatic rollback on abort",
    description: "Triggers the Rollback Engine automatically when the kill switch fires.",
  },
  {
    key: "destroyOnCompletion",
    label: "Destroy on completion",
    description: "Securely wipes all credentials when an engagement ends.",
  },
  {
    key: "blastRadiusWarnings",
    label: "Blast radius warnings",
    description: "Alert when utilisation exceeds 80%.",
  },
  {
    key: "killSwitchEvents",
    label: "Kill switch events",
    description: "Alert on any abort trigger (automatic or manual).",
  },
  {
    key: "engagementCompletion",
    label: "Engagement completion",
    description: "Alert when a playbook finishes or fails.",
  },
];

export function SettingsPage() {
  const pushToast = useAppStore((s) => s.pushToast);
  const [settings, setSettings] = useState<SystemSettings>(mockSystemSettings);

  const handleChange = (key: keyof SystemSettings, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    const def = TOGGLE_DEFS.find((d) => d.key === key);
    pushToast({
      title: `${def?.label ?? "Setting"} ${value ? "enabled" : "disabled"}`,
      description: "Changes apply to all engagements system-wide.",
    });
  };

  return (
    <div className="space-y-4 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">System Settings</CardTitle>
          <CardDescription>
            System-wide configuration options. Changes here affect all engagements.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {TOGGLE_DEFS.map((def) => (
            <SystemToggle
              key={def.key}
              label={def.label}
              description={def.description}
              checked={settings[def.key]}
              onChange={(v) => handleChange(def.key, v)}
            />
          ))}
        </CardContent>
      </Card>

      {/* Color system legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Color System</CardTitle>
          <CardDescription>
            Semantic colors used across the Strike Engine dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
            <ColorLegend color="blue" label="Active / running states, primary actions, info" />
            <ColorLegend color="green" label="Completed / success / healthy states" />
            <ColorLegend color="orange" label="Warning states, approaching limits" />
            <ColorLegend color="red" label="Aborted / failed / critical alerts, kill switch" />
            <ColorLegend color="purple" label="OT-specific items" />
            <ColorLegend color="grey" label="Viewer information" />
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function ColorLegend({ color, label }: { color: "blue" | "green" | "orange" | "red" | "purple" | "grey"; label: string }) {
  const bgClass = {
    blue: "bg-[var(--se-blue)]",
    green: "bg-[var(--se-green)]",
    orange: "bg-[var(--se-orange)]",
    red: "bg-[var(--se-red)]",
    purple: "bg-[var(--se-purple)]",
    grey: "bg-[var(--se-grey)]",
  }[color];
  return (
    <li className="flex items-center gap-2.5">
      <span className={`w-4 h-4 rounded shrink-0 ${bgClass}`} aria-hidden="true" />
      <span className="text-xs text-muted-foreground">{label}</span>
    </li>
  );
}
