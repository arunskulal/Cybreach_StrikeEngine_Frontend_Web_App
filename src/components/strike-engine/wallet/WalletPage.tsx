"use client";

// ============================================================================
// WalletPage — F15: Credit wallet page.
// Current balance gauge, transaction history, cost estimator, low-credit threshold setting.
// ============================================================================

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowDownCircle, ArrowUpCircle, Plus, AlertTriangle, Calculator } from "lucide-react";
import { mockWallet, mockPlaybooks } from "@/lib/mock-data";
import type { CreditTransaction } from "@/lib/types";
import { cn, formatDateTime, seText } from "@/lib/se-theme";
import { useAppStore } from "@/lib/store";

function balanceColor(balance: number, threshold: number): string {
  if (balance < threshold) return "var(--se-red)";
  if (balance < threshold * 2) return "var(--se-orange)";
  return "var(--se-green)";
}

export function WalletPage() {
  const wallet = mockWallet;
  const pushToast = useAppStore((s) => s.pushToast);
  const [threshold, setThreshold] = useState(wallet.lowCreditThreshold);

  // Cost estimator state
  const [estPlaybookId, setEstPlaybookId] = useState("");
  const [estScopeSize, setEstScopeSize] = useState(10);
  const estimatedCost = estPlaybookId
    ? (() => {
        const pb = mockPlaybooks.find((p) => p.id === estPlaybookId);
        if (!pb) return 0;
        return 80 + pb.stages.length * 60 + Math.floor(estScopeSize * 2);
      })()
    : 0;

  const handleTopUp = () => {
    pushToast({ title: "Top-up requested", description: "A CyBreach sales representative will contact you shortly." });
  };

  const handleSaveThreshold = () => {
    pushToast({ title: "Threshold saved", description: `You'll be alerted when credits fall below ${threshold}.` });
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Top row: balance gauge + low-credit alert */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Current Balance</CardTitle>
            <CardDescription>Total credits available for engagements.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-6">
              <div className="relative w-44 h-44">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--muted)" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="42" fill="none"
                    stroke={balanceColor(wallet.currentBalance, wallet.lowCreditThreshold)}
                    strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${Math.min(100, (wallet.currentBalance / 20000) * 100) / 100 * 2 * Math.PI * 42} ${2 * Math.PI * 42}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold tabular-nums" style={{ color: balanceColor(wallet.currentBalance, wallet.lowCreditThreshold) }}>
                    {wallet.currentBalance.toLocaleString()}
                  </span>
                  <span className="text-xs text-muted-foreground">credits</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <Button onClick={handleTopUp} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
                <Plus className="w-4 h-4 mr-1.5" aria-hidden="true" />
                Top up credits
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Low credit threshold */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Low Credit Alert</CardTitle>
            <CardDescription>Get notified when balance drops below this threshold.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {wallet.currentBalance < threshold && (
              <div role="alert" className="flex items-center gap-2 text-xs text-[var(--se-red)] bg-[var(--se-red)]/10 border border-[var(--se-red)]/30 rounded p-2">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                Balance is below your threshold.
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="threshold" className="text-xs">Threshold (credits)</Label>
              <Input id="threshold" type="number" min={0} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
            </div>
            <Button onClick={handleSaveThreshold} variant="outline" className="w-full">Save threshold</Button>
          </CardContent>
        </Card>
      </div>

      {/* Cost estimator */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Calculator className="w-4 h-4" aria-hidden="true" />
            Cost Estimator
          </CardTitle>
          <CardDescription>Estimate credit cost before launching an engagement.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div className="space-y-1.5">
            <Label htmlFor="est-pb" className="text-xs">Playbook</Label>
            <Select value={estPlaybookId} onValueChange={setEstPlaybookId}>
              <SelectTrigger id="est-pb"><SelectValue placeholder="Select…" /></SelectTrigger>
              <SelectContent>
                {mockPlaybooks.map((p) => <SelectItem key={p.id} value={p.id}>{p.id} — {p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="est-scope" className="text-xs">Scope size (IPs)</Label>
            <Input id="est-scope" type="number" min={1} value={estScopeSize} onChange={(e) => setEstScopeSize(Number(e.target.value))} />
          </div>
          <div className="rounded-lg border border-border p-3">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Estimated cost</p>
            <p className="text-2xl font-bold tabular-nums">{estimatedCost} <span className="text-sm font-normal text-muted-foreground">credits</span></p>
          </div>
        </CardContent>
      </Card>

      {/* Transaction history */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Transaction History</CardTitle>
          <CardDescription>All credit transactions (debits, refunds, top-ups).</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border border-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="w-[160px]">Date</TableHead>
                  <TableHead className="w-[80px]">Type</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="w-[120px] text-right">Amount</TableHead>
                  <TableHead className="w-[120px] text-right">Balance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {wallet.transactions.map((t: CreditTransaction) => (
                  <TableRow key={t.id}>
                    <TableCell className="text-xs text-muted-foreground">{formatDateTime(t.timestamp)}</TableCell>
                    <TableCell>
                      {t.type === "debit" && <ArrowDownCircle className="w-4 h-4 text-[var(--se-red)]" aria-label="Debit" />}
                      {t.type === "refund" && <ArrowUpCircle className="w-4 h-4 text-[var(--se-blue)]" aria-label="Refund" />}
                      {t.type === "topup" && <Plus className="w-4 h-4 text-[var(--se-green)]" aria-label="Top-up" />}
                    </TableCell>
                    <TableCell className="text-xs">{t.description}</TableCell>
                    <TableCell className={cn("text-right tabular-nums font-medium text-xs", t.amount < 0 ? "text-[var(--se-red)]" : "text-[var(--se-green)]")}>
                      {t.amount > 0 ? "+" : ""}{t.amount}
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-xs text-muted-foreground">{t.balanceAfter.toLocaleString()}</TableCell>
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
