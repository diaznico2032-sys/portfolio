import type { ReactNode } from "react";

export type MetricPart = { prefix?: string; value?: number; decimals?: number; suffix?: string; text?: string };

function fmt(p: MetricPart) {
  if (p.text !== undefined) return p.text;
  const n = (p.value ?? 0).toLocaleString("en-US", { minimumFractionDigits: p.decimals ?? 0, maximumFractionDigits: p.decimals ?? 0 });
  return `${p.prefix ?? ""}${n}${p.suffix ?? ""}`;
}

/** Pass 1: plain list. The scroll-pinned version replaces this in pass 2. */
export function PinSteps({ heading, steps }: { heading: ReactNode; steps: ReactNode[] }) {
  return (
    <div className="sc-pin">
      {heading}
      <div className="sc-broke-list">{steps}</div>
    </div>
  );
}

export function Metric({ label, note, parts, highlight }: { label: ReactNode; note: ReactNode; parts: MetricPart[]; highlight?: boolean }) {
  return (
    <li className={`sc-metric${highlight ? " is-highlight" : ""}`}>
      <p className="sc-metric-label">{label}</p>
      <p className="sc-metric-value">{parts.map(fmt).join("")}</p>
      <p className="sc-metric-note">{note}</p>
    </li>
  );
}
