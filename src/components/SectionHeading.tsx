import { Fragment, type ReactNode } from "react";

/**
 * A compact section label in the headline's type: the word in Inter Black, a line of facts beside it in small
 * capitals with blue slashes, and an optional slot on the right (e.g. links). No pitch copy.
 */
export default function SectionHeading({ id, title, facts, children }: { id: string; title: string; facts: string[]; children?: ReactNode }) {
  return (
    <header className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 id={id} className="font-display text-[22px] font-black uppercase leading-none tracking-[0.02em] text-fg sm:text-[26px]">
          {title}
        </h2>
        <p className="flex flex-wrap gap-x-[0.75em] text-[11px] font-medium uppercase tracking-[0.2em] text-fg-2">
          {facts.map((f, i) => (
            <Fragment key={f}>
              {i > 0 && (
                <span aria-hidden className="text-accent">
                  /
                </span>
              )}
              <span>{f}</span>
            </Fragment>
          ))}
        </p>
      </div>
      {children}
    </header>
  );
}
