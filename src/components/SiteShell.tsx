"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import ContactModal from "@/components/ContactModal";
import Modal from "@/components/ui/Modal";
import { projects, type ProjectId } from "@/lib/content";

// Case studies are code-split: their copy only downloads when someone opens one.
const CASES = {
  narrateiq: dynamic(() => import("@/components/case-studies/NarrateIqCase")),
  beam: dynamic(() => import("@/components/case-studies/BeamCase")),
  scraps: dynamic(() => import("@/components/case-studies/ScrapsCase")),
  dis: dynamic(() => import("@/components/case-studies/DisCase")),
} satisfies Record<ProjectId, unknown>;

type ContactReason = "contact" | "resume";

type SiteCtx = {
  resumeHref: string | null;
  openContact: (reason?: ContactReason) => void;
  openCase: (id: ProjectId) => void;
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

  const openContact = useCallback((reason: ContactReason = "contact") => setContact({ open: true, reason }), []);
  const closeContact = useCallback(() => setContact((c) => ({ ...c, open: false })), []);
  const openCase = useCallback((id: ProjectId) => setCaseState({ open: true, id }), []);
  const closeCase = useCallback(() => setCaseState((c) => ({ ...c, open: false })), []);

  const value = useMemo(() => ({ resumeHref, openContact, openCase }), [resumeHref, openContact, openCase]);
  const CaseBody = CASES[caseState.id];
  const meta = projects.find((p) => p.id === caseState.id);

  return (
    <Ctx.Provider value={value}>
      {children}
      <Modal open={caseState.open} onClose={closeCase} label={`${meta?.title ?? "Project"} case study`}>
        <CaseBody />
      </Modal>
      <ContactModal open={contact.open} reason={contact.reason} onClose={closeContact} resumeHref={resumeHref} />
    </Ctx.Provider>
  );
}
