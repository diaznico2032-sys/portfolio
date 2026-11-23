"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Copy,
  CornerDownLeft,
  FileText,
  Mail,
  MessageCircleQuestion,
  Search,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import Modal from "@/components/Modal";
import { answers, projects, projectSlugs, site, type ProjectId } from "@/lib/content";
import { openHash } from "@/lib/hashRoute";
import { showBrief } from "@/lib/useBriefMode";
import { cn } from "@/lib/utils";

type Group = "Ask me" | "Case studies" | "Do";
type Item = {
  id: string;
  group: Group;
  label: string;
  keywords?: string;
  icon: LucideIcon | typeof LinkedinIcon;
  answer?: string;
  run?: () => void;
};

type Props = {
  open: boolean;
  onClose: () => void;
  openContact: () => void;
  resumeHref: string | null;
};

/** ⌘K palette: pre-written answers (no live AI, so nothing can be made up) plus jumps and actions. */
export default function CommandPalette(props: Props) {
  return (
    <Modal open={props.open} onClose={props.onClose} labelledBy="palette-title" className="sm:max-w-xl">
      <PaletteBody {...props} />
    </Modal>
  );
}

function PaletteBody({ onClose, openContact, resumeHref }: Props) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [answer, setAnswer] = useState<Item | null>(null);
  const [copied, setCopied] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  const items = useMemo<Item[]>(() => {
    // Close first, then act, so the two dialogs never fight over focus or scroll lock.
    const later = (fn: () => void) => () => {
      onClose();
      window.setTimeout(fn, 40);
    };
    const openCase = (id: ProjectId, label: string, keywords: string): Item => ({
      id: `case-${id}`,
      group: "Case studies",
      label,
      keywords,
      icon: Briefcase,
      run: later(() => openHash(projectSlugs[id])),
    });

    const list: Item[] = [
      ...answers.map((a, i) => ({ id: `q${i}`, group: "Ask me" as const, label: a.q, answer: a.a, icon: MessageCircleQuestion })),
      openCase("narrateiq", "NarrateIQ case study", "saas startup pricing go-to-market product"),
      openCase("brand", "Signing Brand Impact, and look up any signing", "beam football soccer transfer club search"),
      openCase("wc26", "World Cup forecaster", "soccer poisson monte carlo calibration"),
      openCase("dis", `${projects.dis.title}`, "disney regression econometrics"),
      openCase("leadership", "Experience: JMU Athletics, Dick's, NarrateIQ", "work jobs leadership sales"),
      openCase("stack", "Tools I work with", "skills python sql"),
      { id: "brief", group: "Do", label: "Read the 60-second brief", keywords: "summary tldr", icon: Timer, run: later(showBrief) },
      { id: "contact", group: "Do", label: "Get in touch", keywords: "email contact hire", icon: Mail, run: later(openContact) },
      {
        id: "copy",
        group: "Do",
        label: copied ? "Email copied" : `Copy my email (${site.email})`,
        keywords: "email",
        icon: Copy,
        run: () => {
          navigator.clipboard
            ?.writeText(site.email)
            .then(() => setCopied(true))
            .catch(() => {});
        },
      },
      ...(resumeHref
        ? [{ id: "resume", group: "Do" as const, label: "Download my resume", keywords: "cv pdf", icon: FileText, run: later(() => window.open(resumeHref, "_blank")) }]
        : []),
      { id: "linkedin", group: "Do", label: "LinkedIn", keywords: "profile", icon: LinkedinIcon, run: later(() => window.open(site.linkedinHref, "_blank", "noopener")) },
      { id: "github", group: "Do", label: "GitHub", keywords: "code repos", icon: GithubIcon, run: later(() => window.open(site.githubHref, "_blank", "noopener")) },
      { id: "site", group: "Do", label: `Visit ${site.productLabel}`, keywords: "narrateiq website", icon: ArrowUpRight, run: later(() => window.open(site.productHref, "_blank", "noopener")) },
    ];
    return list;
  }, [onClose, openContact, resumeHref, copied]);

  // While searching, results are ranked by where the term matches (title, then keywords, then answer text)
  // and shown without group headers. With no query, the grouped default list is shown.
  const term = q.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!term) return items;
    const rank = (i: Item) =>
      i.label.toLowerCase().includes(term) ? 0 : (i.keywords ?? "").toLowerCase().includes(term) ? 1 : 2;
    return items
      .filter((i) => `${i.label} ${i.keywords ?? ""} ${i.answer ?? ""}`.toLowerCase().includes(term))
      .sort((a, b) => rank(a) - rank(b));
  }, [items, term]);

  const select = (it: Item | undefined) => {
    if (!it) return;
    if (it.answer) setAnswer(it);
    else it.run?.();
  };

  const move = (d: 1 | -1) => {
    if (!filtered.length) return;
    const next = (active + d + filtered.length) % filtered.length;
    setActive(next);
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${next}"]`)?.scrollIntoView({ block: "nearest" });
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      select(filtered[active]);
    }
  };

  return (
    <div className="flex max-h-[80vh] flex-col">
      <h2 id="palette-title" className="sr-only">
        Ask Nick or jump to a section
      </h2>

      <AnimatePresence mode="wait" initial={false}>
        {answer ? (
          <motion.div
            key="answer"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.18 }}
            className="p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setAnswer(null)}
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
              autoFocus
            >
              <ArrowLeft className="size-3.5" /> All questions
            </button>
            <p className="mt-5 text-sm font-medium text-gold">{answer.label}</p>
            <p className="mt-2 text-lg leading-relaxed text-zinc-100">{answer.answer}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.setTimeout(openContact, 40);
                }}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-gold px-4 text-sm font-medium text-obsidian"
              >
                <Mail className="size-4" /> Get in touch
              </button>
              <button
                type="button"
                onClick={() => setAnswer(null)}
                className="inline-flex h-10 items-center rounded-xl border border-hairline px-4 text-sm text-zinc-300 transition-colors hover:text-white"
              >
                Ask something else
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="flex min-h-0 flex-col">
            <div className="flex items-center gap-3 border-b border-hairline py-3 pl-5 pr-14">
              <Search className="size-4 shrink-0 text-zinc-500" />
              <input
                autoFocus
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKey}
                placeholder="Ask me something, or jump to a project…"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={filtered[active] ? `pal-${filtered[active].id}` : undefined}
                aria-label="Search questions, case studies and actions"
                className="h-9 w-full bg-transparent text-[15px] text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
              />
            </div>

            <ul id="palette-list" ref={listRef} role="listbox" className="quiet-scroll min-h-0 flex-1 overflow-y-auto p-2">
              {filtered.map((it, idx) => {
                const header = !term && (idx === 0 || filtered[idx - 1].group !== it.group) ? it.group : null;
                const Icon = it.icon;
                const on = idx === active;
                return (
                  <li key={it.id} role="presentation">
                    {header && <p className="px-3 pb-1 pt-3 text-[11px] font-medium text-zinc-500">{header}</p>}
                    <div
                      id={`pal-${it.id}`}
                      role="option"
                      aria-selected={on}
                      data-idx={idx}
                      onMouseMove={() => setActive(idx)}
                      onClick={() => select(it)}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                        on ? "bg-white/[0.07] text-white" : "text-zinc-300",
                      )}
                    >
                      <Icon className={cn("size-4 shrink-0", on ? "text-gold" : "text-zinc-500")} />
                      <span className="min-w-0 flex-1 truncate">{it.label}</span>
                      {on && <CornerDownLeft className="size-3.5 shrink-0 text-zinc-500" />}
                    </div>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-zinc-500">
                  No match. Try &ldquo;pricing&rdquo;, &ldquo;relocate&rdquo; or &ldquo;Spanish&rdquo;.
                </li>
              )}
            </ul>

            <div className="flex items-center justify-between gap-3 border-t border-hairline px-5 py-2.5 text-[11px] text-zinc-600">
              <span>↑↓ to move · Enter to open · Esc to close</span>
              <span>Pre-written answers, no AI</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
