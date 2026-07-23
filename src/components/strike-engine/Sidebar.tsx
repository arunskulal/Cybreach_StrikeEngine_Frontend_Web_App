"use client";

// ============================================================================
// Sidebar — Left navigation containing the 8 sections required by the spec,
// plus surgical additions for F2/F9/F10/F15/F18/F19 (new nav items),
// F9 Help button, and F2 Profile avatar at the bottom.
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
  HelpCircle,
  Plug,
  Wallet,
  GitBranch,
  Scroll,
  UserCircle,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAppStore } from "@/lib/store";
import type { NavSection, UserRole } from "@/lib/types";
import { cn, initials } from "@/lib/se-theme";

interface NavItem {
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  adminOnly?: boolean;
}

const PRIMARY_NAV: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "engagements", label: "Engagements", icon: Crosshair },
  { id: "playbooks", label: "Playbooks", icon: BookOpen },
  { id: "evidence", label: "Evidence", icon: ScrollText },
  { id: "safety", label: "Safety", icon: ShieldCheck },
  { id: "reports", label: "Reports", icon: FileText },
];

const ADMIN_NAV: NavItem[] = [
  { id: "users", label: "Users", icon: UsersIcon },
  { id: "integrations", label: "Integrations", icon: Plug, adminOnly: true },
  { id: "audit-log", label: "Audit Log", icon: Scroll, adminOnly: true },
  { id: "playbook-builder", label: "Playbook Builder", icon: GitBranch },
  { id: "wallet", label: "Credit Wallet", icon: Wallet },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const activeSection = useAppStore((s) => s.activeSection);
  const setSection = useAppStore((s) => s.setSection);
  const session = useAppStore((s) => s.session);
  const setHelpPanelOpen = useAppStore((s) => s.setHelpPanelOpen);
  const userProfile = useAppStore((s) => s.userProfile);

  const role: UserRole = session?.user.role ?? "Viewer";
  const isAdmin = role === "Admin";

  const handleSelect = (id: NavSection) => {
    setSection(id);
    onCloseMobile();
  };

  const visibleAdminNav = ADMIN_NAV.filter((item) => !item.adminOnly || isAdmin);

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
            {PRIMARY_NAV.map((item) => (
              <NavRow key={item.id} item={item} active={activeSection === item.id} onSelect={handleSelect} />
            ))}
          </ul>
          {isAdmin && (
            <>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground px-3 mt-5 mb-1">Admin</p>
              <ul className="space-y-1">
                {visibleAdminNav.map((item) => (
                  <NavRow key={item.id} item={item} active={activeSection === item.id} onSelect={handleSelect} />
                ))}
              </ul>
            </>
          )}
          {!isAdmin && (
            <ul className="space-y-1 mt-5">
              {visibleAdminNav.filter((i) => !i.adminOnly).map((item) => (
                <NavRow key={item.id} item={item} active={activeSection === item.id} onSelect={handleSelect} />
              ))}
            </ul>
          )}
        </nav>

        {/* F9: Help button above footer */}
        <div className="px-3 pb-2">
          <button
            type="button"
            onClick={() => setHelpPanelOpen(true)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            aria-label="Open Help Center"
          >
            <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Help</span>
          </button>
        </div>

        {/* F2: Profile avatar (bottom-left) */}
        <div className="border-t border-sidebar-border p-3">
          <button
            type="button"
            onClick={() => handleSelect("profile")}
            className="w-full flex items-center gap-2.5 p-2 rounded-md hover:bg-sidebar-accent transition-colors"
            aria-label="Open profile"
          >
            <Avatar className="w-8 h-8 shrink-0">
              {userProfile.avatarDataUrl ? (
                <img src={userProfile.avatarDataUrl} alt="" className="w-full h-full rounded-full object-cover" />
              ) : (
                <AvatarFallback className="bg-[var(--se-blue)]/10 text-[var(--se-blue)] text-xs font-semibold">
                  {initials(userProfile.fullName)}
                </AvatarFallback>
              )}
            </Avatar>
            <div className="flex flex-col items-start leading-tight min-w-0">
              <span className="text-xs font-medium truncate">{userProfile.fullName}</span>
              <span className="text-[11px] text-muted-foreground truncate">{role}</span>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}

function NavRow({ item, active, onSelect }: { item: NavItem; active: boolean; onSelect: (id: NavSection) => void }) {
  const Icon = item.icon;
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(item.id)}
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
}
