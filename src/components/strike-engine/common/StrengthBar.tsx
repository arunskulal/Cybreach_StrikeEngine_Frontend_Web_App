"use client";

// ============================================================================
// StrengthBar — F1/F2: Reusable password strength bar.
// Used in ForgotPasswordFlow and User Profile change password section.
// ============================================================================

import { cn } from "@/lib/se-theme";

interface StrengthBarProps {
  password: string;
}

export function passwordStrength(pw: string): { score: number; label: string; color: string } {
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

export function StrengthBar({ password }: StrengthBarProps) {
  if (password.length === 0) return null;
  const strength = passwordStrength(password);
  return (
    <div className="space-y-1">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={cn("h-1.5 flex-1 rounded-full transition-colors")}
            style={{ backgroundColor: i <= strength.score ? strength.color : "var(--muted)" }}
          />
        ))}
      </div>
      <p className="text-xs" style={{ color: strength.color }}>
        {strength.label}
      </p>
    </div>
  );
}
