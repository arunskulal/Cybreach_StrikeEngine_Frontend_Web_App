"use client";

// ============================================================================
// TemplatesLibrary — F21: Engagement templates library.
// "Save as template" + "Launch from template" + share.
// ============================================================================

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, Share2, Calendar } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { mockEngagementTemplates } from "@/lib/mock-data";
import { cn, seBadge, seText, formatDateTime } from "@/lib/se-theme";

export function TemplatesLibrary() {
  const open = useAppStore((s) => s.templatesOpen);
  const setOpen = useAppStore((s) => s.setTemplatesOpen);
  const openWizard = useAppStore((s) => s.openWizard);
  const pushToast = useAppStore((s) => s.pushToast);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto se-scroll">
        <DialogHeader>
          <DialogTitle>Engagement Templates</DialogTitle>
          <DialogDescription>Save wizard configurations and reuse them. Shared templates are visible to all team members.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          {mockEngagementTemplates.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">No templates yet. Use &quot;Save as template&quot; on the wizard Review step.</p>
          )}
          {mockEngagementTemplates.map((tpl) => (
            <div key={tpl.id} className="rounded-lg border border-border p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{tpl.name}</span>
                    {tpl.shared && <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded border", seBadge.blue, seText.blue)}>Shared</span>}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{tpl.playbookName}</p>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Created by {tpl.createdBy} · {formatDateTime(tpl.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Button size="sm" variant="outline" onClick={() => { pushToast({ title: "Template shared", description: "Shareable link copied to clipboard." }); }}>
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                  <Button size="sm" className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white" onClick={() => { openWizard(tpl.playbookId); setOpen(false); }}>
                    <Rocket className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                    Launch
                  </Button>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-border text-[11px] text-muted-foreground font-mono">
                IP: {tpl.scope.ipRanges.join(", ")} · Domains: {tpl.scope.domains.join(", ")}
              </div>
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
