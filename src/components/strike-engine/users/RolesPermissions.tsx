"use client";

// ============================================================================
// RolesPermissions — Visual representation of the three roles and what each
// can do.
// ============================================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Eye, Microscope } from "lucide-react";
import type { UserRole } from "@/lib/types";
import { cn, seBadge } from "@/lib/se-theme";

interface RoleDef {
  role: UserRole;
  icon: React.ComponentType<{ className?: string }>;
  color: "blue" | "green" | "grey";
  description: string;
  permissions: string[];
}

const DOT_CLASS: Record<"blue" | "green" | "grey", string> = {
  blue: "bg-[var(--se-blue)]",
  green: "bg-[var(--se-green)]",
  grey: "bg-[var(--se-grey)]",
};

const ROLES: RoleDef[] = [
  {
    role: "Admin",
    icon: Shield,
    color: "blue",
    description: "Full platform access.",
    permissions: [
      "Create engagements",
      "Manage users",
      "Trigger abort",
      "Change global settings",
    ],
  },
  {
    role: "Analyst",
    icon: Microscope,
    color: "green",
    description: "Operate engagements, no user management.",
    permissions: [
      "Create and monitor engagements",
      "View all pages",
      "Cannot manage users",
      "Cannot change global settings",
    ],
  },
  {
    role: "Viewer",
    icon: Eye,
    color: "grey",
    description: "Read-only access.",
    permissions: [
      "View dashboards",
      "View reports",
      "View evidence",
      "Cannot create engagements or trigger actions",
    ],
  },
];

export function RolesPermissions() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {ROLES.map(({ role, icon: Icon, color, description, permissions }) => (
        <Card key={role}>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", seBadge[color])}>
                <Icon className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="text-base">{role}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-2">
              What they can do
            </p>
            <ul className="space-y-1.5">
              {permissions.map((p) => (
                <li key={p} className="flex items-start gap-2 text-xs">
                  <span className={cn("w-1.5 h-1.5 rounded-full mt-1.5 shrink-0", DOT_CLASS[color])} aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
