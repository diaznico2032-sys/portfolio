"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

/*
 * Clear at the top, frosted glass once the page scrolls under it, and light text while it sits over a section marked
 * data-nav-dark. Both are read from the browser through useSyncExternalStore; no per-frame work.
 */

const NAV_Y = 40; // the bar's vertical centre, in px from the top of the viewport

let darkNow = false;
const darkListeners = new Set<() => void>();
let observer: IntersectionObserver | null = null;
let visible = new Set<Element>();

function subscribeDark(notify: () => void) {
  darkListeners.add(notify);
  if (!observer) {
    // A 1px band at the bar's height: any dark section crossing it is "under" the nav.
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        const next = visible.size > 0;
        if (next !== darkNow) {
          darkNow = next;
          darkListeners.forEach((l) => l());
        }
      },
      { rootMargin: `-${NAV_Y}px 0px -${Math.max(0, window.innerHeight - NAV_Y - 1)}px 0px` },
    );
    document.querySelectorAll("[data-nav-dark]").forEach((el) => observer!.observe(el));
  }
  return () => {
    darkListeners.delete(notify);
    if (!darkListeners.size && observer) {
      observer.disconnect();
      observer = null;
      visible = new Set();
      darkNow = false;
    }
  };
}

function subscribeScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

const link = "rounded-full px-3 py-2 text-[14px] font-medium transition-colors duration-200 hover:bg-[var(--nav-hover)]";

export default function Nav({ resumeHref }: { resumeHref: string | null }) {
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 8, () => false);
  const dark = useSyncExternalStore(subscribeDark, () => darkNow, () => false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 sm:top-4">
      <div className="site-wrap">
      <nav
        aria-label="Primary"
        data-scrolled={scrolled || undefined}
        data-tone={dark ? "dark" : "light"}
        className={cn(
          "nav-bar pointer-events-auto -mx-2 flex h-14 items-center gap-1 rounded-full px-2 sm:-mx-5",
          dark ? "text-[#f4f5f7] [--nav-hover:rgb(255_255_255/0.08)]" : "text-[#0c0d10] [--nav-hover:rgb(12_13_16/0.05)]",
        )}
      >
        <Link href="/" className="rounded-full px-3 py-2 text-[15px] font-semibold tracking-[-0.01em]">
          {site.name}
        </Link>
        <div className="ml-auto flex items-center">
          <Link href="/#work" className={link}>
            Work
          </Link>
          <Link href="/#about" className={cn(link, "max-[380px]:hidden")}>
            About
          </Link>
          <a href={`mailto:${site.email}`} className={cn(link, "max-sm:hidden")}>
            Email
          </a>
          {resumeHref && (
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "ml-1 inline-flex h-10 items-center rounded-full px-4 text-[14px] font-medium transition-colors duration-200",
                dark ? "bg-white text-[#0c0d10] hover:bg-white/90" : "bg-[#0c0d10] text-white hover:bg-[#0c0d10]/85",
              )}
            >
              Resume
            </a>
          )}
        </div>
      </nav>
      </div>
    </header>
  );
}
