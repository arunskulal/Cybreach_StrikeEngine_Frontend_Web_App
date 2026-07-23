"use client";

// ============================================================================
// Root page — Single visible route. Shows Login first; after successful auth,
// renders the Dashboard shell.
// ============================================================================

import { useAppStore } from "@/lib/store";
import { LoginPage } from "@/components/strike-engine/LoginPage";
import { DashboardLayout } from "@/components/strike-engine/DashboardLayout";

export default function Home() {
  const session = useAppStore((s) => s.session);
  if (!session) return <LoginPage />;
  return <DashboardLayout />;
}
