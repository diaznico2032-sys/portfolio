"use client";

import { motion, type Variants } from "framer-motion";
import { Check, Link2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Modal from "@/components/Modal";
import type { ProjectDetail, Section } from "@/lib/content";
import { cn } from "@/lib/utils";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

export const modalItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 28 } },
};
const item = modalItem;

type ProjectModalProps = {
  project: ProjectDetail | null;
  onClose: () => void;
  /** Shareable hash for the "Copy link" button. */
  slug?: string;
  /** Optional live widget rendered inside the dialog (re-uses the tile's interactive). */
  showcase?: ReactNode;
  /** Custom case-study body. Replaces the default showcase + sections. */
  body?: ReactNode;
};

function CopyLinkButton({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the URL bar already shows the link */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Link copied" : "Copy link to this case study"}
      className="absolute right-16 top-4 z-20 inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline bg-obsidian/70 px-3 text-xs text-zinc-400 backdrop-blur transition-colors hover:border-hairline-strong hover:text-white"
    >
      {copied ? <Check className="size-3.5 text-gold" /> : <Link2 className="size-3.5" />}
      <span className="hidden sm:inline">{copied ? "Copied" : "Copy link"}</span>
    </button>
  );
}

/** Section wrapper used by the default body and by custom case studies. */
export function ModalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <motion.section variants={item}>
      <h3 className="mb-3 text-base font-semibold tracking-[-0.01em] text-zinc-100">{heading}</h3>
      {children}
    </motion.section>
  );
}

export default function ProjectModal({ project, onClose, slug, showcase, body }: ProjectModalProps) {
  const titleId = project ? `modal-title-${project.id}` : "modal-title";

  return (
    <Modal open={project !== null} onClose={onClose} labelledBy={titleId} className="sm:max-w-3xl">
      {project && (
        <motion.div variants={list} initial="hidden" animate="show" className="relative">
          {slug && <CopyLinkButton slug={slug} />}
          {/* Header */}
          <div className="relative overflow-hidden border-b border-hairline px-6 pb-7 pt-8 sm:px-10 sm:pt-10">
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-gold/10 blur-3xl" />
            <motion.p variants={item} className="text-sm text-zinc-500">
              {project.kicker}
            </motion.p>
            <motion.h2
              variants={item}
              id={titleId}
              className="mt-3 pr-24 text-3xl font-semibold tracking-[-0.03em] text-white sm:pr-32 sm:text-4xl"
            >
              {project.title}
            </motion.h2>
            <motion.p variants={item} className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-zinc-400">
              {project.tagline}
            </motion.p>

            <motion.dl variants={item} className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-hairline bg-obsidian/60 px-3 py-3 sm:px-4">
                  <dt className="text-xs text-zinc-500">{m.label}</dt>
                  <dd
                    className={cn(
                      "mt-1.5 font-mono text-sm font-medium text-zinc-100 sm:text-base",
                      m.tone === "gold" && "text-gold",
                      m.tone === "azure" && "text-azure",
                    )}
                  >
                    {m.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Body */}
          <div className="space-y-9 px-6 py-8 sm:px-10">
            {body ?? (
              <>
                {showcase && (
                  <motion.div variants={item} className="rounded-2xl border border-hairline bg-obsidian/50 p-4 sm:p-5">
                    <p className="mb-3 text-sm font-medium text-zinc-300">Try it</p>
                    {showcase}
                  </motion.div>
                )}

                {project.sections.map((s) => (
                  <ModalSection key={s.heading} heading={s.heading}>
                    <SectionBody section={s} />
                  </ModalSection>
                ))}
              </>
            )}

            {project.stack.length > 0 && (
              <motion.div variants={item}>
                <h3 className="mb-3 text-base font-semibold tracking-[-0.01em] text-zinc-100">Built with</h3>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {project.footnote && (
              <motion.p variants={item} className="border-t border-hairline pt-5 text-xs leading-relaxed text-zinc-500">
                * {project.footnote}
              </motion.p>
            )}
          </div>
        </motion.div>
      )}
    </Modal>
  );
}

export function SectionBody({ section }: { section: Section }) {
  switch (section.kind) {
    case "text":
      return <p className="max-w-[68ch] text-[15px] leading-relaxed text-zinc-300">{section.body}</p>;

    case "bullets":
      return (
        <ul className="space-y-2.5">
          {section.items.map((it) => (
            <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-zinc-300">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-gold shadow-[0_0_10px_rgba(251,191,22,0.8)]" />
              {it}
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="relative space-y-3">
          {section.steps.map((st, i) => (
            <li
              key={st.title}
              className="group relative grid grid-cols-[auto_1fr] gap-4 rounded-xl border border-hairline bg-obsidian/40 p-4 transition-colors hover:border-gold/30"
            >
              <div className="flex flex-col items-center">
                <span className="grid h-6 min-w-12 place-items-center rounded-md border border-gold/25 bg-gold/10 px-2 font-mono text-[10px] text-gold">
                  {st.label}
                </span>
                {i < section.steps.length - 1 && <span className="mt-2 w-px flex-1 bg-linear-to-b from-gold/30 to-transparent" />}
              </div>
              <div>
                <p className="font-medium text-zinc-100">{st.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">{st.body}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "timeline":
      return (
        <ol className="relative ml-1.5 border-l border-hairline-strong">
          {section.entries.map((e) => (
            <li key={e.org} className="relative pb-7 pl-6 last:pb-0">
              <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border border-gold/60 bg-obsidian shadow-[0_0_12px_rgba(251,191,22,0.5)]" />
              <p className="text-xs text-azure">{e.period}</p>
              <p className="mt-1 font-medium text-zinc-100">
                {e.role} <span className="text-zinc-500">· {e.org}</span>
              </p>
              <ul className="mt-2 space-y-1.5">
                {e.points.map((p) => (
                  <li key={p} className="text-sm leading-relaxed text-zinc-400">
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      );

    case "groups":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {section.groups.map((g) => (
            <div key={g.name} className="rounded-xl border border-hairline bg-obsidian/40 p-4">
              <p className="text-sm font-medium text-gold">{g.name}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <li key={t} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-xs text-zinc-300">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
  }
}
