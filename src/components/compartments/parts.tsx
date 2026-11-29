import type { ReactNode } from "react";

/** Small uppercase label above an instrument panel. No hooks, so it renders on the server or inside a client widget. */
export function PanelLabel({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-fg-3">{children}</p>
      {right}
    </div>
  );
}
