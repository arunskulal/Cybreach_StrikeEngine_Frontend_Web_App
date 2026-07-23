"use client";

// ============================================================================
// UsersPage — Manages who has access to the dashboard and what they can do.
// User list table, roles & permissions, add user dialog.
// ============================================================================

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { UserListTable } from "./UserListTable";
import { RolesPermissions } from "./RolesPermissions";
import { AddUserDialog } from "./AddUserDialog";
import { useAppStore } from "@/lib/store";
import { mockUsers } from "@/lib/mock-data";
import type { User } from "@/lib/types";

export function UsersPage() {
  const session = useAppStore((s) => s.session);
  const pushToast = useAppStore((s) => s.pushToast);
  const [addOpen, setAddOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<User | null>(null);

  const currentRole = session?.user.role ?? "Viewer";

  const handleEdit = (user: User) => {
    // AMBIGUOUS: Spec mentions an Edit button but does not describe the edit
    // form. Using a minimal fallback that opens a toast.
    pushToast({
      title: "Edit user",
      description: `Editing ${user.name} — edit form not specified in the requirement document.`,
    });
  };

  const handleRemove = (user: User) => {
    setRemoveTarget(user);
  };

  const confirmRemove = () => {
    if (!removeTarget) return;
    pushToast({
      title: "User removed",
      description: `${removeTarget.name} no longer has access to Strike Engine.`,
      variant: "destructive",
    });
    setRemoveTarget(null);
  };

  return (
    <div className="space-y-6">
      {/* User list */}
      <section className="space-y-3" aria-label="User list">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold">Team members</h2>
            <p className="text-xs text-muted-foreground">
              {mockUsers.length} user{mockUsers.length === 1 ? "" : "s"} total
            </p>
          </div>
          {currentRole === "Admin" && (
            <Button
              onClick={() => setAddOpen(true)}
              className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
            >
              <UserPlus className="w-4 h-4 mr-1" aria-hidden="true" />
              Add User
            </Button>
          )}
        </div>

        <UserListTable
          users={mockUsers}
          currentRole={currentRole}
          onEdit={handleEdit}
          onRemove={handleRemove}
        />
      </section>

      {/* Roles & permissions */}
      <section className="space-y-3" aria-label="Roles and permissions">
        <div>
          <h2 className="text-sm font-semibold">Roles & Permissions</h2>
          <p className="text-xs text-muted-foreground">
            Three roles determine what a user can do across the platform.
          </p>
        </div>
        <RolesPermissions />
      </section>

      <AddUserDialog open={addOpen} onOpenChange={setAddOpen} />

      {/* Remove confirmation */}
      <AlertDialog open={!!removeTarget} onOpenChange={(o) => !o && setRemoveTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove {removeTarget?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              This user will immediately lose access to the Strike Engine dashboard. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmRemove}
              className="bg-[var(--se-red)] hover:bg-[var(--se-red)]/90 text-white"
            >
              Remove user
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
