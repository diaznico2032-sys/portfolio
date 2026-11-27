"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useSite } from "@/components/SiteShell";
import { flagship, site } from "@/lib/content";
import { cn, spring } from "@/lib/utils";

const pillBtn =
  "inline-flex h-9 items-center rounded-full px-4 text-[13px] font-medium whitespace-nowrap transition-colors duration-200";

const noop = () => () => {};

/** Id of the [data-section] tile under the 45% line of the viewport. Null while the hero is on screen. */
function useActiveSection(): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let current: string | null = null;
      for (const el of document.querySelectorAll<HTMLElement>("main section[id]")) {
        if (el.id !== "top" && el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}

export default function Nav() {
  const { resumeHref, openContact, openPalette } = useSite();
  const active = useActiveSection();
  const mac = useSyncExternalStore(noop, () => /Mac|iPhone|iPad/.test(navigator.userAgent), () => true);

  return (
    <header className="nav-in fixed inset-x-0 top-3 z-50 flex justify-center px-4 sm:top-4">
      <nav
        aria-label="Primary"
        className="flex h-12 w-full max-w-[780px] items-center gap-2 rounded-full border border-white/80 bg-white/65 pl-5 pr-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_8px_24px_-12px_rgba(15,23,42,0.18)] backdrop-blur-2xl backdrop-saturate-[180%]"
      >
        <a href="#top" className="shrink-0 text-[14px] font-semibold tracking-[-0.01em] text-ink">
          {site.name}
        </a>

        <ul className="mx-auto hidden items-center md:flex">
          {flagship.map((p) => {
            const on = active === p.id;
            return (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "relative block rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-200",
                    on ? "text-ink" : "text-slate hover:text-ink",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-active"
                      transition={spring}
                      className="absolute inset-0 -z-10 rounded-full border border-white/90 bg-white/80 shadow-[inset_0_1px_1px_white,0_2px_8px_-2px_rgba(15,23,42,0.15)]"
                    />
                  )}
                  {p.nav}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-0">
          <motion.button
            type="button"
            onClick={openPalette}
            whileTap={{ scale: 0.94 }}
            transition={spring}
            aria-label="Open command menu"
            className={cn(pillBtn, "gap-1.5 px-3 text-slate hover:bg-white/70 hover:text-ink")}
          >
            <Search size={15} aria-hidden />
            <kbd className="hidden font-mono text-[11px] text-mute sm:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </motion.button>
          {resumeHref ? (
            <motion.a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.96 }}
              transition={spring}
              className={cn(pillBtn, "hidden text-ink hover:bg-white/70 sm:inline-flex")}
            >
              Resume
            </motion.a>
          ) : (
            <motion.button
              type="button"
              onClick={() => openContact("resume")}
              whileTap={{ scale: 0.96 }}
              transition={spring}
              className={cn(pillBtn, "hidden text-ink hover:bg-white/70 sm:inline-flex")}
            >
              Resume
            </motion.button>
          )}
          <motion.button
            type="button"
            onClick={() => openContact()}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={spring}
            className={cn(pillBtn, "bg-ink text-white hover:bg-[#1e293b]")}
          >
            Contact
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
