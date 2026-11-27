"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import ContactModal from "@/components/ContactModal";
import Modal from "@/components/ui/Modal";
import { projectById, type ProjectId } from "@/lib/content";

// Case studies and the command menu are code-split: they only download when someone opens one.
const CASES = {
  narrateiq: dynamic(() => import("@/components/case-studies/NarrateIqCase")),
  beam: dynamic(() => import("@/components/case-studies/BeamCase")),
  scraps: dynamic(() => import("@/components/case-studies/ScrapsCase")),
  dis: dynamic(() => import("@/components/case-studies/DisCase")),
  worldcup: dynamic(() => import("@/components/case-studies/WorldCupCase")),
} satisfies Record<ProjectId, unknown>;

const CommandPalette = dynamic(() => import("@/components/CommandPalette"));

type ContactReason = "contact" | "resume";

type SiteCtx = {
  resumeHref: string | null;
  openContact: (reason?: ContactReason) => void;
  openCase: (id: ProjectId) => void;
  openPalette: () => void;
};

const Ctx = createContext<SiteCtx | null>(null);

export function useSite() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSite must be used inside <SiteShell>");
  return ctx;
}

export default function SiteShell({ resumeHref, children }: { resumeHref: string | null; children: ReactNode }) {
  const [contact, setContact] = useState<{ open: boolean; reason: ContactReason }>({ open: false, reason: "contact" });
  // The id outlives `open` so the closing animation still has content to show.
  const [caseState, setCaseState] = useState<{ open: boolean; id: ProjectId }>({ open: false, id: "narrateiq" });
  const [palette, setPalette] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);

  const openContact = useCallback((reason: ContactReason = "contact") => setContact({ open: true, reason }), []);
  const closeContact = useCallback(() => setContact((c) => ({ ...c, open: false })), []);
  const openCase = useCallback((id: ProjectId) => setCaseState({ open: true, id }), []);
  const closeCase = useCallback(() => setCaseState((c) => ({ ...c, open: false })), []);
  const openPalette = useCallback(() => {
    setPaletteLoaded(true);
    setPalette(true);
  }, []);
  const closePalette = useCallback(() => setPalette(false), []);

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

  const value = useMemo(() => ({ resumeHref, openContact, openCase, openPalette }), [resumeHref, openContact, openCase, openPalette]);
  const CaseBody = CASES[caseState.id];

  return (
    <Ctx.Provider value={value}>
      {children}
      <Modal open={caseState.open} onClose={closeCase} label={`${projectById(caseState.id).title} case study`}>
        <CaseBody />
      </Modal>
      <ContactModal open={contact.open} reason={contact.reason} onClose={closeContact} resumeHref={resumeHref} />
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
