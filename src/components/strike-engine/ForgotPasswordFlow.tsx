"use client";

// ============================================================================
// ForgotPasswordFlow — F1: 3-step forgot password flow.
// Step 1: Email verification → "Send reset link" → confirmation message
// Step 2: Create new password (with strength bar + match indicator)
// Step 3: Success screen → "Go to Sign In"
// Also handles expired link state.
// ============================================================================

import { useState } from "react";
import { Shield, ArrowLeft, Mail, Lock, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ForgotPasswordStep } from "@/lib/types";
import { cn } from "@/lib/se-theme";

interface ForgotPasswordFlowProps {
  onBackToLogin: () => void;
}

function passwordStrength(pw: string): { score: number; label: string; color: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"];
  const colors = ["var(--se-red)", "var(--se-red)", "var(--se-orange)", "var(--se-blue)", "var(--se-green)"];
  return { score, label: labels[score - 1] ?? "Very weak", color: colors[score - 1] ?? "var(--se-red)" };
}

export function ForgotPasswordFlow({ onBackToLogin }: ForgotPasswordFlowProps) {
  const [step, setStep] = useState<ForgotPasswordStep>("email");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const strength = passwordStrength(newPassword);
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;
  const canSubmitReset = newPassword.length >= 8 && passwordsMatch;

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setStep("reset");
    }, 600);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmitReset) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setStep("success");
    }, 600);
  };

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
            CyBreach — Breach Simulation Platform
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl shadow-sm p-6 space-y-5">
          {step === "email" && (
            <form onSubmit={handleSendLink} className="space-y-5" aria-label="Reset password — email step">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold">Reset your password</h2>
                <p className="text-sm text-muted-foreground">
                  Enter your registered email address and we&apos;ll send you a one-time reset link.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reset-email">Email address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                  <Input
                    id="reset-email"
                    type="email"
                    placeholder="you@cybreach.io"
                    className="pl-9"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
              </div>
              <Button type="submit" className="w-full bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white" disabled={submitting || !email.trim()}>
                {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" /> Sending…</> : "Send reset link"}
              </Button>
            </form>
          )}

          {step === "reset" && (
            <form onSubmit={handleResetPassword} className="space-y-5" aria-label="Create new password step">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold">Create new password</h2>
                <p className="text-sm text-muted-foreground">
                  Your reset link is valid for 15 minutes. Choose a strong password.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                  <Input
                    id="new-password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-9"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
                {newPassword.length > 0 && (
                  <div className="space-y-1">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className="h-1.5 flex-1 rounded-full transition-colors"
                          style={{ backgroundColor: i <= strength.score ? strength.color : "var(--muted)" }}
                        />
                      ))}
                    </div>
                    <p className="text-xs" style={{ color: strength.color }}>
                      {strength.label}
                    </p>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm new password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="••••••••"
                    className={cn("pl-9", confirmPassword.length > 0 && !passwordsMatch && "border-[var(--se-red)]")}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                {confirmPassword.length > 0 && (
                  <p className={cn("text-xs flex items-center gap-1", passwordsMatch ? "text-[var(--se-green)]" : "text-[var(--se-red)]")}>
                    {passwordsMatch ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    {passwordsMatch ? "Passwords match" : "Passwords do not match"}
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white" disabled={submitting || !canSubmitReset}>
                {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" /> Resetting…</> : "Reset password"}
              </Button>
            </form>
          )}

          {step === "success" && (
            <div className="space-y-5 text-center" aria-label="Password changed successfully">
              <div className="flex justify-center">
                <CheckCircle2 className="w-14 h-14 text-[var(--se-green)]" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-semibold">Password changed successfully</h2>
                <p className="text-sm text-muted-foreground">
                  You can now sign in with your new password.
                </p>
              </div>
              <Button onClick={onBackToLogin} className="w-full bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
                Go to Sign In
              </Button>
            </div>
          )}

          {/* F1 spec: expired link state */}
          {step === "expired" && (
            <div className="space-y-5 text-center" aria-label="Reset link expired">
              <div className="flex justify-center">
                <XCircle className="w-14 h-14 text-[var(--se-red)]" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-semibold">This reset link has expired</h2>
                <p className="text-sm text-muted-foreground">Please request a new one.</p>
              </div>
              <Button onClick={() => setStep("email")} className="w-full bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
                Request a new link
              </Button>
            </div>
          )}

          {step === "email" && (
            <button
              type="button"
              onClick={onBackToLogin}
              className="w-full flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
