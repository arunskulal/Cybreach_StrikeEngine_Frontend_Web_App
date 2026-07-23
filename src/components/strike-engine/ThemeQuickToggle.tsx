"use client";

// ============================================================================
// ThemeQuickToggle — F7: Quick theme toggle in the topbar user dropdown.
// Cycles light → dark → system.
// ============================================================================

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function ThemeQuickToggle() {
  const { theme, setTheme } = useTheme();

  const next: "light" | "dark" | "system" = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;
  const label = theme === "light" ? "Light mode" : theme === "dark" ? "Dark mode" : "System mode";

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => setTheme(next)}
            aria-label={`Switch theme. Current: ${label}`}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Theme: {label}. Click to switch to {next}.</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
