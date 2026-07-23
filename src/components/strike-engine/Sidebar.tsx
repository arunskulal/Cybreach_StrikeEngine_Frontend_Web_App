"use client";

// ============================================================================
// Sidebar — Left navigation containing the 8 sections required by the spec.
// Sections: Dashboard, Engagements, Playbooks, Evidence, Safety, Reports,
// Users, Settings.
// ============================================================================

import {
  LayoutDashboard,
  Crosshair,
  BookOpen,
  ScrollText,
  ShieldCheck,
  FileText,
  Users as UsersIcon,
  Settings as SettingsIcon,
  Shield,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import type { NavSection } from "@/lib/types";
import { cn } from "@/lib/se-theme";

interface NavItem {
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "engagements", label: "Engagements", icon: Crosshair },
  { id: "playbooks", label: "Playbooks", icon: BookOpen },
  { id: "evidence", label: "Evidence", icon: ScrollText },
  { id: "safety", label: "Safety", icon: ShieldCheck },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "users", label: "Users", icon: UsersIcon },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const activeSection = useAppStore((s) => s.activeSection);
  const setSection = useAppStore((s) => s.setSection);

  const handleSelect = (id: NavSection) => {
    setSection(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          aria-hidden="true"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={cn(
          "fixed md:sticky top-0 left-0 z-40 md:z-auto h-screen w-64 shrink-0 border-r border-border bg-sidebar flex flex-col transition-transform duration-200",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
        aria-label="Primary navigation"
      >
        {/* Brand */}
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-sidebar-border">
          <div className="w-9 h-9 rounded-lg bg-[var(--se-blue)] flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">Strike Engine</span>
            <span className="text-[11px] text-muted-foreground">CyBreach · POD 4</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto se-scroll px-3 py-4">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      active
                        ? "bg-[var(--se-blue)]/10 text-[var(--se-blue)]"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer status */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-[var(--se-green)] animate-pulse" aria-hidden="true" />
            <span>All systems operational</span>
          </div>
        </div>
      </aside>
    </>
  );
}
