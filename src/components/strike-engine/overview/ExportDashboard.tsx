"use client";

// ============================================================================
// ExportDashboard — F11: Export dropdown with 3 options.
// 1. Export as PDF (html2canvas + jspdf)
// 2. Export as PNG (html2canvas)
// 3. Share Dashboard (generates a shareable link dialog)
// ============================================================================

import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, FileText, Image as ImageIcon, Share2, Copy, Loader2 } from "lucide-react";
import { useAppStore } from "@/lib/store";

export function ExportDashboard() {
  const session = useAppStore((s) => s.session);
  const pushToast = useAppStore((s) => s.pushToast);
  const [exporting, setExporting] = useState<null | "pdf" | "png">(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareLink] = useState(`https://share.cybreach.io/d/${Math.random().toString(36).slice(2, 12)}`);

  const today = new Date().toISOString().slice(0, 10);

  const exportPDF = async () => {
    const element = document.getElementById("dashboard-content");
    if (!element) return;
    setExporting("pdf");
    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;
      const canvas = await html2canvas(element, { backgroundColor: "#ffffff", scale: 2 });
      const pdf = new jsPDF("landscape", "mm", "a4");
      pdf.setFontSize(14);
      pdf.text("CyBreach — Strike Engine Dashboard Report", 14, 12);
      pdf.setFontSize(9);
      pdf.text(`Exported: ${new Date().toLocaleString()}  ·  User: ${session?.user.name ?? "—"}`, 14, 18);
      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 24, imgWidth, Math.min(imgHeight, 186));
      pdf.save(`StrikeEngine_Dashboard_${today}.pdf`);
      pushToast({ title: "PDF exported", description: `StrikeEngine_Dashboard_${today}.pdf` });
    } catch (err) {
      pushToast({ title: "Export failed", description: "Could not generate PDF.", variant: "destructive" });
    } finally {
      setExporting(null);
    }
  };

  const exportPNG = async () => {
    const element = document.getElementById("dashboard-content");
    if (!element) return;
    setExporting("png");
    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(element, { backgroundColor: "#ffffff", scale: 2 });
      const link = document.createElement("a");
      link.download = `StrikeEngine_Dashboard_${today}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      pushToast({ title: "PNG exported", description: `StrikeEngine_Dashboard_${today}.png` });
    } catch (err) {
      pushToast({ title: "Export failed", description: "Could not generate PNG.", variant: "destructive" });
    } finally {
      setExporting(null);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareLink);
    pushToast({ title: "Link copied", description: "Shareable link copied to clipboard." });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" disabled={exporting !== null}>
            {exporting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" /> : <Download className="w-4 h-4 mr-2" aria-hidden="true" />}
            {exporting === "pdf" ? "Generating PDF…" : exporting === "png" ? "Generating PNG…" : "Export"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={exportPDF} className="cursor-pointer">
            <FileText className="w-4 h-4 mr-2" aria-hidden="true" />
            Export as PDF
          </DropdownMenuItem>
          <DropdownMenuItem onClick={exportPNG} className="cursor-pointer">
            <ImageIcon className="w-4 h-4 mr-2" aria-hidden="true" />
            Export as PNG
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setShareOpen(true)} className="cursor-pointer">
            <Share2 className="w-4 h-4 mr-2" aria-hidden="true" />
            Share Dashboard
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={shareOpen} onOpenChange={setShareOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Share Dashboard</DialogTitle>
            <DialogDescription>
              Anyone with this link can view a read-only snapshot of the dashboard. The link expires in 7 days.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2">
            <input
              readOnly
              value={shareLink}
              className="flex-1 px-3 py-2 rounded-md border border-border bg-muted/50 text-xs font-mono"
              aria-label="Shareable link"
            />
            <Button size="sm" onClick={copyLink}>
              <Copy className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
              Copy link
            </Button>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setShareOpen(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
