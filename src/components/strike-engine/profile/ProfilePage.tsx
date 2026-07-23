"use client";

// ============================================================================
// ProfilePage — F2: User Profile page with 5 sections (A–E).
// Opened by clicking the user avatar in the topbar (setSection("profile")).
// ============================================================================

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { User as UserIcon, Camera, Trash2, ShieldCheck, ShieldAlert, AlertTriangle, KeyRound, QrCode } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { mockLoginSessions, mockTimezones } from "@/lib/mock-data";
import { StrengthBar, passwordStrength } from "../common/StrengthBar";
import { cn, initials, formatDateTime } from "@/lib/se-theme";

export function ProfilePage() {
  const userProfile = useAppStore((s) => s.userProfile);
  const updateUserProfile = useAppStore((s) => s.updateUserProfile);
  const pushToast = useAppStore((s) => s.pushToast);

  const [fullName, setFullName] = useState(userProfile.fullName);
  const [designation, setDesignation] = useState(userProfile.designation);
  const [organization, setOrganization] = useState(userProfile.organization);
  const [timezone, setTimezone] = useState(userProfile.timezone);

  // Section C: Change Password
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const canChangePw = currentPw.length > 0 && newPw.length >= 8 && newPw === confirmPw;

  // Section D: 2FA
  const [twoFASetupOpen, setTwoFASetupOpen] = useState(userProfile.twoFactorEnabled);
  const [backupCodes] = useState(["A1B2C3D4", "E5F6G7H8", "I9J0K1L2", "M3N4O5P6", "Q7R8S9T0", "U1V2W3X4", "Y5Z6A7B8", "C9D0E1F2"]);
  const [otpCode, setOtpCode] = useState("");

  // Section A: avatar upload
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasAvatar = !!userProfile.avatarDataUrl;

  const handleSaveProfile = () => {
    updateUserProfile({ fullName, designation, organization, timezone });
    pushToast({ title: "Profile updated", description: "Your personal information has been saved." });
  };

  const handleChangePassword = () => {
    if (!canChangePw) return;
    setCurrentPw(""); setNewPw(""); setConfirmPw("");
    pushToast({ title: "Password changed", description: "Your password has been updated successfully." });
  };

  const handleToggle2FA = (enabled: boolean) => {
    if (enabled) {
      setTwoFASetupOpen(true);
    } else {
      updateUserProfile({ twoFactorEnabled: false });
      pushToast({ title: "2FA disabled", description: "Two-factor authentication has been turned off." });
    }
  };

  const handleConfirm2FA = () => {
    if (otpCode.length !== 6) return;
    updateUserProfile({ twoFactorEnabled: true });
    setTwoFASetupOpen(false);
    setOtpCode("");
    pushToast({ title: "2FA enabled", description: "Two-factor authentication is now active. Save your backup codes." });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      pushToast({ title: "File too large", description: "Maximum size is 2MB.", variant: "destructive" });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateUserProfile({ avatarDataUrl: reader.result as string });
      pushToast({ title: "Photo uploaded", description: "Your profile picture has been updated." });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    updateUserProfile({ avatarDataUrl: null });
    pushToast({ title: "Photo removed" });
  };

  const hasUnrecognisedLogin = mockLoginSessions.some((s) => !s.recognised);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Section A: Profile Picture */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Profile Picture</CardTitle>
          <CardDescription>JPG or PNG, up to 2MB.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-6">
          <Avatar className="w-20 h-20">
            {userProfile.avatarDataUrl ? (
              <img src={userProfile.avatarDataUrl} alt="Profile" className="w-full h-full rounded-full object-cover" />
            ) : (
              <AvatarFallback className="bg-[var(--se-blue)]/10 text-[var(--se-blue)] text-xl font-semibold">
                {initials(fullName)}
              </AvatarFallback>
            )}
          </Avatar>
          <div className="flex flex-col gap-2">
            <input ref={fileInputRef} type="file" accept="image/jpeg,image/png" className="hidden" onChange={handleAvatarUpload} />
            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
              <Camera className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
              Upload photo
            </Button>
            {hasAvatar && (
              <Button variant="ghost" size="sm" className="text-[var(--se-red)]" onClick={handleRemoveAvatar}>
                <Trash2 className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
                Remove photo
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Section B: Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="p-fullname">Full Name</Label>
            <Input id="p-fullname" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="p-designation">Designation</Label>
            <Input id="p-designation" value={designation} onChange={(e) => setDesignation(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="p-org">Organization</Label>
            <Input id="p-org" value={organization} onChange={(e) => setOrganization(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="p-email">Email Address</Label>
            <Input id="p-email" value={userProfile.email} readOnly disabled className="bg-muted/50 cursor-not-allowed" />
            <p className="text-[11px] text-muted-foreground">Email cannot be changed here.</p>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="p-tz">Timezone</Label>
            <Select value={timezone} onValueChange={setTimezone}>
              <SelectTrigger id="p-tz"><SelectValue /></SelectTrigger>
              <SelectContent>
                {mockTimezones.map((tz) => <SelectItem key={tz} value={tz.split(" ")[0]}>{tz}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Button onClick={handleSaveProfile} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Section C: Change Password */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <KeyRound className="w-4 h-4" aria-hidden="true" />
            Change Password
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 max-w-md">
          <div className="space-y-2">
            <Label htmlFor="cur-pw">Current Password</Label>
            <Input id="cur-pw" type="password" value={currentPw} onChange={(e) => setCurrentPw(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-pw">New Password</Label>
            <Input id="new-pw" type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
            <StrengthBar password={newPw} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="conf-pw">Confirm New Password</Label>
            <Input id="conf-pw" type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} />
            {confirmPw.length > 0 && (
              <p className={cn("text-xs", newPw === confirmPw ? "text-[var(--se-green)]" : "text-[var(--se-red)]")}>
                {newPw === confirmPw ? "Passwords match" : "Passwords do not match"}
              </p>
            )}
          </div>
          <Button onClick={handleChangePassword} disabled={!canChangePw} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
            Change Password
          </Button>
        </CardContent>
      </Card>

      {/* Section D: 2FA */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Two-Factor Authentication (2FA)
          </CardTitle>
          <CardDescription>
            Status:{" "}
            {userProfile.twoFactorEnabled ? (
              <span className="text-[var(--se-green)] font-medium">2FA: Enabled ✓</span>
            ) : (
              <span className="text-muted-foreground font-medium">2FA: Disabled</span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <p className="text-sm font-medium">Enable 2FA</p>
              <p className="text-xs text-muted-foreground mt-0.5">Require a 6-digit code from an authenticator app at sign-in.</p>
            </div>
            <Switch checked={userProfile.twoFactorEnabled} onCheckedChange={handleToggle2FA} aria-label="Toggle 2FA" />
          </div>

          {twoFASetupOpen && !userProfile.twoFactorEnabled && (
            <div className="rounded-lg border border-border p-4 space-y-4">
              <div className="flex flex-col items-center text-center gap-2">
                <QrCode className="w-32 h-32 text-foreground" aria-hidden="true" />
                <p className="text-xs text-muted-foreground">Scan this QR code with Google Authenticator or Microsoft Authenticator.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="otp">Enter 6-digit code from your app</Label>
                <Input id="otp" inputMode="numeric" maxLength={6} placeholder="123456" value={otpCode} onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))} />
              </div>
              <div>
                <p className="text-xs font-medium mb-1">Backup recovery codes (save these):</p>
                <div className="grid grid-cols-2 gap-1 bg-muted rounded-md p-3">
                  {backupCodes.map((c) => <code key={c} className="text-xs font-mono">{c}</code>)}
                </div>
              </div>
              <Button onClick={handleConfirm2FA} disabled={otpCode.length !== 6} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
                Confirm setup
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Section E: Recent Logins */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Logins</CardTitle>
          <CardDescription>Last 5 login sessions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {hasUnrecognisedLogin && (
            <div role="alert" className="flex items-center gap-2 text-sm text-[var(--se-red)] bg-[var(--se-red)]/10 border border-[var(--se-red)]/30 rounded-md p-3">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span><strong>Not you?</strong> Secure your account — a login from an unrecognised device or location was detected.</span>
            </div>
          )}
          <div className="border border-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead>Date &amp; Time</TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>Browser</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockLoginSessions.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="text-xs text-muted-foreground">{formatDateTime(s.dateTime)}</TableCell>
                    <TableCell className="text-xs">{s.device}</TableCell>
                    <TableCell className="text-xs">{s.browser}</TableCell>
                    <TableCell className="text-xs font-mono">{s.ipAddress}</TableCell>
                    <TableCell className="text-xs">{s.location}</TableCell>
                    <TableCell>
                      <span className={cn("text-xs font-medium", s.status === "Success" ? "text-[var(--se-green)]" : "text-[var(--se-red)]")}>
                        {s.status === "Success" ? "✓ Success" : "✗ Failed"}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
