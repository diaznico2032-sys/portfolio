"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Copy, CornerDownLeft, FileText, Mail, MessageCircleQuestion, Plus, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import type { CaseId } from "@/components/SiteShell";
import { projects, site } from "@/lib/content";
import { answers } from "@/lib/answers";
import { cn, spring } from "@/lib/utils";

type Item = {
  key: string;
  group: string;
  label: string;
  icon: ReactNode;
  run?: () => void;
  answer?: string;
};

const subscribe = () => () => {};
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const SECTIONS = [
  ...projects.map((p) => ({ id: p.id as string, label: p.title })),
  { id: "about", label: "About: education, leadership and toolkit" },
];

export default function CommandPalette({
  open,
  onClose,
  openCase,
  openContact,
  resumeHref,
}: {
  open: boolean;
  onClose: () => void;
  openCase: (id: CaseId) => void;
  openContact: () => void;
  resumeHref: string | null;
}) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  const items = useMemo<Item[]>(() => {
    const close = (fn: () => void) => () => {
      onClose();
      fn();
    };
    const jump = (id: string) => close(() => window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60));
    const link = (href: string) => close(() => window.open(href, "_blank", "noopener,noreferrer"));
    return [
      ...SECTIONS.map((s) => ({ key: `go-${s.id}`, group: "Go to", label: s.label, icon: <ArrowRight size={15} />, run: jump(s.id) })),
      ...projects.map((p) => ({ key: `case-${p.id}`, group: "Projects", label: `${p.nav}: try it and read the details`, icon: <Plus size={15} />, run: close(() => openCase(p.id)) })),
      { key: "case-background", group: "Projects", label: "About: experience and interests", icon: <Plus size={15} />, run: close(() => openCase("background")) },
      {
        key: "copy",
        group: "Contact",
        label: copied ? "Copied" : `Copy email (${site.email})`,
        icon: <Copy size={15} />,
        run: () => {
          navigator.clipboard?.writeText(site.email).then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
          });
        },
      },
      { key: "mail", group: "Contact", label: "Write an email", icon: <Mail size={15} />, run: close(() => window.location.assign(`mailto:${site.email}`)) },
      { key: "contact", group: "Contact", label: "Open contact card", icon: <Mail size={15} />, run: close(openContact) },
      ...(resumeHref ? [{ key: "resume", group: "Contact", label: "Resume (PDF)", icon: <FileText size={15} />, run: link(resumeHref) }] : []),
      { key: "linkedin", group: "Contact", label: "LinkedIn", icon: <LinkedinIcon className="size-[15px]" />, run: link(site.linkedinHref) },
      { key: "github", group: "Contact", label: "GitHub", icon: <GithubIcon className="size-[15px]" />, run: link(site.githubHref) },
      ...answers.map((a, i) => ({ key: `qa-${i}`, group: "Questions", label: a.q, icon: <MessageCircleQuestion size={15} />, answer: a.a })),
    ];
  }, [onClose, openCase, openContact, resumeHref, copied]);

  const filtered = useMemo(() => {
    const terms = fold(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return items;
    return items.filter((it) => terms.every((t) => fold(`${it.group} ${it.label} ${it.answer ?? ""}`).includes(t)));
  }, [items, q]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(t);
      root.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    document.getElementById(`cmd-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const choose = (i: number) => {
    const it = filtered[i];
    if (!it) return;
    if (it.answer) setAnswer((a) => (a === it.key ? null : it.key));
    else it.run?.();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = filtered.length || 1;
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + n) % n);
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence
      onExitComplete={() => {
        setQ("");
        setActive(0);
        setAnswer(null);
      }}
    >
      {open && (
        <motion.div
          key="palette"
          className="fixed inset-0 z-[110] bg-[#111113]/15 backdrop-blur-[6px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onKeyDown={onKeyDown}
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={spring}
            className="mx-auto mt-[10vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-[24px] border border-black/[0.07] bg-[#fbfbfd]/85 shadow-[inset_0_1px_0_white,var(--shadow-lift)] backdrop-blur-2xl backdrop-saturate-[180%]"
          >
            <div className="flex items-center gap-3 border-b border-hairline px-4">
              <Search size={17} className="shrink-0 text-mute" aria-hidden />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                  setAnswer(null);
                }}
                placeholder="Open a project, find a section, ask a question"
                aria-label="Search commands"
                aria-controls="cmd-list"
                aria-activedescendant={filtered.length ? `cmd-${active}` : undefined}
                role="combobox"
                aria-expanded="true"
                className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-mute focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-hairline-strong px-1.5 py-0.5 text-[11px] text-mute sm:block">Esc</kbd>
            </div>
            <ul id="cmd-list" role="listbox" aria-label="Commands" className="quiet-scroll max-h-[min(60vh,460px)] overflow-y-auto p-2">
              {filtered.map((it, i) => {
                const heading = i === 0 || filtered[i - 1].group !== it.group ? it.group : null;
                const on = i === active;
                return (
                  <li key={it.key} role="presentation">
                    {heading && <p className="px-3 pb-1 pt-3 text-[11px] font-medium uppercase tracking-[0.08em] text-mute">{heading}</p>}
                    <div
                      id={`cmd-${i}`}
                      role="option"
                      aria-selected={on}
                      onMouseMove={() => setActive(i)}
                      onClick={() => choose(i)}
                      className="relative isolate flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] text-ink"
                    >
                      {on && (
                        <motion.span
                          layoutId="cmd-active"
                          transition={spring}
                          className="absolute inset-0 -z-10 rounded-xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_0.5px_rgba(0,0,0,0.04)]"
                        />
                      )}
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-black/[0.05] text-slate" aria-hidden>
                        {it.icon}
                      </span>
                      <span className="min-w-0 flex-1 truncate">{it.label}</span>
                      {on && <CornerDownLeft size={14} className="shrink-0 text-mute" aria-hidden />}
                    </div>
                    <AnimatePresence initial={false}>
                      {it.answer && answer === it.key && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={spring}
                          className="overflow-hidden px-3 pl-[52px] text-[13.5px] leading-relaxed text-slate"
                        >
                          <span className="block pb-3 pt-1">{it.answer}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
              {!filtered.length && <li className={cn("px-3 py-8 text-center text-[13px] text-slate")}>Nothing matches that.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
