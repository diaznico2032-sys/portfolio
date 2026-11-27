"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useSite } from "@/components/SiteShell";
import { projects, site, type ProjectId } from "@/lib/content";
import { cn, spring } from "@/lib/utils";

const pillBtn =
  "inline-flex h-9 items-center rounded-full px-4 text-[13px] font-medium whitespace-nowrap transition-colors duration-200";

/** Which project section sits under the 45% line of the viewport. Null while the hero is on screen. */
function useActiveSection(): ProjectId | null {
  const [active, setActive] = useState<ProjectId | null>(null);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let current: ProjectId | null = null;
      for (const p of projects) {
        const el = document.getElementById(p.id);
        if (el && el.getBoundingClientRect().top <= line) current = p.id;
      }
      // Past the last section's bottom (in the footer), keep the last one lit.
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
  const { resumeHref, openContact } = useSite();
  const active = useActiveSection();

  return (
    <header className="nav-in fixed inset-x-0 top-3 z-50 flex justify-center px-4 sm:top-4">
      <nav
        aria-label="Primary"
        className="flex h-12 w-full max-w-[740px] items-center gap-2 rounded-full border border-black/[0.06] bg-white/80 pl-5 pr-1.5 shadow-sm backdrop-blur-xl"
      >
        <a href="#top" className="shrink-0 text-[14px] font-semibold tracking-[-0.01em] text-ink">
          {site.name}
        </a>

        <ul className="mx-auto hidden items-center md:flex">
          {projects.map((p) => {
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
                      className="absolute inset-0 -z-10 rounded-full bg-black/[0.055]"
                    />
                  )}
                  {p.nav}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-0">
          {resumeHref ? (
            <motion.a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.96 }}
              transition={spring}
              className={cn(pillBtn, "text-ink hover:bg-black/[0.05]")}
            >
              Resume
            </motion.a>
          ) : (
            <motion.button
              type="button"
              onClick={() => openContact("resume")}
              whileTap={{ scale: 0.96 }}
              transition={spring}
              className={cn(pillBtn, "text-ink hover:bg-black/[0.05]")}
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
            className={cn(pillBtn, "bg-ink text-white hover:bg-[#333336]")}
          >
            Contact
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
