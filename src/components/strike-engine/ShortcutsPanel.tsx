"use client";

// ============================================================================
// ShortcutsPanel — F23: Keyboard shortcuts reference panel.
// Accessed by pressing "?" anywhere in the app.
// ============================================================================

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Keyboard } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { mockKeyboardShortcuts } from "@/lib/mock-data";

export function ShortcutsPanel() {
  const open = useAppStore((s) => s.shortcutsOpen);
  const setOpen = useAppStore((s) => s.setShortcutsOpen);

  const categories = ["Global", "Navigation", "Engagements"] as const;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Keyboard className="w-4 h-4" aria-hidden="true" />
            Keyboard Shortcuts
          </DialogTitle>
          <DialogDescription>
            Use these shortcuts to navigate Strike Engine faster.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {categories.map((cat) => (
            <div key={cat}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{cat}</h3>
              <dl className="space-y-1.5">
                {mockKeyboardShortcuts
                  .filter((s) => s.category === cat)
                  .map((s) => (
                    <div key={s.keys} className="flex items-center justify-between gap-3">
                      <dt className="text-sm text-muted-foreground">{s.description}</dt>
                      <dd>
                        <kbd className="px-2 py-0.5 rounded border border-border bg-muted text-xs font-mono">
                          {s.keys}
                        </kbd>
                      </dd>
                    </div>
                  ))}
              </dl>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
