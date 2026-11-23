"use client";

import { Search, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { useSite } from "@/components/SiteProvider";
import { useBriefMode } from "@/lib/useBriefMode";
import { useShortcutLabel } from "@/lib/useShortcutLabel";
import { cn } from "@/lib/utils";

function EasternClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "America/New_York",
    });
    const tick = () => setTime(fmt.format(new Date()));
    const first = window.setTimeout(tick, 0);
    const iv = window.setInterval(tick, 15_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(iv);
    };
  }, []);

  return (
    <span className="font-mono tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"} ET
    </span>
  );
}

const linkCls = "rounded-md px-2.5 py-1 text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100";

export default function SiteHeader() {
  const { openContact, openPalette } = useSite();
  const [brief, setBrief] = useBriefMode();
  const shortcut = useShortcutLabel();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-obsidian via-obsidian/75 to-transparent" />
      <div className="relative mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg border border-hairline bg-obsidian/90 px-2.5 py-1.5 transition-colors hover:border-hairline-strong"
        >
          <span className="grid size-6 place-items-center rounded-md bg-gold font-mono text-[11px] font-bold text-obsidian">ND</span>
          <span className="hidden text-[13px] text-zinc-300 sm:inline">Nick Diaz</span>
        </a>

        <nav
          aria-label="Primary"
          className="flex items-center gap-0.5 rounded-lg border border-hairline bg-obsidian/90 p-1 text-[13px]"
        >
          {!brief && (
            <>
              <a href="#work" className={cn(linkCls, "hidden sm:inline")}>
                Work
              </a>
              <a href="#story" className={cn(linkCls, "hidden sm:inline")}>
                Why me
              </a>
            </>
          )}
          <button
            type="button"
            onClick={openPalette}
            aria-label={`Ask me anything (${shortcut})`}
            className={cn(linkCls, "inline-flex items-center gap-1.5")}
          >
            <Search className="size-3.5" />
            <span className="hidden md:inline">Ask</span>
            <kbd className="hidden rounded border border-hairline-strong px-1 font-mono text-[10px] text-zinc-500 md:inline" suppressHydrationWarning>
              {shortcut}
            </kbd>
          </button>
          <button type="button" onClick={openContact} className={linkCls}>
            Contact
          </button>
          <button
            type="button"
            onClick={() => setBrief(!brief)}
            aria-pressed={brief}
            className={cn(
              "ml-0.5 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors",
              brief ? "bg-zinc-100 text-obsidian hover:bg-white" : "bg-gold/15 text-gold hover:bg-gold/25",
            )}
          >
            <Timer className="size-3.5" />
            {brief ? "Full site" : "60-sec brief"}
          </button>
          <span className="hidden border-l border-hairline px-2.5 py-1 text-[11px] text-zinc-600 lg:inline">
            <EasternClock />
          </span>
        </nav>
      </div>
    </header>
  );
}
