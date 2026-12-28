"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { LiveWidget } from "@/lib/LiveWidget";
import Drawer from "@/components/ui/Drawer";
import { projectById, type ProjectId } from "@/lib/content";
const ContactModal = dynamic(() => import("@/components/ContactModal"));

// Case studies and the command menu are code-split: they only download when someone opens one.
const CASES = {
  onrunning: dynamic(() => import("@/components/case-studies/OnRunningCase")),
  narrateiq: dynamic(() => import("@/components/case-studies/NarrateIqCase")),
  beam: dynamic(() => import("@/components/case-studies/BeamCase")),
  scraps: dynamic(() => import("@/components/case-studies/ScrapsCase")),
  dis: dynamic(() => import("@/components/case-studies/DisCase")),
  worldcup: dynamic(() => import("@/components/case-studies/WorldCupCase")),
  background: dynamic(() => import("@/components/case-studies/BackgroundCase")),
  reelforge: dynamic(() => import("@/components/case-studies/ReelForgeCase")),
} satisfies Record<CaseId, unknown>;

// Each project's live widget, shown at the top of its drawer (the Work cards only show a name and a number).
const LIVE = {
  onrunning: null,
  narrateiq: dynamic(() => import("@/components/widgets/NarrateIqWidget")),
  beam: dynamic(() => import("@/components/widgets/BeamWidget")),
  scraps: dynamic(() => import("@/components/widgets/ScrapsWidget")),
  dis: dynamic(() => import("@/components/widgets/DisWidget")),
  worldcup: dynamic(() => import("@/components/widgets/WorldCupWidget")),
  reelforge: null,
} satisfies Record<ProjectId, unknown>;

/** Every drawer: one per project, plus background (experience, toolkit, availability). */
export type CaseId = ProjectId | "background";

const caseLabel = (id: CaseId) => (id === "background" ? "About Nick: experience and interests" : `${projectById(id).title}: details`);

const CommandPalette = dynamic(() => import("@/components/CommandPalette"));

type ContactReason = "contact" | "resume";

type SiteCtx = {
  overlayOpen: boolean;
  resumeHref: string | null;
  openContact: (reason?: ContactReason) => void;
  openCase: (id: CaseId) => void;
  openPalette: () => void;
};

const Ctx = createContext<SiteCtx | null>(null);

export function useSite() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSite must be used inside <SiteShell>");
  return ctx;
}

export default function SiteShell({ resumeHref, children }: { resumeHref: string | null; children: ReactNode }) {
  const [contact, setContact] = useState<{ open: boolean; reason: ContactReason; loaded: boolean }>({ open: false, reason: "contact", loaded: false });
  // The id outlives `open` so the closing animation still has content to show.
  const [caseState, setCaseState] = useState<{ open: boolean; id: CaseId }>({ open: false, id: "narrateiq" });
  const [palette, setPalette] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);

  const openContact = useCallback((reason: ContactReason = "contact") => setContact({ open: true, reason, loaded: true }), []);
  const closeContact = useCallback(() => setContact((c) => ({ ...c, open: false })), []);
  const openCase = useCallback((id: CaseId) => setCaseState({ open: true, id }), []);
  const closeCase = useCallback(() => setCaseState((c) => ({ ...c, open: false })), []);
  const openPalette = useCallback(() => {
    setPaletteLoaded(true);
    setPalette(true);
  }, []);
  const closePalette = useCallback(() => setPalette(false), []);

  // "Contact" in either navbar is a #contact link: open the contact card instead of jumping. Capture phase, so it
  // also works for the hero's navbar, whose links come from server-side data and can't carry a click handler.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href="#contact"]');
      if (!link) return;
      e.preventDefault();
      openContact();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [openContact]);

  // ⌘K / Ctrl+K toggles the command menu from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteLoaded(true);
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const overlayOpen = contact.open || caseState.open || palette;
  const value = useMemo(() => ({ resumeHref, openContact, openCase, openPalette, overlayOpen }), [resumeHref, openContact, openCase, openPalette, overlayOpen]);
  const CaseBody = CASES[caseState.id];
  const Live = caseState.id === "background" ? null : LIVE[caseState.id];

  return (
    <Ctx.Provider value={value}>
      {children}
      <Drawer open={caseState.open} onClose={closeCase} label={caseLabel(caseState.id)}>
        <LiveWidget.Provider value={Live ? <Live /> : null}>
          <CaseBody />
        </LiveWidget.Provider>
      </Drawer>
      {contact.loaded && <ContactModal open={contact.open} reason={contact.reason} onClose={closeContact} resumeHref={resumeHref} />}
      {paletteLoaded && (
        <CommandPalette
          open={palette}
          onClose={closePalette}
          openCase={openCase}
          openContact={() => openContact()}
          resumeHref={resumeHref}
        />
      )}
    </Ctx.Provider>
  );
}
