"use client";

// ============================================================================
// GlobalSearch — F4: Full-screen search overlay (Ctrl+K).
// Searches engagements, playbooks, MITRE techniques, evidence, users, reports, alerts.
// 300ms debounce, grouped results, max 3 per group with "See all" link.
// ============================================================================

import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Search, X, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/lib/store";
import { mockEngagements, mockPlaybooks, mockEvidenceEvents, mockUsers, mockReports, mockSafetyAlerts } from "@/lib/mock-data";
import type { SearchResult, SearchCategory } from "@/lib/types";
import { cn, seBadge, seText } from "@/lib/se-theme";

// Static MITRE technique catalogue for searching
const MITRE_TECHNIQUES = [
  { id: "T1566", name: "Phishing", tactic: "Initial Access" },
  { id: "T1566.001", name: "Spearphishing Attachment", tactic: "Initial Access" },
  { id: "T1078", name: "Valid Accounts", tactic: "Defense Evasion / Persistence / Privilege Escalation / Initial Access" },
  { id: "T1195", name: "Supply Chain Compromise", tactic: "Initial Access" },
  { id: "T1195.002", name: "Compromise Software Supply Chain", tactic: "Initial Access" },
  { id: "T1021", name: "Remote Services", tactic: "Lateral Movement" },
  { id: "T1486", name: "Data Encrypted for Impact", tactic: "Impact" },
  { id: "T1490", name: "Inhibit System Recovery", tactic: "Impact" },
  { id: "T1111", name: "Two-Factor Authentication Interception", tactic: "Credential Access" },
  { id: "T1621", name: "Multi-Factor Authentication Request Generation", tactic: "Credential Access" },
  { id: "T0817", name: "Drive-by Compromise", tactic: "Execution (OT)" },
  { id: "T0859", name: "Valid Accounts (OT)", tactic: "Defense Evasion (OT)" },
  { id: "T0890", name: "Exploit for Default Credentials (OT)", tactic: "Execution (OT)" },
  { id: "T1087", name: "Account Discovery", tactic: "Discovery" },
  { id: "T1059", name: "Command and Scripting Interpreter", tactic: "Execution" },
];

const CATEGORY_LABELS: Record<SearchCategory, string> = {
  engagements: "Engagements",
  playbooks: "Playbooks",
  mitre_techniques: "MITRE Techniques",
  evidence_events: "Evidence Events",
  users: "Users",
  reports: "Reports",
  alerts: "Alerts",
};

