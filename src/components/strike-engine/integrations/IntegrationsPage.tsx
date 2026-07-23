"use client";

// ============================================================================
// IntegrationsPage — F10: Grid of integration cards (Jira, Splunk, QRadar, Azure Sentinel).
// Each card: icon, name, description, status badge, Configure button.
// ============================================================================

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2, XCircle, AlertTriangle, Settings, Link2, Unlink } from "lucide-react";
import { mockIntegrations } from "@/lib/mock-data";
import type { IntegrationConfig, IntegrationStatus } from "@/lib/types";
import { cn, seBadge, seText, formatRelativeTime } from "@/lib/se-theme";
import { useAppStore } from "@/lib/store";

const STATUS_META: Record<IntegrationStatus, { label: string; color: "green" | "grey" | "red"; Icon: React.ComponentType<{ className?: string }>; buttonLabel: string; buttonClass: string }> = {
  connected: { label: "Connected", color: "green", Icon: CheckCircle2, buttonLabel: "Configure", buttonClass: "border-border hover:bg-muted" },
  not_connected: { label: "Not Connected", color: "grey", Icon: XCircle, buttonLabel: "Connect", buttonClass: "bg-[var(--se-blue)] text-white hover:bg-[var(--se-blue)]/90" },
  error: { label: "Error", color: "red", Icon: AlertTriangle, buttonLabel: "Reconnect", buttonClass: "bg-[var(--se-red)] text-white hover:bg-[var(--se-red)]/90" },
};

export function IntegrationsPage() {
  const pushToast = useAppStore((s) => s.pushToast);
  const [configs, setConfigs] = useState<IntegrationConfig[]>(mockIntegrations);
  const [editing, setEditing] = useState<IntegrationConfig | null>(null);
  const [editFields, setEditFields] = useState<Record<string, string>>({});

  const openEdit = (cfg: IntegrationConfig) => {
    setEditing(cfg);
    const map: Record<string, string> = {};
    cfg.fields.forEach((f) => { map[f.key] = f.value.replace(/•+/g, ""); });
    setEditFields(map);
  };

  const handleSave = () => {
    if (!editing) return;
    pushToast({ title: `${editing.name} configured`, description: "Your integration settings have been saved." });
    setEditing(null);
  };

  const handleDisconnect = (cfg: IntegrationConfig) => {
    setConfigs((prev) => prev.map((c) => c.id === cfg.id ? { ...c, status: "not_connected", lastSyncAt: undefined, errorMessage: undefined } : c));
    pushToast({ title: `${cfg.name} disconnected` });
  };

  const handleConnect = (cfg: IntegrationConfig) => {
    setConfigs((prev) => prev.map((c) => c.id === cfg.id ? { ...c, status: "connected", lastSyncAt: new Date().toISOString(), errorMessage: undefined } : c));
    pushToast({ title: `${cfg.name} connected`, description: "Syncing evidence events now." });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Connect Strike Engine to your security tooling. Evidence events flow to connected integrations in real time.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {configs.map((cfg) => {
          const meta = STATUS_META[cfg.status];
          const Icon = meta.Icon;
          return (
            <Card key={cfg.id} className={cn(cfg.status === "error" && "border-l-4 border-l-[var(--se-red)]")}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <Link2 className="w-5 h-5 text-foreground" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <CardTitle className="text-base">{cfg.name}</CardTitle>
                      <span className={cn("inline-flex items-center gap-1 text-xs font-medium mt-0.5", seText[meta.color])}>
                        <Icon className="w-3 h-3" aria-hidden="true" />
                        {meta.label}
                      </span>
                    </div>
                  </div>
                </div>
                <CardDescription className="mt-2">{cfg.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {cfg.status === "error" && cfg.errorMessage && (
                  <div role="alert" className="text-xs text-[var(--se-red)] bg-[var(--se-red)]/10 border border-[var(--se-red)]/30 rounded p-2">
                    {cfg.errorMessage}
                  </div>
                )}
                {cfg.lastSyncAt && (
                  <p className="text-xs text-muted-foreground">Last sync: {formatRelativeTime(cfg.lastSyncAt)}</p>
                )}
                <div className="flex items-center gap-2">
                  {cfg.status === "connected" && (
                    <>
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => openEdit(cfg)}>
                        <Settings className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
                        Configure
                      </Button>
                      <Button variant="ghost" size="sm" className="text-[var(--se-red)]" onClick={() => handleDisconnect(cfg)}>
                        <Unlink className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
                        Disconnect
                      </Button>
                    </>
                  )}
                  {cfg.status === "not_connected" && (
                    <Button size="sm" className={cn("flex-1", meta.buttonClass)} onClick={() => openEdit(cfg)}>
                      {meta.buttonLabel}
                    </Button>
                  )}
                  {cfg.status === "error" && (
                    <Button size="sm" className={cn("flex-1", meta.buttonClass)} onClick={() => openEdit(cfg)}>
                      {meta.buttonLabel}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Configuration dialog */}
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Configure {editing?.name}</DialogTitle>
            <DialogDescription>Enter your {editing?.name} credentials. Fields marked as password are masked.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            {editing?.fields.map((f) => (
              <div key={f.key} className="space-y-1.5">
                <Label htmlFor={`cfg-${f.key}`} className="text-xs">{f.label}</Label>
                <Input
                  id={`cfg-${f.key}`}
                  type={f.type === "password" ? "password" : "text"}
                  value={editFields[f.key] ?? ""}
                  onChange={(e) => setEditFields((prev) => ({ ...prev, [f.key]: e.target.value }))}
                />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={() => { if (editing) { if (editing.status === "not_connected" || editing.status === "error") handleConnect(editing); else handleSave(); } }} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
