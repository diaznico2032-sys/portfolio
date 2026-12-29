import type { ReactNode } from "react";

/** Small label above an instrument panel, in sentence case. No hooks, so it renders on the server or inside a client widget. */
export function PanelLabel({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <p className="text-[12.5px] font-medium text-fg-2">{children}</p>
      {right}
    </div>
  );
}
