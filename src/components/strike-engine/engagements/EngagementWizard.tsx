"use client";

// ============================================================================
// EngagementWizard — 5-step modal wizard for launching a new engagement.
// Steps:
//   1. Name your engagement
//   2. Select a Playbook (with descriptions)
//   3. Define Scope (IP range, Domain Names)
//   4. Safety configuration (OT observe-only toggle, kill switch must be healthy)
//   5. Review and launch (summary + estimated credit cost; "Launch Engagement")
// ============================================================================

import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Check, ChevronLeft, ChevronRight, Rocket, AlertTriangle } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { mockPlaybooks } from "@/lib/mock-data";
import { cn, seBadge } from "@/lib/se-theme";

const STEPS = [
  "Name your engagement",
  "Select a Playbook",
  "Define Scope",
  "Safety configuration",
  "Review and launch",
] as const;

interface WizardState {
  name: string;
  playbookId: string;
  ipRanges: string;
  domains: string;
  otObserveOnly: boolean;
  killSwitchConfirmed: boolean;
  scheduledFor: string; // F20: empty string = launch now, otherwise ISO datetime-local
  saveAsTemplate: boolean; // F21: save this config as a reusable template
  templateName: string; // F21: name for the saved template
}

const INITIAL: WizardState = {
  name: "",
  playbookId: "",
  ipRanges: "",
  domains: "",
  otObserveOnly: true,
  killSwitchConfirmed: false,
  scheduledFor: "",
  saveAsTemplate: false,
  templateName: "",
};

