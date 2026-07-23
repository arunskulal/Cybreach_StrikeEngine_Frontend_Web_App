// ============================================================================
// Strike Engine — Semantic color helpers
// Maps the documented color system to Tailwind classes.
//   Blue   -> Active / running / primary / info
//   Green  -> Completed / success / healthy
//   Orange -> Warning
//   Red    -> Aborted / failed / critical
//   Purple -> OT-specific
//   Grey   -> Viewer information
// ============================================================================

import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

type StatusColor = "blue" | "green" | "orange" | "red" | "purple" | "grey";

export const seBadge: Record<StatusColor, string> = {
  blue: "bg-[var(--se-blue)]/10 text-[var(--se-blue)] border-[var(--se-blue)]/30",
  green: "bg-[var(--se-green)]/10 text-[var(--se-green)] border-[var(--se-green)]/30",
  orange: "bg-[var(--se-orange)]/10 text-[var(--se-orange)] border-[var(--se-orange)]/30",
  red: "bg-[var(--se-red)]/10 text-[var(--se-red)] border-[var(--se-red)]/30",
  purple: "bg-[var(--se-purple)]/10 text-[var(--se-purple)] border-[var(--se-purple)]/30",
  grey: "bg-[var(--se-grey)]/10 text-[var(--se-grey)] border-[var(--se-grey)]/30",
};

export const seDot: Record<StatusColor, string> = {
  blue: "bg-[var(--se-blue)]",
  green: "bg-[var(--se-green)]",
  orange: "bg-[var(--se-orange)]",
  red: "bg-[var(--se-red)]",
  purple: "bg-[var(--se-purple)]",
  grey: "bg-[var(--se-grey)]",
};

export const seText: Record<StatusColor, string> = {
  blue: "text-[var(--se-blue)]",
  green: "text-[var(--se-green)]",
  orange: "text-[var(--se-orange)]",
  red: "text-[var(--se-red)]",
  purple: "text-[var(--se-purple)]",
  grey: "text-[var(--se-grey)]",
};

export const seBar: Record<StatusColor, string> = {
  blue: "bg-[var(--se-blue)]",
  green: "bg-[var(--se-green)]",
  orange: "bg-[var(--se-orange)]",
  red: "bg-[var(--se-red)]",
  purple: "bg-[var(--se-purple)]",
  grey: "bg-[var(--se-grey)]",
};

// Blast radius color bands per the Safety spec: 0-70 blue, 71-85 orange, 86-95 red.
export function blastRadiusColor(percent: number): StatusColor {
  if (percent <= 70) return "blue";
  if (percent <= 85) return "orange";
  return "red";
}

// Format helpers
export function formatRelativeTime(iso: string): string {
  if (!iso) return "—";
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diff = Math.max(0, now - then);
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

export function formatDateTime(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
