"use client";

// ============================================================================
// AddUserDialog — Form: enter email, select role, click "Send invitation".
// Per spec: "The invited user receives an email with a link to set up their
// account."
// ============================================================================

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Send } from "lucide-react";
import type { UserRole } from "@/lib/types";
import { useAppStore } from "@/lib/store";

interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddUserDialog({ open, onOpenChange }: AddUserDialogProps) {
  const pushToast = useAppStore((s) => s.pushToast);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("Analyst");
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      pushToast({
        title: "Invitation sent",
        description: `${email} will receive a link to set up their ${role} account.`,
      });
      setEmail("");
      setRole("Analyst");
      onOpenChange(false);
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Mail className="w-4 h-4" aria-hidden="true" />
            Invite a new user
          </DialogTitle>
          <DialogDescription>
            The invited user will receive an email with a link to set up their account.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="invite-email">Email address</Label>
            <Input
              id="invite-email"
              type="email"
              placeholder="colleague@cybreach.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="invite-role">Role</Label>
            <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
              <SelectTrigger id="invite-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Admin">Admin — full access</SelectItem>
                <SelectItem value="Analyst">Analyst — operate engagements</SelectItem>
                <SelectItem value="Viewer">Viewer — read-only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white"
              disabled={sending || !email.trim()}
            >
              <Send className="w-4 h-4 mr-1" aria-hidden="true" />
              {sending ? "Sending…" : "Send invitation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
