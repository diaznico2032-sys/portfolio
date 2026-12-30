"use client";

import Link from "next/link";
import { useCallback, useRef, useSyncExternalStore } from "react";
import { GlassLayers } from "@/components/ui/liquid-glass";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

/*
 * Clear at the top, liquid glass once the page scrolls under it, and light text while it sits over a section marked
 * data-nav-dark (STYLE_GUIDE.md §2). Both are read with IntersectionObservers through useSyncExternalStore: no scroll
 * listener, no per-frame work, and a re-render only when one of the two booleans flips.
 */

let scrolledNow = false;

const NAV_Y = 40; // the bar's vertical centre, in px from the top of the viewport

let darkNow = false;
const darkListeners = new Set<() => void>();
let observer: IntersectionObserver | null = null;
let visible = new Set<Element>();
let resizeFrame = 0;

function setDark(next: boolean) {
  if (next === darkNow) return;
  darkNow = next;
  darkListeners.forEach((l) => l());
}

// A 1px band at the bar's height: any dark section crossing it is "under" the nav. The band is measured from the
// viewport height, so it is rebuilt when the window resizes.
function observe() {
  observer?.disconnect();
  visible = new Set();
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setDark(visible.size > 0);
    },
    { rootMargin: `-${NAV_Y}px 0px -${Math.max(0, window.innerHeight - NAV_Y - 1)}px 0px` },
  );
  document.querySelectorAll("[data-nav-dark]").forEach((el) => observer!.observe(el));
}

function onResize() {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(observe);
}

function subscribeDark(notify: () => void) {
  darkListeners.add(notify);
  if (!observer) {
    observe();
    window.addEventListener("resize", onResize, { passive: true });
  }
  return () => {
    darkListeners.delete(notify);
    if (!darkListeners.size && observer) {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      observer = null;
      visible = new Set();
      darkNow = false;
    }
  };
}

const link = "press inline-flex h-11 items-center rounded-full px-3 text-[14px] font-medium hover:bg-[var(--nav-hover)]";

export default function Nav({ resumeHref }: { resumeHref: string | null }) {
  // An 8px sentinel at the top of the document: once it leaves the viewport, the page has scrolled under the nav.
  const sentinel = useRef<HTMLSpanElement>(null);
  const subscribeScrolled = useCallback((notify: () => void) => {
    const el = sentinel.current;
    if (!el) return () => {};
    const io = new IntersectionObserver(([e]) => {
      scrolledNow = !e.isIntersecting;
      notify();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const scrolled = useSyncExternalStore(subscribeScrolled, () => scrolledNow, () => false);
  const dark = useSyncExternalStore(subscribeDark, () => darkNow, () => false);

  return (
    <>
    <span ref={sentinel} aria-hidden className="pointer-events-none absolute left-0 top-0 h-2 w-px" />
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 sm:top-4">
      <div className="site-wrap">
      <nav
        aria-label="Primary"
        data-scrolled={scrolled || undefined}
        data-tone={dark ? "dark" : "light"}
        className={cn(
          "nav-bar lg pointer-events-auto -mx-2 flex h-14 items-center gap-1 rounded-full px-1.5 sm:-mx-5",
          dark ? "text-[#f4f5f7] [--nav-hover:rgb(255_255_255/0.08)]" : "text-[#0b0c0f] [--nav-hover:rgb(12_13_16/0.05)]",
        )}
      >
        <GlassLayers tone="both" />
        <Link href="/" className="inline-flex h-11 items-center rounded-full px-3 text-[15px] font-semibold tracking-[-0.01em]">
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
                "press ml-1 inline-flex h-11 items-center rounded-full px-4 text-[14px] font-medium",
                dark
                  ? "bg-[#fcfcfd] text-[#0b0c0f] shadow-[inset_0_-1px_0_rgb(12_13_16/0.12)] hover:bg-[#fcfcfd]/90"
                  : "bg-[#0b0c0f] text-[#fcfcfd] shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(12_13_16/0.2)] hover:bg-[#0b0c0f]/85",
              )}
            >
              Resume
            </a>
          )}
        </div>
      </nav>
      </div>
    </header>
    </>
  );
}
