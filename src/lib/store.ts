// ============================================================================
// Strike Engine — App Store (Zustand)
// Manages auth session, active nav section, and engagement wizard state.
// ============================================================================

import { create } from "zustand";
import type {
  AuthSession,
  NavSection,
  User,
} from "./types";
import { mockUsers } from "./mock-data";

interface AppState {
  // Auth
  session: AuthSession | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;

  // Navigation
  activeSection: NavSection;
  setSection: (section: NavSection) => void;

  // Engagement wizard
  wizardOpen: boolean;
  wizardPreselectedPlaybookId: string | null;
  wizardVersion: number; // bumped on each open so the wizard remounts with fresh state
  openWizard: (preselectedPlaybookId?: string | null) => void;
  closeWizard: () => void;

  // Toast notifications (lightweight inline)
  toasts: { id: string; title: string; description?: string; variant: "default" | "destructive" }[];
  pushToast: (t: { title: string; description?: string; variant?: "default" | "destructive" }) => void;
  dismissToast: (id: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Auth — mock login accepts any non-empty credentials and resolves to Admin
  session: null,
  login: (email, password) => {
    if (!email.trim() || !password.trim()) return false;
    // AMBIGUOUS: Requirement document does not specify real auth backend;
    // using fallback mock that always authenticates as the first Admin user.
    const user: User = mockUsers.find((u) => u.role === "Admin") ?? mockUsers[0];
    set({
      session: { user, authenticatedAt: new Date().toISOString() },
      activeSection: "dashboard",
    });
    return true;
  },
  logout: () => set({ session: null, activeSection: "dashboard" }),

  activeSection: "dashboard",
  setSection: (section) => set({ activeSection: section }),

  wizardOpen: false,
  wizardPreselectedPlaybookId: null,
  wizardVersion: 0,
  openWizard: (preselectedPlaybookId = null) =>
    set((s) => ({
      wizardOpen: true,
      wizardPreselectedPlaybookId: preselectedPlaybookId,
      wizardVersion: s.wizardVersion + 1,
    })),
  closeWizard: () => set({ wizardOpen: false, wizardPreselectedPlaybookId: null }),

  toasts: [],
  pushToast: (t) => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((s) => ({
      toasts: [...s.toasts, { id, variant: t.variant ?? "default", title: t.title, description: t.description }],
    }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) }));
    }, 4000);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
}));
