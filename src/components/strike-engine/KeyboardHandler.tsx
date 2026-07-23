"use client";

// ============================================================================
// KeyboardHandler — F4/F23: Global keyboard shortcut handler.
// Ctrl+K -> open global search
// ? -> open shortcuts reference
// Ctrl+N -> open new engagement wizard
// G+D/E/P/V/S -> navigate to sections
// Esc -> close any open panel
// ============================================================================

import { useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store";
import type { NavSection } from "@/lib/types";

export function KeyboardHandler() {
  const openSearch = useAppStore((s) => s.openSearch);
  const closeSearch = useAppStore((s) => s.closeSearch);
  const searchOpen = useAppStore((s) => s.searchOpen);
  const setShortcutsOpen = useAppStore((s) => s.setShortcutsOpen);
  const shortcutsOpen = useAppStore((s) => s.shortcutsOpen);
  const openWizard = useAppStore((s) => s.openWizard);
  const setSection = useAppStore((s) => s.setSection);
  const session = useAppStore((s) => s.session);

  const gPressed = useRef(false);
  const gTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!session) return;

      // Esc closes any open panel
      if (e.key === "Escape") {
        if (searchOpen) { closeSearch(); return; }
        if (shortcutsOpen) { setShortcutsOpen(false); return; }
        return;
      }

      // Ctrl+K → global search
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        openSearch();
        return;
      }

      // Ctrl+N → new engagement
      if ((e.ctrlKey || e.metaKey) && e.key === "n") {
        e.preventDefault();
        openWizard(null);
        return;
      }

      // ? → shortcuts reference (only when not typing in an input)
      const target = e.target as HTMLElement;
      const isTyping = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
      if (e.key === "?" && !isTyping) {
        e.preventDefault();
        setShortcutsOpen(true);
        return;
      }

      // G+key navigation (only when not typing)
      if (!isTyping && !e.ctrlKey && !e.metaKey) {
        if (e.key === "g") {
          gPressed.current = true;
          if (gTimer.current) clearTimeout(gTimer.current);
          gTimer.current = setTimeout(() => { gPressed.current = false; }, 800);
          return;
        }
        if (gPressed.current) {
          const map: Record<string, NavSection> = {
            d: "dashboard",
            e: "engagements",
            p: "playbooks",
            v: "evidence",
            s: "safety",
          };
          if (map[e.key]) {
            e.preventDefault();
            setSection(map[e.key]);
            gPressed.current = false;
            if (gTimer.current) clearTimeout(gTimer.current);
          }
        }
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [session, searchOpen, shortcutsOpen, openSearch, closeSearch, setShortcutsOpen, openWizard, setSection]);

  return null;
}
