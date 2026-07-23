"use client";

// ============================================================================
// LoginPage — First screen shown when the web app is opened.
// Per spec: "When a user opens the web application, the Login page should be
// displayed first. After successful authentication, the user should be
// redirected to the main Dashboard Overview page."
//
// F1 SURGICAL ADDITION: "Forgot your password?" link below the Password field
// and above the Sign In button. Clicking it shows the 3-step ForgotPasswordFlow.
// ============================================================================

import { useState } from "react";
import { Shield, Lock, Mail, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/lib/store";
import { ForgotPasswordFlow } from "./ForgotPasswordFlow";

export function LoginPage() {
  const login = useAppStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // F1: Forgot password flow toggle
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password.trim()) {
      setError("Both email and password are required.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      const ok = login(email, password);
      if (!ok) {
        setError("Authentication failed. Please check your credentials.");
      }
      setSubmitting(false);
    }, 400);
  };

  // F1: Render the forgot password flow when toggled
  if (showForgotPassword) {
    return <ForgotPasswordFlow onBackToLogin={() => setShowForgotPassword(false)} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-xl bg-[var(--se-blue)] flex items-center justify-center shadow-lg shadow-[var(--se-blue)]/20 mb-4">
            <Shield className="w-7 h-7 text-white" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Strike Engine</h1>
          <p className="text-sm text-muted-foreground mt-1">
            CyBreach — Attack Simulation Platform
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card border border-border rounded-xl shadow-sm p-6 space-y-5"
          aria-label="Login form"
        >
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@cybreach.io"
                className="pl-9"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-required="true"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="pl-9"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-required="true"
              />
            </div>
          </div>

          {/* F1: Forgot your password? link — below password field, above sign-in button.
              Right-aligned, small grey text per spec. */}
          <div className="flex justify-end -mt-2">
            <button
              type="button"
              onClick={() => setShowForgotPassword(true)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Forgot your password?
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 text-sm text-[var(--se-red)] bg-[var(--se-red)]/10 border border-[var(--se-red)]/30 rounded-md p-3"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                Authenticating…
              </>
            ) : (
              "Sign in"
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground mt-4">
            Don't have an account?{" "}

            <a href="/signup"
            className="text-blue-600 font-medium hover:underline"
            >
              Sign up

            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
