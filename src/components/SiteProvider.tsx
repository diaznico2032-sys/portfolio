"use client";

import { Download, FileText } from "lucide-react";
import dynamic from "next/dynamic";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { afterSettled } from "@/lib/idle";
import { cn } from "@/lib/utils";

// Both dialogs load the first time they are opened (and warm up after the page settles), not with the first page load.
const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });
const ContactModal = dynamic(() => import("@/components/ContactModal"), { ssr: false });

type SiteContextValue = {
  openContact: () => void;
  openPalette: () => void;
  /** Null until the resume PDF exists in /public. */
  resumeHref: string | null;
};

const SiteContext = createContext<SiteContextValue>({ openContact: () => {}, openPalette: () => {}, resumeHref: null });

export function SiteProvider({ resumeHref, children }: { resumeHref: string | null; children: ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteSeen, setPaletteSeen] = useState(false);
  const [contactSeen, setContactSeen] = useState(false);

  // ⌘K / Ctrl+K toggles the palette from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteSeen(true);
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    const warm = () => {
      void import("@/components/CommandPalette");
      void import("@/components/ContactModal");
    };
    const cancelWarm = afterSettled(warm);
    return () => {
      window.removeEventListener("keydown", onKey);
      cancelWarm();
    };
  }, []);

  const openContact = () => {
    setContactSeen(true);
    setContactOpen(true);
  };
  const openPalette = () => {
    setPaletteSeen(true);
    setPaletteOpen(true);
  };

  return (
    <SiteContext.Provider value={{ openContact, openPalette, resumeHref }}>
      {children}
      {contactSeen && <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} resumeHref={resumeHref} />}
      {paletteSeen && (
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} openContact={openContact} resumeHref={resumeHref} />
      )}
    </SiteContext.Provider>
  );
}

export const useSite = () => useContext(SiteContext);

/** Downloads the resume when it exists; otherwise asks for it through the contact dialog. Never a 404. */
export function ResumeButton({ className }: { className?: string }) {
  const { resumeHref, openContact } = useSite();
  const base = cn(
    "group inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-100 px-5 text-sm font-medium text-obsidian transition-all hover:bg-white hover:shadow-[0_0_32px_-6px_rgba(255,255,255,0.5)]",
    className,
  );

  if (resumeHref) {
    return (
      <a href={resumeHref} download className={base}>
        <Download className="size-4 transition-transform group-hover:translate-y-0.5" />
        Download resume
      </a>
    );
  }
  return (
    <button type="button" onClick={openContact} className={base}>
      <FileText className="size-4" />
      Request resume
    </button>
  );
}