export function GlobalSearch() {
  const open = useAppStore((s) => s.searchOpen);
  const closeSearch = useAppStore((s) => s.closeSearch);
  const setSection = useAppStore((s) => s.setSection);
  const session = useAppStore((s) => s.session);
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus the input when the dialog opens. Using requestAnimationFrame
  // avoids calling setState synchronously inside an effect body.
  useEffect(() => {
    if (open) {
      const raf = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(raf);
    }
  }, [open]);

  // 300ms debounce per spec
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 300);
    return () => clearTimeout(t);
  }, [query]);

  const results = useMemo<{ category: SearchCategory; items: SearchResult[] }[]>(() => {
    const q = debounced.trim().toLowerCase();
    if (!q) return [];

    const groups: { category: SearchCategory; items: SearchResult[] }[] = [];

    // Engagements
    const eng = mockEngagements
      .filter((e) => e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || e.playbookName.toLowerCase().includes(q))
      .slice(0, 3)
      .map<SearchResult>((e) => ({
        category: "engagements",
        id: e.id,
        title: e.name,
        subtitle: `${e.id} · ${e.playbookName} · Started ${new Date(e.startedAt).toLocaleDateString()}`,
        badge: e.status,
        badgeColor: e.status === "Running" ? "blue" : e.status === "Completed" ? "green" : e.status === "Aborted" ? "red" : "grey",
      }));
    if (eng.length) groups.push({ category: "engagements", items: eng });

    // Playbooks
    const pb = mockPlaybooks
      .filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
      .slice(0, 3)
      .map<SearchResult>((p) => ({
        category: "playbooks",
        id: p.id,
        title: p.name,
        subtitle: `${p.id} · ${p.mitreTags.length} MITRE techniques`,
      }));
    if (pb.length) groups.push({ category: "playbooks", items: pb });

    // MITRE Techniques
    const mit = MITRE_TECHNIQUES.filter((t) => t.id.toLowerCase().includes(q) || t.name.toLowerCase().includes(q))
      .slice(0, 3)
      .map<SearchResult>((t) => ({
        category: "mitre_techniques",
        id: t.id,
        title: `${t.id} — ${t.name}`,
        subtitle: `Tactic: ${t.tactic}`,
      }));
    if (mit.length) groups.push({ category: "mitre_techniques", items: mit });

    // Evidence Events
    const ev = mockEvidenceEvents
      .filter((e) => e.techniqueId.toLowerCase().includes(q) || e.detail.toLowerCase().includes(q) || e.engagementName.toLowerCase().includes(q))
      .slice(0, 3)
      .map<SearchResult>((e) => ({
        category: "evidence_events",
        id: e.id,
        title: `${e.techniqueId} · ${e.detail.slice(0, 50)}${e.detail.length > 50 ? "…" : ""}`,
        subtitle: `${e.engagementName} · ${new Date(e.timestamp).toLocaleString()}`,
        badge: e.outcome,
        badgeColor: e.outcome === "Success" ? "green" : e.outcome === "Partial" ? "orange" : "red",
      }));
    if (ev.length) groups.push({ category: "evidence_events", items: ev });

    // Users (Admin only per spec)
    if (session?.user.role === "Admin") {
      const us = mockUsers
        .filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
        .slice(0, 3)
        .map<SearchResult>((u) => ({
          category: "users",
          id: u.id,
          title: u.name,
          subtitle: u.email,
          badge: u.role,
          badgeColor: u.role === "Admin" ? "blue" : u.role === "Analyst" ? "green" : "grey",
        }));
      if (us.length) groups.push({ category: "users", items: us });
    }

    // Reports
    const rep = mockReports
      .filter((r) => r.name.toLowerCase().includes(q) || r.engagementId.toLowerCase().includes(q))
      .slice(0, 3)
      .map<SearchResult>((r) => ({
        category: "reports",
        id: r.id,
        title: r.name,
        subtitle: `${r.engagementId} · ${new Date(r.dateGenerated).toLocaleDateString()}`,
        badge: r.reportType,
        badgeColor: r.reportType === "Compliance + Evidence" ? "blue" : r.reportType === "Executive" ? "green" : r.reportType === "Technical" ? "orange" : "purple",
      }));
    if (rep.length) groups.push({ category: "reports", items: rep });

    // Alerts
    const al = mockSafetyAlerts
      .filter((a) => a.issue.toLowerCase().includes(q) || a.engagementName.toLowerCase().includes(q))
      .slice(0, 3)
      .map<SearchResult>((a) => ({
        category: "alerts",
        id: a.id,
        title: `${a.severity} — ${a.engagementName}`,
        subtitle: `${a.issue} · ${new Date(a.triggeredAt).toLocaleString()}`,
        badge: a.status,
        badgeColor: a.status === "Active" ? "blue" : "green",
      }));
    if (al.length) groups.push({ category: "alerts", items: al });

    return groups;
  }, [debounced, session]);

  const handleResultClick = (r: SearchResult) => {
    closeSearch();
    const navMap: Record<SearchCategory, Parameters<typeof setSection>[0]> = {
      engagements: "engagements",
      playbooks: "playbooks",
      mitre_techniques: "evidence",
      evidence_events: "evidence",
      users: "users",
      reports: "reports",
      alerts: "safety",
    };
    setSection(navMap[r.category]);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          setQuery("");
          setDebounced("");
          closeSearch();
        }
      }}
    >
      <DialogContent className="max-w-2xl p-0 gap-0 overflow-hidden" aria-label="Global search">
        <DialogTitle className="sr-only">Global Search</DialogTitle>
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <Search className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search engagements, playbooks, evidence…"
            className="border-0 shadow-none focus-visible:ring-0 px-0 h-8"
            aria-label="Search query"
          />
          <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted text-[10px] font-mono text-muted-foreground">Esc</kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto se-scroll">
          {debounced.trim() === "" && (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              Start typing to search across the entire platform.
            </div>
          )}

          {debounced.trim() !== "" && results.length === 0 && (
            <div className="px-4 py-8 text-center">
              <p className="text-sm font-medium">No results for &quot;{debounced}&quot;</p>
              <p className="text-xs text-muted-foreground mt-1">Try searching for an engagement ID, playbook name or MITRE technique</p>
            </div>
          )}

          {results.map((group) => (
            <div key={group.category} className="py-2">
              <div className="px-4 py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {CATEGORY_LABELS[group.category]}
              </div>
              <ul>
                {group.items.map((r) => (
                  <li key={`${r.category}-${r.id}`}>
                    <button
                      type="button"
                      onClick={() => handleResultClick(r)}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-muted/50 text-left transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{r.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{r.subtitle}</p>
                      </div>
                      {r.badge && r.badgeColor && (
                        <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded border shrink-0", seBadge[r.badgeColor], seText[r.badgeColor])}>
                          {r.badge}
                        </span>
                      )}
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
