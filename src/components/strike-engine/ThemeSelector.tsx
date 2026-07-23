"use client";

// ============================================================================
// ThemeSelector — F7: Three-option theme selector (Light / Dark / System).
// Uses next-themes. Each option is a card with preview thumbnail.
// ============================================================================

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/se-theme";

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  const options: { value: "light" | "dark" | "system"; label: string; icon: React.ComponentType<{ className?: string }>; bg: string; fg: string }[] = [
    { value: "light", label: "Light", icon: Sun, bg: "bg-white", fg: "text-slate-900" },
    { value: "dark", label: "Dark", icon: Moon, bg: "bg-slate-900", fg: "text-slate-100" },
    { value: "system", label: "System", icon: Monitor, bg: "bg-gradient-to-br from-white to-slate-900", fg: "text-slate-700" },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = theme === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setTheme(opt.value)}
            aria-pressed={active}
            className={cn(
              "rounded-lg border-2 p-3 flex flex-col items-center gap-2 transition-all",
              active ? "border-[var(--se-blue)] bg-[var(--se-blue)]/5" : "border-border hover:border-foreground/30"
            )}
          >
            <div className={cn("w-full h-14 rounded-md border border-border flex items-center justify-center", opt.bg)}>
              <Icon className={cn("w-5 h-5", opt.fg)} aria-hidden="true" />
            </div>
            <span className={cn("text-xs font-medium", active && "text-[var(--se-blue)]")}>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
