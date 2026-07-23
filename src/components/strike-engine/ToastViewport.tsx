"use client";

// ============================================================================
// ToastViewport — Renders toasts from the app store.
// Lightweight inline implementation (avoids pulling the radix toast portal
// across section remounts).
// ============================================================================

import { X, CheckCircle2, AlertTriangle } from "lucide-react";
import { useAppStore } from "@/lib/store";

export function ToastViewport() {
  const toasts = useAppStore((s) => s.toasts);
  const dismiss = useAppStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)]"
      role="region"
      aria-label="Notifications"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const isError = t.variant === "destructive";
        return (
          <div
            key={t.id}
            className={`flex items-start gap-3 rounded-lg border p-3 shadow-md bg-card ${
              isError
                ? "border-[var(--se-red)]/40"
                : "border-[var(--se-green)]/40"
            }`}
            role="status"
          >
            {isError ? (
              <AlertTriangle className="w-5 h-5 text-[var(--se-red)] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-[var(--se-green)] shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-tight">{t.title}</p>
              {t.description && (
                <p className="text-xs text-muted-foreground mt-0.5">{t.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="text-muted-foreground hover:text-foreground shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
