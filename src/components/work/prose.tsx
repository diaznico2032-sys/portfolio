import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Building blocks for the project pages (STYLE_GUIDE.md §3-4, §7). Server-safe: no hooks, no motion.
   Sections are 64px apart on phones and 96px apart from 640px up. */

export function Section({ title, id, children, className }: { title: string; id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("site-wrap scroll-mt-24 py-8 sm:py-12", className)}>
      <h2 className="text-[clamp(32px,4vw,44px)] font-semibold leading-none tracking-[-0.035em]">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("max-w-[65ch] space-y-4 text-[16px] leading-[1.6] text-fg-2", className)}>{children}</div>;
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("card rounded-[24px] p-6 sm:p-8", className)}>{children}</div>;
}

export function Numbered({ items }: { items: ReactNode[] }) {
  return (
    <ol className="card grid overflow-hidden rounded-[24px] md:grid-cols-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-4 border-b border-line p-6 last:border-0 md:odd:border-r md:[&:nth-last-child(2):nth-child(odd)]:border-b-0 md:[&:last-child:nth-child(odd)]:col-span-2 md:[&:last-child:nth-child(odd)]:border-r-0">
          <span className="w-4 shrink-0 font-mono text-[12px] leading-6 text-fg-3">{i + 1}</span>
          <span className="text-[15px] leading-relaxed text-fg-2">{it}</span>
        </li>
      ))}
    </ol>
  );
}

export function Bullets({ items, tone }: { items: ReactNode[]; tone?: "pass" | "fail" }) {
  return (
    <ul className="space-y-2.5 text-[15px] leading-relaxed text-fg-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden
            className={cn("mt-[9px] size-1.5 shrink-0 rounded-full", tone === "pass" ? "bg-pass" : tone === "fail" ? "bg-fail" : "bg-fg-3")}
          />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Table({ head, rows, numeric }: { head: string[]; rows: ReactNode[][]; numeric?: boolean }) {
  return (
    <div className="card overflow-x-auto rounded-[20px]">
      <table className="w-full min-w-[520px] text-left text-[14px]">
        <thead>
          <tr className="border-b border-line text-[12px] text-fg-3">
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-mono font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-0">
              {r.map((c, j) => (
                <td key={j} className={cn("px-4 py-3 align-top", j === 0 ? "text-fg" : "text-fg-2", numeric && j > 0 && "font-mono text-[13px]")}>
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

/** A side note that sits next to the number it qualifies. */
export function Note({ label = "Caveat", children, className }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("well rounded-[16px] px-4 py-3 text-[14px] leading-relaxed text-fg-2", className)}>
      <span className="mr-2 font-mono text-[12px] font-medium text-fg">{label}</span>
      {children}
    </p>
  );
}
