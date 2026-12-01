"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";

/* ------------------------------------------------------------ reduced motion */

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** True when the visitor asked for less motion. Server render assumes motion is fine. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM).matches,
    () => false,
  );
}

const noopSubscribe = () => () => {};
/** False during server render and hydration, true afterwards. */
function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/** Flips to true the first time the element is at least `amount` visible, and stays true. */
export function useInViewOnce<T extends Element>(amount = 0.25): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setSeen(true), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: amount },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);
  return [ref, seen];
}

/* ----------------------------------------------------------- scroll reveals */

/**
 * Mounted once on the page. Marks the wrapper as "js" (so reveals can start hidden) and adds `.is-in` to every
 * `[data-reveal]` element as it scrolls into view. The CSS only hides anything when motion is allowed.
 */
export function ScrapsMotion() {
  useEffect(() => {
    const root = document.querySelector(".scraps");
    root?.classList.add("sc-js");
    const els = Array.from(document.querySelectorAll<HTMLElement>(".scraps [data-reveal]"));
    // Stagger siblings that arrive together (cards in a grid, rows in a list).
    const counts = new Map<Element, number>();
    for (const el of els) {
      const p = el.parentElement;
      if (!p) continue;
      const n = counts.get(p) ?? 0;
      el.style.setProperty("--rd", String(Math.min(n, 5)));
      counts.set(p, n + 1);
    }
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* ----------------------------------------------------------------- count-up */

export type MetricPart = { prefix?: string; value?: number; decimals?: number; suffix?: string; text?: string };

const fmtNum = (n: number, decimals: number) => n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** A number that counts up once, the first time it scrolls into view. Final value is in the server HTML. */
export function Count({ prefix = "", value, decimals = 0, suffix = "" }: { prefix?: string; value: number; decimals?: number; suffix?: string }) {
  const reduced = useReducedMotion();
  const mounted = useMounted();
  const [ref, seen] = useInViewOnce<HTMLSpanElement>(0.4);
  const liveRef = useRef<HTMLSpanElement>(null);
  // Server HTML and reduced-motion visitors see the final value. Everyone else starts from 0 once hydrated.
  const armed = mounted && !reduced;

  useEffect(() => {
    if (reduced || !armed || !seen) return;
    const el = liveRef.current;
    if (!el) return;
    let raf = 0;
    let lastText = el.textContent;
    const t0 = performance.now();
    const dur = 1500;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const text = `${prefix}${fmtNum(value * eased, decimals)}${suffix}`;
      if (text !== lastText) { el.textContent = text; lastText = text; }
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, armed, seen, value, prefix, decimals, suffix]);

  const final = `${prefix}${fmtNum(value, decimals)}${suffix}`;
  const live = `${prefix}${fmtNum(armed ? 0 : value, decimals)}${suffix}`;
  return (
    <span ref={ref} className={`sc-count${armed ? " is-ready" : ""}`}>
      <span ref={liveRef} aria-hidden>{live}</span>
      <span className="sc-sr">{final}</span>
    </span>
  );
}

export function Metric({ label, note, parts, highlight }: { label: ReactNode; note: ReactNode; parts: MetricPart[]; highlight?: boolean }) {
  return (
    <li className={`sc-metric${highlight ? " is-highlight" : ""}`} data-reveal>
      <p className="sc-metric-label">{label}</p>
      <p className="sc-metric-value">
        {parts.map((p, i) =>
          p.text !== undefined ? (
            <span key={i}>{p.text}</span>
          ) : (
            <Count key={i} prefix={p.prefix} value={p.value ?? 0} decimals={p.decimals} suffix={p.suffix} />
          ),
        )}
      </p>
      <p className="sc-metric-note">{note}</p>
    </li>
  );
}

/* ------------------------------------------------------------ pinned steps */

const PIN_QUERY = "(min-width: 760px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
const subscribePin = (cb: () => void) => {
  const mq = window.matchMedia(PIN_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const STEP_VH = 0.4; // scroll distance, in viewport heights, between one card and the next

/**
 * "What broke": on roomy screens the section pins while the five cards come in one by one as you scroll.
 * Narrow, short or reduced-motion viewports get all five cards at once, unpinned.
 */
export function PinSteps({ heading, steps }: { heading: ReactNode; steps: ReactNode[] }) {
  const n = steps.length;
  const ref = useRef<HTMLDivElement>(null);
  const pinned = useSyncExternalStore(subscribePin, () => window.matchMedia(PIN_QUERY).matches, () => false);
  const [scrolled, setScrolled] = useState(0);
  const active = pinned ? scrolled : n - 1;

  useEffect(() => {
    const el = ref.current;
    if (!pinned || !el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const top = el.getBoundingClientRect().top;
      const step = STEP_VH * window.innerHeight;
      setScrolled(Math.min(n - 1, Math.max(0, Math.floor(-top / step))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    raf = requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned, n]);

  return (
    <div ref={ref} className={`sc-pin${pinned ? " is-pinned" : ""}`} style={pinned ? { height: `${100 + (n - 1) * STEP_VH * 100 + 30}vh` } : undefined}>
      <div className="sc-pin-stick">
        <div className="sc-pin-head">
          {heading}
          {pinned && (
            <p className="sc-label" aria-hidden>
              {active + 1} of {n}
            </p>
          )}
        </div>
        <div className="sc-broke-list">
          {steps.map((s, i) => (
            <div key={i} className={`sc-step${i <= active ? " is-on" : ""}`}>
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
