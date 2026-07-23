"use client";

// ============================================================================
// SettingsPage — System-wide configuration options. Changes here affect all
// engagements.
//
// SURGICAL ADDITIONS (F1–F24):
//   - F7: "Appearance" section at the very top (ThemeSelector)
//   - F3: "Notifications" section (per-type On/Off toggle + delivery option)
//   - F8: "Security" section (session duration configuration)
// ============================================================================

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SystemToggle } from "./SystemToggle";
import { ThemeSelector } from "../ThemeSelector";
import { mockSystemSettings, mockNotificationSettings } from "@/lib/mock-data";
import type { SystemSettings, NotificationType, NotificationDelivery, NotificationSettings } from "@/lib/types";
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

const NOTIFICATION_TYPES: { type: NotificationType; label: string }[] = [
  { type: "critical_alert", label: "Critical Alert" },
  { type: "warning", label: "Warning" },
  { type: "engagement_completed", label: "Engagement Completed" },
  { type: "engagement_failed", label: "Engagement Failed" },
  { type: "credits_low", label: "Credits Low" },
  { type: "rollback_complete", label: "Rollback Complete" },
  { type: "kill_switch_triggered", label: "Kill Switch Triggered" },
  { type: "scope_drift", label: "Scope Drift Detected" },
];

export function SettingsPage() {
  const pushToast = useAppStore((s) => s.pushToast);
  const [settings, setSettings] = useState<SystemSettings>(mockSystemSettings);
  const [notifSettings, setNotifSettings] = useState<NotificationSettings>(mockNotificationSettings);
  const [sessionDuration, setSessionDuration] = useState(60);

  const handleChange = (key: keyof SystemSettings, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    const def = TOGGLE_DEFS.find((d) => d.key === key);
    pushToast({
      title: `${def?.label ?? "Setting"} ${value ? "enabled" : "disabled"}`,
      description: "Changes apply to all engagements system-wide.",
    });
  };

  const handleNotifToggle = (type: NotificationType, enabled: boolean) => {
    setNotifSettings((prev) => ({ ...prev, [type]: { ...prev[type], enabled } }));
  };

  const handleNotifDelivery = (type: NotificationType, delivery: NotificationDelivery) => {
    setNotifSettings((prev) => ({ ...prev, [type]: { ...prev[type], delivery } }));
  };

  const handleSaveSession = () => {
    pushToast({ title: "Session duration saved", description: `Sessions will expire after ${sessionDuration} minutes of inactivity.` });
  };

  return (
    <div className="space-y-4 max-w-3xl">
      {/* F7: Appearance section (at the very top, before Execution Settings) */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Appearance</CardTitle>
          <CardDescription>
            Choose how Strike Engine looks. Takes effect immediately — no save button needed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ThemeSelector />
        </CardContent>
      </Card>

      {/* Execution Settings (existing) */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Execution Settings</CardTitle>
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

      {/* F3: Notifications section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notifications</CardTitle>
          <CardDescription>
            Configure which notifications you receive and how they are delivered.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-[1fr_auto_auto] gap-3 px-3 pb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground border-b border-border">
            <span>Notification Type</span>
            <span className="w-16 text-center">On/Off</span>
            <span className="w-32 text-center">Delivery</span>
          </div>
          {NOTIFICATION_TYPES.map(({ type, label }) => {
            const cfg = notifSettings[type] ?? { enabled: true, delivery: "in_app" as NotificationDelivery };
            return (
              <div key={type} className="grid grid-cols-[1fr_auto_auto] gap-3 items-center px-3 py-2 rounded-md hover:bg-muted/40">
                <span className="text-sm">{label}</span>
                <div className="w-16 flex justify-center">
                  <Switch checked={cfg.enabled} onCheckedChange={(v) => handleNotifToggle(type, v)} aria-label={`${label} enabled`} />
                </div>
                <div className="w-32">
                  <Select value={cfg.delivery} onValueChange={(v) => handleNotifDelivery(type, v as NotificationDelivery)} disabled={!cfg.enabled}>
                    <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="in_app">In-App</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* F8: Security section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Security</CardTitle>
          <CardDescription>
            Session timeout configuration. The warning banner appears 3 minutes before expiry.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-end gap-3">
          <div className="space-y-1.5 w-40">
            <Label htmlFor="session-duration" className="text-xs">Session duration (minutes)</Label>
            <Input id="session-duration" type="number" min={5} value={sessionDuration} onChange={(e) => setSessionDuration(Number(e.target.value))} />
          </div>
          <Button onClick={handleSaveSession} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
            Save
          </Button>
        </CardContent>
      </Card>

      {/* Color system legend (existing) */}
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
