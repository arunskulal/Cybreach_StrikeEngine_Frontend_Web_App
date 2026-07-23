"use client";

// ============================================================================
// OfflineBanner — F24: Offline detection banner.
// Shows when the browser loses internet connection.
// ============================================================================

import { useEffect, useState } from "react";
import { WifiOff, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const updateOnline = () => setIsOffline(!navigator.onLine);
    updateOnline();
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-[var(--se-orange)]/10 flex items-center justify-center">
            <WifiOff className="w-8 h-8 text-[var(--se-orange)]" aria-hidden="true" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">You are offline</h1>
          <p className="text-sm text-muted-foreground">
            Check your connection. Strike Engine requires a live connection to operate safely.
          </p>
        </div>
        <Button onClick={() => window.location.reload()} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
          <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
          Retry
        </Button>
      </div>
    </div>
  );
}
