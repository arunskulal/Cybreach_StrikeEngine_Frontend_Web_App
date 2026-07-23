"use client";

// ============================================================================
// NotificationCentre — F3: Bell icon in topbar with unread badge + dropdown.
// 380px panel, last 20 notifications, "Mark all as read" + "View all".
// ============================================================================

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Check, Ban, AlertTriangle, CheckCircle2, XCircle, CreditCard, RefreshCw, ShieldBan, MapPin } from "lucide-react";
import { useAppStore } from "@/lib/store";
import type { NotificationType } from "@/lib/types";
import { cn, seText, formatRelativeTime } from "@/lib/se-theme";
import { ScrollArea } from "@/components/ui/scroll-area";

const TYPE_META: Record<NotificationType, { icon: React.ComponentType<{ className?: string }>; color: "red" | "orange" | "green" | "blue" | "purple" | "grey" }> = {
  critical_alert: { icon: Ban, color: "red" },
  warning: { icon: AlertTriangle, color: "orange" },
  engagement_completed: { icon: CheckCircle2, color: "green" },
  engagement_failed: { icon: XCircle, color: "red" },
  credits_low: { icon: CreditCard, color: "orange" },
  rollback_complete: { icon: RefreshCw, color: "blue" },
  kill_switch_triggered: { icon: ShieldBan, color: "red" },
  scope_drift: { icon: MapPin, color: "red" },
};

const COLOR_VAR: Record<"red" | "orange" | "green" | "blue" | "purple" | "grey", string> = {
  red: "var(--se-red)",
  orange: "var(--se-orange)",
  green: "var(--se-green)",
  blue: "var(--se-blue)",
  purple: "var(--se-purple)",
  grey: "var(--se-grey)",
};

export function NotificationCentre() {
  const notifications = useAppStore((s) => s.notifications);
  const markAllRead = useAppStore((s) => s.markAllNotificationsRead);
  const markRead = useAppStore((s) => s.markNotificationRead);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const recent = notifications.slice(0, 20);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="relative p-2 rounded-md hover:bg-muted transition-colors"
          aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
        >
          <Bell className="w-4.5 h-4.5" aria-hidden="true" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[var(--se-red)] text-white text-[10px] font-semibold flex items-center justify-center">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[380px] p-0">
        <div className="flex items-center justify-between px-3 py-2 border-b border-border">
          <span className="text-sm font-semibold">Notifications</span>
          <div className="flex items-center gap-3 text-xs">
            <button onClick={markAllRead} className="text-[var(--se-blue)] hover:underline">Mark all as read</button>
            <span className="text-muted-foreground">·</span>
            <button className="text-[var(--se-blue)] hover:underline">View all</button>
          </div>
        </div>
        <ScrollArea className="max-h-96 se-scroll">
          <ul className="divide-y divide-border">
            {recent.length === 0 && (
              <li className="px-3 py-8 text-center text-sm text-muted-foreground">No notifications</li>
            )}
            {recent.map((n) => {
              const meta = TYPE_META[n.type];
              const Icon = meta.icon;
              return (
                <li
                  key={n.id}
                  className={cn("flex items-start gap-3 px-3 py-2.5 hover:bg-muted/50 cursor-pointer", !n.read && "bg-[var(--se-blue)]/5")}
                  onClick={() => markRead(n.id)}
                >
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[var(--se-blue)] mt-2 shrink-0" aria-hidden="true" />}
                  {n.read && <span className="w-2 shrink-0" />}
                  <Icon className="w-4 h-4 mt-0.5 shrink-0" style={{ color: COLOR_VAR[meta.color] }} aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-snug">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{n.description}</p>
                    <p className="text-[11px] text-muted-foreground mt-1">{formatRelativeTime(n.timestamp)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
