"use client";

// ============================================================================
// Topbar — Sticky header with mobile menu trigger, section title, user info.
// ============================================================================

import { Menu, LogOut, ChevronDown } from "lucide-react";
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

const SECTION_TITLES: Record<NavSection, string> = {
  dashboard: "Dashboard Overview",
  engagements: "Engagements",
  playbooks: "Playbooks",
  evidence: "Evidence",
  safety: "Safety",
  reports: "Reports",
  users: "Users",
  settings: "Settings",
};

interface TopbarProps {
  onOpenMobile: () => void;
}

export function Topbar({ onOpenMobile }: TopbarProps) {
  const session = useAppStore((s) => s.session);
  const activeSection = useAppStore((s) => s.activeSection);
  const logout = useAppStore((s) => s.logout);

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
