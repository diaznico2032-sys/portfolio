import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Building blocks for the project pages. Server-safe: no hooks, no motion. */

export function Section({ title, id, children, className }: { title: string; id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("site-wrap scroll-mt-24 py-12 sm:py-16", className)}>
      <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.03em] sm:text-[34px]">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("max-w-[68ch] space-y-4 text-[16px] leading-relaxed text-fg-2", className)}>{children}</div>;
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-[20px] bg-white p-5 shadow-[var(--shadow-e2)] ring-1 ring-line sm:p-7", className)}>{children}</div>;
}

export function Numbered({ items }: { items: ReactNode[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-[20px] bg-line ring-1 ring-line md:grid-cols-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-4 bg-white px-5 py-5 sm:px-6 md:[&:last-child:nth-child(odd)]:col-span-2">
          <span className="font-mono text-[12px] leading-6 text-fg-3">{String(i + 1).padStart(2, "0")}</span>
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
    <div className="overflow-x-auto rounded-[14px] bg-white ring-1 ring-line">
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
    <p className={cn("rounded-[14px] bg-well px-4 py-3 text-[14px] leading-relaxed text-fg-2 ring-1 ring-line", className)}>
      <span className="mr-2 font-mono text-[12px] text-accent">{label}</span>
      {children}
    </p>
  );
}
