"use client";

// ============================================================================
// SessionTimeoutWarning — F8: Non-dismissible banner at bottom of screen.
// Appears 3 minutes before session expiry. Counts down. Extend / Sign out.
// Auto-logout at 0:00.
// ============================================================================

import { useEffect, useState } from "react";
import { Clock, RefreshCw, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";

export function SessionTimeoutWarning() {
  const session = useAppStore((s) => s.session);
  const expiresAt = useAppStore((s) => s.sessionExpiresAt);
  const warningMinutes = useAppStore((s) => s.sessionConfig.warningMinutes);
  const resetSession = useAppStore((s) => s.resetSession);
  const logout = useAppStore((s) => s.logout);
  const pushToast = useAppStore((s) => s.pushToast);

  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!session || !expiresAt) return null;

  const remainingMs = expiresAt - now;
  const warningMs = warningMinutes * 60 * 1000;

  // Don't show warning until within the warning window
  if (remainingMs > warningMs) return null;

  // Auto-logout at 0:00
  if (remainingMs <= 0) {
    logout();
    pushToast({ title: "Session expired", description: "Please sign in again.", variant: "destructive" });
    return null;
  }

  const totalSec = Math.max(0, Math.floor(remainingMs / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const display = `${mins}:${secs.toString().padStart(2, "0")}`;

  const handleExtend = () => {
    resetSession();
    pushToast({ title: "Session extended", description: "Your session has been renewed." });
  };

  const handleSignOut = () => {
    logout();
    pushToast({ title: "Signed out" });
  };

  return (
    <div
      role="alertdialog"
      aria-label="Session timeout warning"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-lg"
    >
      <div className="flex items-center gap-3 rounded-lg border border-[var(--se-orange)]/40 bg-card shadow-lg p-3">
        <Clock className="w-5 h-5 text-[var(--se-orange)] shrink-0" aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">
            Your session expires in <span className="tabular-nums text-[var(--se-orange)]">{display}</span>
          </p>
        </div>
        <Button size="sm" variant="outline" onClick={handleExtend} className="border-[var(--se-blue)] text-[var(--se-blue)] hover:bg-[var(--se-blue)]/5">
          <RefreshCw className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
          Extend Session
        </Button>
        <Button size="sm" variant="ghost" onClick={handleSignOut} className="text-[var(--se-red)] hover:bg-[var(--se-red)]/5">
          <LogOut className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
          Sign out
        </Button>
      </div>
    </div>
  );
}
