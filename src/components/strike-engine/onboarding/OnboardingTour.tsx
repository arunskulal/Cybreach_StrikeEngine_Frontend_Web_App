"use client";

// ============================================================================
// OnboardingTour — F16: Step-by-step walkthrough triggered on first login.
// 4 steps. "Skip tour" always visible. Progress saved to localStorage.
// ============================================================================

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useAppStore } from "@/lib/store";

const STORAGE_KEY = "strike-engine:tour-completed";

const STEPS = [
  {
    title: "Welcome to Strike Engine",
    body: "Here is your dashboard. Let us show you around.",
  },
  {
    title: "Your first engagement",
    body: "Click New Engagement to launch your first simulation.",
  },
  {
    title: "Understanding evidence",
    body: "Every action produces an evidence event. Here is what that looks like.",
  },
  {
    title: "You are ready",
    body: "Start with GLB-PHISH-004 — it is the simplest playbook to begin with.",
  },
];

export function OnboardingTour() {
  const step = useAppStore((s) => s.onboardingStep);
  const setStep = useAppStore((s) => s.setOnboardingStep);
  const skip = useAppStore((s) => s.skipOnboarding);
  const session = useAppStore((s) => s.session);

  // Trigger on first login (when localStorage has no record)
  useEffect(() => {
    if (session && !localStorage.getItem(STORAGE_KEY)) {
      setStep(1);
    }
  }, [session, setStep]);

  if (step === 0) return null;
  if (step < 1 || step > 4) return null;

  const current = STEPS[step - 1];
  const isLast = step === 4;

  const finish = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    skip();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="Onboarding tour">
      <div className="max-w-md w-full bg-card rounded-xl shadow-xl border border-border p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">Step {step} of {STEPS.length}</span>
          <button onClick={finish} className="text-muted-foreground hover:text-foreground" aria-label="Skip tour">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-1">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full ${i + 1 <= step ? "bg-[var(--se-blue)]" : "bg-muted"}`}
            />
          ))}
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold">{current.title}</h2>
          <p className="text-sm text-muted-foreground">{current.body}</p>
        </div>

        <div className="flex items-center justify-between">
          <button onClick={finish} className="text-xs text-muted-foreground hover:text-foreground">Skip tour</button>
          <div className="flex items-center gap-2">
            {step > 1 && (
              <Button variant="outline" size="sm" onClick={() => setStep((step - 1) as 1 | 2 | 3)}>
                <ArrowLeft className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                Back
              </Button>
            )}
            {isLast ? (
              <Button size="sm" onClick={finish} className="bg-[var(--se-green)] hover:bg-[var(--se-green)]/90 text-white">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                Get started
              </Button>
            ) : (
              <Button size="sm" onClick={() => setStep((step + 1) as 2 | 3 | 4)} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
                Next
                <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
