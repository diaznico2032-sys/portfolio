"use client";

import { motion, type Variants } from "framer-motion";
import { createContext, useContext, type ReactNode } from "react";
import { cn, spring } from "@/lib/utils";

/** The project's live widget, which SiteShell hands to whichever case study its drawer is showing. */
export const LiveWidget = createContext<ReactNode>(null);

const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } };
const rise: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: spring } };

/** Wraps a case study so its blocks fade up in sequence as the modal opens. */
export function CaseBody({ children }: { children: ReactNode }) {
  return (
    <motion.article variants={stagger} initial="hidden" animate="show" className="text-ink">
      {children}
    </motion.article>
  );
}

export function Block({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={rise} className={className}>
      {children}
    </motion.div>
  );
}

/** Title and intro, then the project's live widget (when there is one), before the rest of the case study. */
export function CaseHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: ReactNode }) {
  const live = useContext(LiveWidget);
  return (
    <>
      <Block>
        <p className="text-[13px] font-medium text-slate">{eyebrow}</p>
        <h2 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">{title}</h2>
        <p className="mt-4 text-[17px] leading-relaxed text-slate sm:text-lg">{intro}</p>
      </Block>
      {live && (
        <Block className="mt-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Try it</p>
          <div className="@container mt-3 rounded-[24px] border border-hairline bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">{live}</div>
        </Block>
      )}
    </>
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <Block className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="rounded-2xl border border-hairline bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <p className="font-mono text-[20px] font-medium tracking-tight text-ink">{s.value}</p>
          <p className="mt-1 text-[12px] leading-snug text-slate">{s.label}</p>
        </div>
      ))}
    </Block>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Block className="mt-12">
      <h3 className="text-[21px] font-semibold tracking-[-0.015em]">{title}</h3>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate">{children}</div>
    </Block>
  );
}

export function Steps({ steps }: { steps: { label: string; title: string; body: string }[] }) {
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => (
        <li key={s.label} className="flex gap-4 rounded-2xl bg-frame-2 px-4 py-3.5">
          <span className="mt-0.5 font-mono text-[12px] text-mute">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <p className="text-[15px] font-medium text-ink">
              {s.title} <span className="ml-1 font-mono text-[11px] font-normal tracking-[0.06em] text-mute">{s.label}</span>
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-slate">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Bullets({ items, tone }: { items: ReactNode[]; tone?: "pass" | "fail" }) {
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden
            className={cn(
              "mt-[9px] size-1.5 shrink-0 rounded-full",
              tone === "pass" ? "bg-pass" : tone === "fail" ? "bg-fail" : "bg-black/30",
            )}
          />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Table({ head, rows, numeric }: { head: string[]; rows: ReactNode[][]; numeric?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-hairline bg-white">
      <table className="w-full min-w-[480px] text-left text-[13.5px]">
        <thead>
          <tr className="border-b border-hairline text-[12px] text-slate">
            {head.map((h) => (
              <th key={h} className="px-4 py-2.5 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-hairline last:border-0">
              {r.map((c, j) => (
                <td key={j} className={cn("px-4 py-2.5 align-top", j === 0 ? "text-ink" : "text-slate", numeric && j > 0 && "font-mono")}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <span key={s} className="rounded-full bg-black/[0.05] px-3 py-1 text-[12.5px] text-ink">
          {s}
        </span>
      ))}
    </div>
  );
}

export function LinkRow({ children }: { children: ReactNode }) {
  return <Block className="mt-12 flex flex-wrap gap-2 border-t border-hairline pt-8">{children}</Block>;
}
