"use client";

// ============================================================================
// HelpCenter — F9: Slide-out panel from the bottom of the sidebar.
// Sections: Documentation links, FAQ accordion, Contact Support form,
// Version + Release Notes.
// ============================================================================

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ExternalLink, Paperclip, Send } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppStore } from "@/lib/store";
import { mockHelpArticles, mockFAQs, mockReleaseNotes } from "@/lib/mock-data";

export function HelpCenter() {
  const open = useAppStore((s) => s.helpPanelOpen);
  const setOpen = useAppStore((s) => s.setHelpPanelOpen);
  const pushToast = useAppStore((s) => s.pushToast);

  const [subject, setSubject] = useState<"Bug Report" | "Feature Request" | "Account Issue" | "General Question">("Bug Report");
  const [description, setDescription] = useState("");
  const [screenshotName, setScreenshotName] = useState<string | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    const ref = `#TKT-${Math.floor(1000 + Math.random() * 9000)}`;
    pushToast({ title: "Ticket created", description: `Your ticket has been created. Reference: ${ref}` });
    setDescription("");
    setScreenshotName(undefined);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setScreenshotName(e.target.files?.[0]?.name);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-lg md:max-w-xl overflow-y-auto se-scroll" aria-label="Help Center">
        <SheetHeader>
          <SheetTitle>Help Center</SheetTitle>
          <SheetDescription>Documentation, FAQs, and support.</SheetDescription>
        </SheetHeader>

        {/* Documentation */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold mb-2">Documentation</h3>
          <ul className="space-y-1">
            {mockHelpArticles.map((a) => (
              <li key={a.id}>
                <a href={a.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-2 text-sm px-3 py-2 rounded-md hover:bg-muted transition-colors">
                  <span>{a.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold mb-2">FAQ</h3>
          <Accordion type="single" collapsible className="w-full">
            {mockFAQs.map((f) => (
              <AccordionItem key={f.id} value={f.id}>
                <AccordionTrigger className="text-sm text-left">{f.question}</AccordionTrigger>
                <AccordionContent className="text-xs text-muted-foreground">
                  {f.answer}
                  <a href={f.docUrl} target="_blank" rel="noreferrer" className="text-[var(--se-blue)] hover:underline block mt-1">
                    Read full article →
                  </a>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Contact Support */}
        <section className="mt-6">
          <h3 className="text-sm font-semibold mb-2">Contact Support</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="support-subject" className="text-xs">Subject</Label>
              <Select value={subject} onValueChange={(v) => setSubject(v as typeof subject)}>
                <SelectTrigger id="support-subject"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Bug Report">Bug Report</SelectItem>
                  <SelectItem value="Feature Request">Feature Request</SelectItem>
                  <SelectItem value="Account Issue">Account Issue</SelectItem>
                  <SelectItem value="General Question">General Question</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="support-desc" className="text-xs">Description</Label>
              <Textarea id="support-desc" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your issue…" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="support-file" className="text-xs">Attach screenshot (optional)</Label>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs cursor-pointer hover:bg-muted transition-colors">
                  <Paperclip className="w-3.5 h-3.5" aria-hidden="true" />
                  Choose file
                  <input id="support-file" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                </label>
                {screenshotName && <span className="text-xs text-muted-foreground truncate">{screenshotName}</span>}
              </div>
            </div>
            <Button type="submit" className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white" disabled={!description.trim()}>
              <Send className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
              Submit
            </Button>
          </form>
        </section>

        {/* Version + Release Notes */}
        <section className="mt-6 pt-4 border-t border-border">
          <div className="text-xs text-muted-foreground space-y-0.5">
            <p>Strike Engine Dashboard <span className="font-mono">v2.4.1</span></p>
            <p>Backend API <span className="font-mono">v1.8.3</span></p>
            <p>Last updated Jul 22, 2026</p>
          </div>
          <details className="mt-2">
            <summary className="text-xs text-[var(--se-blue)] cursor-pointer hover:underline">View release notes</summary>
            <ul className="mt-2 space-y-3">
              {mockReleaseNotes.map((r) => (
                <li key={r.version} className="text-xs">
                  <p className="font-semibold">{r.version} — <span className="text-muted-foreground font-normal">{r.date}</span></p>
                  <ul className="mt-1 ml-4 list-disc space-y-0.5 text-muted-foreground">
                    {r.changes.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
          </details>
        </section>
      </SheetContent>
    </Sheet>
  );
}