export function EngagementWizard() {
  const open = useAppStore((s) => s.wizardOpen);
  const preselected = useAppStore((s) => s.wizardPreselectedPlaybookId);
  const closeWizard = useAppStore((s) => s.closeWizard);
  const pushToast = useAppStore((s) => s.pushToast);

  // Lazy initial state — if a playbook was preselected (e.g. opened from a
  // Playbook card), pre-fill it and jump to step 1. The parent remounts this
  // component via `key` each time the wizard opens, so this initializer runs
  // fresh on every open.
  const [step, setStep] = useState<number>(() => (preselected ? 1 : 0));
  const [state, setState] = useState<WizardState>(() =>
    preselected ? { ...INITIAL, playbookId: preselected } : INITIAL
  );

  const selectedPlaybook = useMemo(
    () => mockPlaybooks.find((p) => p.id === state.playbookId) ?? null,
    [state.playbookId]
  );

  // Per spec: "If kill switch is not healthy, the Launch button stays disabled."
  // We simulate kill-switch health as the user explicitly confirming the
  // kill-switch-is-live checkbox in step 4.
  const killSwitchHealthy = state.killSwitchConfirmed;

  const estimatedCreditCost = useMemo(() => {
    if (!selectedPlaybook) return 0;
    // AMBIGUOUS: Spec mentions "estimated credit cost" but gives no formula;
    // using a deterministic fallback based on playbook stage count + a base.
    const base = 80;
    const perStage = 60;
    return base + selectedPlaybook.stages.length * perStage;
  }, [selectedPlaybook]);

  // Step-gate validation
  const canAdvance = (() => {
    switch (step) {
      case 0:
        return state.name.trim().length > 0;
      case 1:
        return !!state.playbookId;
      case 2:
        return state.ipRanges.trim().length > 0 || state.domains.trim().length > 0;
      case 3:
        return killSwitchHealthy;
      case 4:
        return true;
      default:
        return false;
    }
  })();

  const handleLaunch = () => {
    // F20: If scheduled, show a scheduling toast instead of a launch toast.
    if (state.scheduledFor) {
      const when = new Date(state.scheduledFor).toLocaleString();
      pushToast({
        title: "Engagement scheduled",
        description: `"${state.name}" is scheduled to run at ${when}. You'll receive an email when it starts.`,
      });
    } else {
      // Per spec: "After clicking the wizard closes and the new engagement
      // appears at the top of the list with status 'Running.'"
      pushToast({
        title: "Engagement launched",
        description: `"${state.name}" is now running with ${selectedPlaybook?.name ?? "the selected playbook"}.`,
      });
    }
    // F21: Save as template if requested
    if (state.saveAsTemplate && state.templateName.trim()) {
      pushToast({
        title: "Template saved",
        description: `"${state.templateName}" is now available in the Templates library.`,
      });
    }
    closeWizard();
  };

  const handleClose = () => {
    closeWizard();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto se-scroll">
        <DialogHeader>
          <DialogTitle>New Engagement Wizard</DialogTitle>
          <DialogDescription>
            Step {step + 1} of {STEPS.length}: {STEPS[step]}
          </DialogDescription>
        </DialogHeader>

        {/* Stepper */}
        <ol className="flex items-center gap-1 mb-4" aria-label="Wizard progress">
          {STEPS.map((label, i) => {
            const done = i < step;
            const current = i === step;
            return (
              <li key={label} className="flex-1">
                <div
                  className={cn(
                    "h-1.5 rounded-full transition-colors",
                    done ? "bg-[var(--se-green)]" : current ? "bg-[var(--se-blue)]" : "bg-muted"
                  )}
                  aria-label={`Step ${i + 1}: ${label}`}
                />
              </li>
            );
          })}
        </ol>

        {/* Step content */}
        <div className="min-h-[260px]">
          {step === 0 && (
            <div className="space-y-3">
              <Label htmlFor="eng-name">Engagement name</Label>
              <Input
                id="eng-name"
                placeholder="e.g. Q3 Ransomware Drill"
                value={state.name}
                onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
                autoFocus
              />
              <p className="text-xs text-muted-foreground">
                Choose a descriptive name — it will appear at the top of the engagement list.
              </p>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-3">
              <Label>Select a global playbook</Label>
              <div className="space-y-2 max-h-72 overflow-y-auto se-scroll pr-1">
                {mockPlaybooks.map((p) => {
                  const selected = state.playbookId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setState((s) => ({ ...s, playbookId: p.id }))}
                      className={cn(
                        "w-full text-left p-3 rounded-lg border transition-colors",
                        selected
                          ? "border-[var(--se-blue)] bg-[var(--se-blue)]/5"
                          : "border-border hover:bg-muted/50"
                      )}
                      aria-pressed={selected}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-sm">{p.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{p.description}</p>
                        </div>
                        {selected && <Check className="w-4 h-4 text-[var(--se-blue)] shrink-0 mt-1" aria-hidden="true" />}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {p.mitreTags.map((t) => (
                          <span key={t} className={cn("text-[10px] px-1.5 py-0.5 rounded border", seBadge.grey)}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ip-ranges">IP ranges (one per line)</Label>
                <Textarea
                  id="ip-ranges"
                  placeholder={"10.0.0.0/24\n10.0.1.0/24"}
                  rows={3}
                  value={state.ipRanges}
                  onChange={(e) => setState((s) => ({ ...s, ipRanges: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="domains">Domain names (one per line)</Label>
                <Textarea
                  id="domains"
                  placeholder={"corp.cybreach.io\nmail.cybreach.io"}
                  rows={3}
                  value={state.domains}
                  onChange={(e) => setState((s) => ({ ...s, domains: e.target.value }))}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Define the authorized scope. Any target outside this scope is blocked by the safety engine.
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4 p-3 rounded-lg border border-border">
                <div className="flex-1">
                  <p className="text-sm font-medium">OT observe-only mode</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    When enabled, no write operations may reach OT/ICS assets.
                  </p>
                </div>
                <Switch
                  checked={state.otObserveOnly}
                  onCheckedChange={(v) => setState((s) => ({ ...s, otObserveOnly: v }))}
                  aria-label="Toggle OT observe-only mode"
                />
              </div>

              <div className={cn(
                "flex items-start justify-between gap-4 p-3 rounded-lg border",
                killSwitchHealthy ? "border-[var(--se-green)]/40 bg-[var(--se-green)]/5" : "border-border"
              )}>
                <div className="flex-1">
                  <p className="text-sm font-medium">Confirm kill switch is live</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Required before launch. The Launch button stays disabled until this is confirmed.
                  </p>
                </div>
                <Switch
                  checked={state.killSwitchConfirmed}
                  onCheckedChange={(v) => setState((s) => ({ ...s, killSwitchConfirmed: v }))}
                  aria-label="Confirm kill switch is live"
                />
              </div>

              {!killSwitchHealthy && (
                <div className="flex items-center gap-2 text-xs text-[var(--se-orange)]">
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  Kill switch must be confirmed as live before launching.
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold">Summary</h3>
              <dl className="rounded-lg border border-border divide-y divide-border text-sm">
                <SummaryRow label="Name" value={state.name || "—"} />
                <SummaryRow label="Playbook" value={selectedPlaybook ? `${selectedPlaybook.id} — ${selectedPlaybook.name}` : "—"} />
                <SummaryRow label="IP ranges" value={state.ipRanges.trim() ? state.ipRanges.trim().replace(/\n/g, ", ") : "—"} />
                <SummaryRow label="Domains" value={state.domains.trim() ? state.domains.trim().replace(/\n/g, ", ") : "—"} />
                <SummaryRow label="OT observe-only" value={state.otObserveOnly ? "Enabled" : "Disabled"} />
                <SummaryRow label="Kill switch" value={killSwitchHealthy ? "Confirmed live" : "Not confirmed"} />
                <SummaryRow
                  label="Estimated credit cost"
                  value={
                    <span className="font-semibold tabular-nums">{estimatedCreditCost} credits</span>
                  }
                />
              </dl>

              {/* F20: Scheduling option on the Review & Launch step */}
              <div className="rounded-lg border border-border p-3 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">Schedule for later</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Leave empty to launch immediately. Scheduled engagements run at off-peak hours.</p>
                  </div>
                  <Switch
                    checked={state.scheduledFor !== ""}
                    onCheckedChange={(v) => setState((s) => ({ ...s, scheduledFor: v ? new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16) : "" }))}
                    aria-label="Toggle scheduling"
                  />
                </div>
                {state.scheduledFor !== "" && (
                  <div className="space-y-1.5">
                    <Label htmlFor="sched-time" className="text-xs">Date &amp; time</Label>
                    <Input
                      id="sched-time"
                      type="datetime-local"
                      value={state.scheduledFor}
                      onChange={(e) => setState((s) => ({ ...s, scheduledFor: e.target.value }))}
                    />
                  </div>
                )}
              </div>

              {/* F21: Save as template option on the Review & Launch step */}
              <div className="rounded-lg border border-border p-3 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">Save as template</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Reuse this configuration for future engagements.</p>
                  </div>
                  <Switch
                    checked={state.saveAsTemplate}
                    onCheckedChange={(v) => setState((s) => ({ ...s, saveAsTemplate: v }))}
                    aria-label="Toggle save as template"
                  />
                </div>
                {state.saveAsTemplate && (
                  <div className="space-y-1.5">
                    <Label htmlFor="tpl-name" className="text-xs">Template name</Label>
                    <Input
                      id="tpl-name"
                      placeholder="e.g. Monthly Ransomware Drill"
                      value={state.templateName}
                      onChange={(e) => setState((s) => ({ ...s, templateName: e.target.value }))}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <DialogFooter className="flex items-center justify-between gap-2">
          <Button variant="ghost" onClick={handleClose}>
            Cancel
          </Button>
          <div className="flex items-center gap-2">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
                <ChevronLeft className="w-4 h-4 mr-1" aria-hidden="true" />
                Back
              </Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canAdvance}
                className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" aria-hidden="true" />
              </Button>
            ) : (
              <Button
                onClick={handleLaunch}
                disabled={!killSwitchHealthy}
                className="bg-[var(--se-green)] hover:bg-[var(--se-green)]/90 text-white"
              >
                <Rocket className="w-4 h-4 mr-1" aria-hidden="true" />
                Launch Engagement
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SummaryRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-3 py-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-right">{value}</dd>
    </div>
  );
}
