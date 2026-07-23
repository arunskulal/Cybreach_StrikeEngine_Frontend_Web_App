// ============================================================================
// Strike Engine — App Store (Zustand)
// Manages auth session, active nav section, engagement wizard state,
// plus F1–F24 missing-feature state slices.
// ============================================================================

import { create } from "zustand";
import type {
  AuthSession,
  NavSection,
  User,
  AppNotification,
  NotificationSettings,
  ThemePreference,
  OnboardingStep,
  SystemSettings,
  SessionConfig,
  UserProfile,
} from "./types";
import {
  mockUsers,
  mockNotifications,
  mockNotificationSettings,
  mockSystemSettings,
  mockUserProfile,
} from "./mock-data";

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
  wizardVersion: number;
  openWizard: (preselectedPlaybookId?: string | null) => void;
  closeWizard: () => void;

  // Toast notifications (lightweight inline)
  toasts: { id: string; title: string; description?: string; variant: "default" | "destructive" }[];
  pushToast: (t: { title: string; description?: string; variant?: "default" | "destructive" }) => void;
  dismissToast: (id: string) => void;

  // F3: Notification Centre
  notifications: AppNotification[];
  notificationSettings: NotificationSettings;
  notificationPanelOpen: boolean;
  setNotificationPanelOpen: (open: boolean) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateNotificationSettings: (settings: NotificationSettings) => void;
  unreadNotificationCount: () => number;

  // F4: Global Search
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  // F7: Theme
  theme: ThemePreference;
  setTheme: (theme: ThemePreference) => void;

  // F8: Session Timeout
  sessionConfig: SessionConfig;
  setSessionConfig: (config: SessionConfig) => void;
  sessionExpiresAt: number | null; // epoch ms
  resetSession: () => void;

  // F9: Help Center
  helpPanelOpen: boolean;
  setHelpPanelOpen: (open: boolean) => void;

  // F13/F23: Keyboard shortcuts reference
  shortcutsOpen: boolean;
  setShortcutsOpen: (open: boolean) => void;

  // F16: Onboarding
  onboardingStep: OnboardingStep;
  setOnboardingStep: (step: OnboardingStep) => void;
  skipOnboarding: () => void;

  // Settings (extended with notification + session + theme sections)
  systemSettings: SystemSettings;
  setSystemSetting: (key: keyof SystemSettings, value: boolean) => void;

  // F2: User Profile
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;

  // F5/F20/F21: Selected engagement for detail / comparison
  comparisonOpen: boolean;
  setComparisonOpen: (open: boolean) => void;
  templatesOpen: boolean;
  setTemplatesOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Auth — mock login accepts any non-empty credentials and resolves to Admin
  session: null,
  login: (email, password) => {
    if (!email.trim() || !password.trim()) return false;
    const user: User = mockUsers.find((u) => u.role === "Admin") ?? mockUsers[0];
    const now = Date.now();
    set({
      session: { user, authenticatedAt: new Date().toISOString() },
      activeSection: "dashboard",
      sessionExpiresAt: now + get().sessionConfig.durationMinutes * 60 * 1000,
    });
    return true;
  },
  logout: () =>
    set({
      session: null,
      activeSection: "dashboard",
      sessionExpiresAt: null,
      onboardingStep: 0,
    }),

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

  // F3: Notification Centre
  notifications: mockNotifications,
  notificationSettings: mockNotificationSettings,
  notificationPanelOpen: false,
  setNotificationPanelOpen: (open) => set({ notificationPanelOpen: open }),
  markNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),
  markAllNotificationsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),
  updateNotificationSettings: (settings) => set({ notificationSettings: settings }),
  unreadNotificationCount: () => get().notifications.filter((n) => !n.read).length,

  // F4: Global Search
  searchOpen: false,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),

  // F7: Theme
  theme: "system",
  setTheme: (theme) => set({ theme }),

  // F8: Session Timeout
  sessionConfig: { durationMinutes: 60, warningMinutes: 3 },
  setSessionConfig: (config) => set({ sessionConfig: config }),
  sessionExpiresAt: null,
  resetSession: () =>
    set({ sessionExpiresAt: Date.now() + get().sessionConfig.durationMinutes * 60 * 1000 }),

  // F9: Help Center
  helpPanelOpen: false,
  setHelpPanelOpen: (open) => set({ helpPanelOpen: open }),

  // F23: Keyboard shortcuts
  shortcutsOpen: false,
  setShortcutsOpen: (open) => set({ shortcutsOpen: open }),

  // F16: Onboarding
  onboardingStep: 0,
  setOnboardingStep: (step) => set({ onboardingStep: step }),
  skipOnboarding: () => set({ onboardingStep: 0 }),

  // Settings
  systemSettings: mockSystemSettings,
  setSystemSetting: (key, value) =>
    set((s) => ({ systemSettings: { ...s.systemSettings, [key]: value } })),

  // F2: User Profile
  userProfile: mockUserProfile,
  updateUserProfile: (profile) =>
    set((s) => ({ userProfile: { ...s.userProfile, ...profile } })),

  // F17: Comparison / F21: Templates
  comparisonOpen: false,
  setComparisonOpen: (open) => set({ comparisonOpen: open }),
  templatesOpen: false,
  setTemplatesOpen: (open) => set({ templatesOpen: open }),
}));
