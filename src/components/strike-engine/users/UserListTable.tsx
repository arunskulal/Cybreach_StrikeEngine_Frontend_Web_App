"use client";

// ============================================================================
// UserListTable — Table showing all team members.
// Columns: name + initials avatar, email, role, last login, status,
// Edit / Remove buttons (Admin-only).
// ============================================================================

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import type { User, UserRole, UserStatus } from "@/lib/types";
import { cn, seBadge, formatRelativeTime, initials } from "@/lib/se-theme";

const ROLE_COLOR: Record<UserRole, "blue" | "green" | "grey"> = {
  Admin: "blue",
  Analyst: "green",
  Viewer: "grey",
};

// Static class maps so Tailwind can see them at build time.
const STATUS_TEXT_CLASS: Record<UserStatus, string> = {
  Active: "text-[var(--se-green)]",
  Invited: "text-[var(--se-orange)]",
  Suspended: "text-[var(--se-red)]",
};

const STATUS_DOT_CLASS: Record<UserStatus, string> = {
  Active: "bg-[var(--se-green)]",
  Invited: "bg-[var(--se-orange)]",
  Suspended: "bg-[var(--se-red)]",
};

interface UserListTableProps {
  users: User[];
  currentRole: UserRole;
  onEdit: (user: User) => void;
  onRemove: (user: User) => void;
}

export function UserListTable({ users, currentRole, onEdit, onRemove }: UserListTableProps) {
  // Per spec: Edit and Remove buttons are Admin-only.
  const canManage = currentRole === "Admin";

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead>Name</TableHead>
              <TableHead className="w-[220px]">Email</TableHead>
              <TableHead className="w-[110px]">Role</TableHead>
              <TableHead className="w-[140px]">Last login</TableHead>
              <TableHead className="w-[110px]">Status</TableHead>
              <TableHead className="w-[120px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className={cn("text-xs font-semibold", seBadge[ROLE_COLOR[u.role]])}>
                        {initials(u.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-sm">{u.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{u.email}</TableCell>
                <TableCell>
                  <span className={cn("text-xs font-medium px-1.5 py-0.5 rounded border", seBadge[ROLE_COLOR[u.role]])}>
                    {u.role}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {formatRelativeTime(u.lastLogin)}
                </TableCell>
                <TableCell>
                  <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium", STATUS_TEXT_CLASS[u.status])}>
                    <span className={cn("w-1.5 h-1.5 rounded-full", STATUS_DOT_CLASS[u.status])} aria-hidden="true" />
                    {u.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  {canManage ? (
                    <div className="inline-flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onEdit(u)}
                        aria-label={`Edit ${u.name}`}
                      >
                        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-[var(--se-red)] hover:text-[var(--se-red)]"
                        onClick={() => onRemove(u)}
                        aria-label={`Remove ${u.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
