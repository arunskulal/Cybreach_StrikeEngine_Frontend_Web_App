"use client";

// ============================================================================
// PlaybookBuilderPage — F18: Basic playbook builder.
// Visualize stage DAG, clone existing playbook, submit for review.
// ============================================================================

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GitBranch, Copy, Send, Plus, ArrowRight } from "lucide-react";
import { mockPlaybooks, mockCustomPlaybooks } from "@/lib/mock-data";
import type { CustomPlaybook } from "@/lib/types";
import { cn, seBadge, seText, formatDateTime } from "@/lib/se-theme";
import { useAppStore } from "@/lib/store";

export function PlaybookBuilderPage() {
  const pushToast = useAppStore((s) => s.pushToast);
  const [customPbs, setCustomPbs] = useState<CustomPlaybook[]>(mockCustomPlaybooks);
  const [cloneSource, setCloneSource] = useState("");
  const [newName, setNewName] = useState("");

  const handleClone = () => {
    if (!cloneSource || !newName.trim()) return;
    const base = mockPlaybooks.find((p) => p.id === cloneSource);
    if (!base) return;
    const newPb: CustomPlaybook = {
      id: `cp-${Date.now()}`,
      name: newName,
      basePlaybookId: base.id,
      status: "draft",
      createdAt: new Date().toISOString(),
      stages: base.stages.map((s, i) => ({
        id: `n${i + 1}`,
        index: s.index,
        name: s.name,
        mitreTechnique: s.mitreTechnique,
        dependsOn: i > 0 ? [`n${i}`] : [],
      })),
    };
    setCustomPbs((prev) => [newPb, ...prev]);
    pushToast({ title: "Playbook cloned", description: `${newName} created from ${base.id}.` });
    setCloneSource("");
    setNewName("");
  };

  const handleSubmitForReview = (id: string) => {
    setCustomPbs((prev) => prev.map((p) => p.id === id ? { ...p, status: "pending_approval" } : p));
    pushToast({ title: "Submitted for review", description: "Your custom playbook is now in Pending Approval state." });
  };

  return (
    <div className="space-y-6">
      {/* Clone section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Copy className="w-4 h-4" aria-hidden="true" />
            Clone a Playbook
          </CardTitle>
          <CardDescription>Start from a global playbook and customise it for your organisation.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div className="space-y-1.5">
            <label className="text-xs font-medium">Source playbook</label>
            <Select value={cloneSource} onValueChange={setCloneSource}>
              <SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger>
              <SelectContent>
                {mockPlaybooks.map((p) => <SelectItem key={p.id} value={p.id}>{p.id} — {p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium">New playbook name</label>
            <input
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Monthly Ransomware + OT Check"
            />
          </div>
          <Button onClick={handleClone} disabled={!cloneSource || !newName.trim()} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
            <Plus className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
            Clone playbook
          </Button>
        </CardContent>
      </Card>

      {/* Custom playbooks list with DAG visualization */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold">Your Custom Playbooks</h2>
        {customPbs.length === 0 && (
          <p className="text-sm text-muted-foreground">No custom playbooks yet. Clone one above to get started.</p>
        )}
        {customPbs.map((pb) => (
          <Card key={pb.id}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <GitBranch className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                    {pb.name}
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Cloned from {pb.basePlaybookId} · Created {formatDateTime(pb.createdAt)}
                  </CardDescription>
                </div>
                <Badge className={cn(seBadge[pb.status === "approved" ? "green" : pb.status === "pending_approval" ? "orange" : "grey"], seText[pb.status === "approved" ? "green" : pb.status === "pending_approval" ? "orange" : "grey"], "border")}>
                  {pb.status === "approved" ? "Approved" : pb.status === "pending_approval" ? "Pending Approval" : "Draft"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* DAG visualization */}
              <div className="overflow-x-auto se-scroll pb-2">
                <div className="flex items-center gap-2 min-w-max">
                  {pb.stages.map((stage, i) => (
                    <div key={stage.id} className="flex items-center gap-2">
                      <div className="rounded-lg border border-border p-3 min-w-[160px]">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="w-5 h-5 rounded-full bg-muted text-[10px] font-semibold flex items-center justify-center">{stage.index}</span>
                          <span className="text-xs font-medium truncate">{stage.name}</span>
                        </div>
                        <code className="text-[10px] font-mono text-muted-foreground">{stage.mitreTechnique}</code>
                        {stage.dependsOn.length > 0 && (
                          <p className="text-[10px] text-muted-foreground mt-1">depends on: {stage.dependsOn.join(", ")}</p>
                        )}
                      </div>
                      {i < pb.stages.length - 1 && <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />}
                    </div>
                  ))}
                </div>
              </div>
              {pb.status === "draft" && (
                <Button size="sm" variant="outline" onClick={() => handleSubmitForReview(pb.id)}>
                  <Send className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
                  Submit for review
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
