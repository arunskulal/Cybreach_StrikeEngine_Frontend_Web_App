"use client";

// ============================================================================
// Topbar — Sticky header with mobile menu trigger, section title, global
// search, notifications bell, theme toggle, and user info.
//
// SURGICAL ADDITIONS (F1–F24):
//   - F4: Global search input (Ctrl+K) — top-centre
//   - F3: Notification bell with unread badge
//   - F7: Theme quick toggle
//   - F2: "Profile" item added to user dropdown
// ============================================================================

import { Menu, LogOut, ChevronDown, Search, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppStore } from "@/lib/store";
import type { NavSection } from "@/lib/types";
import { initials } from "@/lib/se-theme";
import { NotificationCentre } from "./NotificationCentre";
import { ThemeQuickToggle } from "./ThemeQuickToggle";

const SECTION_TITLES: Record<NavSection, string> = {
  dashboard: "Dashboard Overview",
  engagements: "Engagements",
  playbooks: "Playbooks",
  evidence: "Evidence",
  safety: "Safety",
  reports: "Reports",
  users: "Users",
  settings: "Settings",
  profile: "User Profile",
  integrations: "Integrations",
  wallet: "Credit Wallet",
  "audit-log": "Audit Log",
  "playbook-builder": "Playbook Builder",
};

interface TopbarProps {
  onOpenMobile: () => void;
}

export function Topbar({ onOpenMobile }: TopbarProps) {
  const session = useAppStore((s) => s.session);
  const activeSection = useAppStore((s) => s.activeSection);
  const logout = useAppStore((s) => s.logout);
  const setSection = useAppStore((s) => s.setSection);
  const openSearch = useAppStore((s) => s.openSearch);

  if (!session) return null;
  const { user } = session;

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex items-center gap-3 px-4 md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onOpenMobile}
        aria-label="Open navigation menu"
      >
        <Menu className="w-5 h-5" aria-hidden="true" />
      </Button>

      <div className="flex-1 min-w-0">
        <h1 className="text-base md:text-lg font-semibold truncate">
          {SECTION_TITLES[activeSection]}
        </h1>
        <p className="text-xs text-muted-foreground hidden sm:block">
          Strike Engine · Breach Simulation Dashboard
        </p>
      </div>

      {/* F4: Global search bar (top-centre) */}
      <button
        type="button"
        onClick={() => openSearch()}
        className="hidden md:flex items-center gap-2 h-9 w-64 lg:w-80 rounded-md border border-border bg-muted/30 px-3 text-sm text-muted-foreground hover:bg-muted transition-colors"
        aria-label="Open global search"
      >
        <Search className="w-4 h-4" aria-hidden="true" />
        <span className="flex-1 text-left">Search engagements, playbooks, evidence…</span>
        <kbd className="px-1.5 py-0.5 rounded border border-border bg-background text-[10px] font-mono">Ctrl+K</kbd>
      </button>

      {/* F7: Theme toggle */}
      <ThemeQuickToggle />

      {/* F3: Notifications */}
      <NotificationCentre />

      {/* User menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2 px-2" aria-label="User menu">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-[var(--se-blue)]/10 text-[var(--se-blue)] text-xs font-semibold">
                {initials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="hidden md:flex flex-col items-start leading-tight">
              <span className="text-sm font-medium">{user.name}</span>
              <span className="text-[11px] text-muted-foreground">{user.role}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="flex flex-col gap-0.5">
            <span>{user.name}</span>
            <span className="text-xs font-normal text-muted-foreground">{user.email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setSection("profile")}
            className="cursor-pointer"
          >
            <UserCircle className="w-4 h-4 mr-2" aria-hidden="true" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => logout()}
            className="text-[var(--se-red)] focus:text-[var(--se-red)] cursor-pointer"
          >
            <LogOut className="w-4 h-4 mr-2" aria-hidden="true" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
