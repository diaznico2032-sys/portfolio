"use client";

/**
 * Cue Foundations · Collapsing Cards Accordion (21st.dev, Cue ID cue115)
 * ────────────────────────────────────────────
 * A horizontal accordion where hovering a card expands it with a smooth flex transition while the others collapse
 * to vertical wordmarks. Awwwards-tier premium version: https://cuedesign.space/component/cue115
 *
 * Adapted for this site:
 *  - The cards come from props (wordmark, colour, art, content) instead of the five demo images.
 *  - Desktop card shells resize independently; their contents keep a fixed width.
 *    Native rounded overflow avoids animated cutout masks and repeated text layout.
 *  - Styles are scoped to .cc-*: no page-level rules and no font import (the site's Inter and Plex are used).
 *  - Keyboard and screen readers: each card's header is a button (focus or click opens it), and a closed card's
 *    content is inert, so Tab never lands on something you can't see.
 *  - Below 768px the row becomes a column, as in the original's phone layout.
 * ────────────────────────────────────────────
 */

import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type CollapsingCard = {
  id: string;
  /** The vertical label on a closed card. */
  wordmark: string;
  onOpen?: () => void;
  /** The card's background. */
  color: string;
  /** Decorative art behind the content, laid out at the open card's size; closed cards show its middle. */
  art?: ReactNode;
  /** What the open card shows; `open` lets it animate in (e.g. roll a number up) each time the card opens. */
  content: (open: boolean) => ReactNode;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function CollapsingCards({
  cards,
  label,
  defaultIndex = 0,
  height,
  className,
}: {
  cards: CollapsingCard[];
  label: string;
  defaultIndex?: number;
  /** The row's height on wider screens (any CSS length). Default: clamp(540px, 80svh, 700px) */
  height?: string;
  className?: string;
}) {
  const [activeIdx, setActiveIdx] = useState(defaultIndex);
  const uid = useId();
  const rowRef = useRef<HTMLUListElement>(null);
  const shellRefs = useRef<(HTMLLIElement | null)[]>([]);
  const weights = useRef<number[]>(cards.map((_, i) => i === defaultIndex ? 1 : 0));
  const velocities = useRef(cards.map(() => 0));
  const reduce = useReducedMotion();
  const [geometry, setGeometry] = useState<{ closed: number; open: number; desktop: boolean } | null>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const media = window.matchMedia("(min-width: 768px)");
    const measure = () => {
      const width = row.getBoundingClientRect().width;
      const closed = Math.min(120, Math.max(60, width * 0.08));
      const open = width - (cards.length - 1) * (closed + 12);
      setGeometry(previous => previous?.closed === closed && previous.open === open && previous.desktop === media.matches
        ? previous : { closed, open, desktop: media.matches });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    media.addEventListener("change", measure);
    return () => { observer.disconnect(); media.removeEventListener("change", measure); };
  }, [cards.length]);

  useLayoutEffect(() => {
    if (!geometry) return;
    const targets = Array.from({ length: cards.length }, (_, i) => i === activeIdx ? 1 : 0);
    if (weights.current.length !== cards.length) {
      weights.current = [...targets];
      velocities.current = Array<number>(cards.length).fill(0);
    }
    if (!geometry.desktop) {
      weights.current = [...targets];
      velocities.current.fill(0);
      shellRefs.current.forEach(el => { if (el) { el.style.width = ""; el.style.transform = ""; } });
      return;
    }
    const draw = () => {
      let left = 0;
      shellRefs.current.forEach((el, i) => {
        const width = geometry.closed + (geometry.open - geometry.closed) * weights.current[i];
        if (el) {
          el.style.width = `${width}px`;
          el.style.transform = `translate3d(${left}px,0,0)`;
        }
        left += width + 12;
      });
    };
    const snap = () => { weights.current = [...targets]; velocities.current.fill(0); draw(); };
    if (reduce) { snap(); return; }
    draw();
    let frame = 0;
    let previous = performance.now();
    const step = (now: number) => {
      if (document.hidden) { snap(); return; }
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      const omega = 18;
      const decay = Math.exp(-omega * dt);
      // One critically damped solver; retargeting preserves each panel's velocity.
      weights.current = weights.current.map((weight, i) => {
        const offset = weight - targets[i];
        const c = velocities.current[i] + omega * offset;
        const next = targets[i] + (offset + c * dt) * decay;
        velocities.current[i] = (velocities.current[i] - omega * c * dt) * decay;
        if (next < 0 || next > 1) velocities.current[i] = 0;
        return Math.min(1, Math.max(0, next));
      });
      const total = weights.current.reduce((sum, value) => sum + value, 0);
      if (total > 0) weights.current = weights.current.map(value => value / total);
      // Positions derive from widths in this same frame, so gaps cannot drift.
      draw();
      const settled = weights.current.every((value, i) => Math.abs(value - targets[i]) < 0.0001 && Math.abs(velocities.current[i]) < 0.003);
      if (settled) snap();
      else frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [activeIdx, geometry, reduce, cards.length]);

  return (
    <>
      <style>{CSS}</style>
      {/* data-surface: the glass nav switches to white text while it is over the cards */}
      <ul
        ref={rowRef}
        aria-label={label}
        data-surface="dark"
        className={cn("cc-cards", className)}
        style={{ "--cc-n": cards.length - 1, ...(height && { "--cc-h": height }) } as CSSProperties}
      >
        {cards.map((c, i) => {
          const open = i === activeIdx;
          const panel = `${uid}-${c.id}`;
          return (
            <li
              ref={el => { shellRefs.current[i] = el; }}
              key={c.id}
              className="cc-card"
              data-active={open || undefined}
              data-spring={geometry?.desktop || undefined}
              style={{ "--cc-color": c.color, "--cc-i": i, "--cc-after": i > activeIdx ? 1 : 0 } as CSSProperties}
              onPointerMove={(event) => {
                // Moving panels must not select themselves beneath a stationary pointer.
                if (event.pointerType === "mouse") setActiveIdx(i);
              }}
            >
              <div
                className="cc-panel"
                style={c.onOpen ? { cursor: "pointer" } : undefined}
                onClick={c.onOpen}
              >
              {c.art && (
                <div aria-hidden className="cc-art">
                  {c.art}
                  <span className="cc-tone" />
                </div>
              )}
              <button
                type="button"
                className="cc-head"
                aria-expanded={open}
                aria-controls={panel}
                onClick={() => setActiveIdx(i)}
                onFocus={event => {
                  if (!c.onOpen || event.currentTarget.matches(":focus-visible")) setActiveIdx(i);
                }}
              >
                <span className="cc-idx">
                  {pad(i + 1)} / {pad(cards.length)}
                </span>
                <span className="cc-v-title">{c.wordmark}</span>
              </button>
              <div id={panel} className="cc-content" inert={!open}>
                <div className="cc-reveal">{c.content(open)}</div>
              </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

const CSS = `
.cc-cards {
  position: relative;
  overflow: clip;
  --cc-gap: 12px;
  --cc-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --cc-h: clamp(540px, 80svh, 700px);
  display: flex;
  gap: var(--cc-gap);
  height: var(--cc-h);
  padding: 0;
  list-style: none;
  container-type: inline-size;
}

/* --cc-c: a closed card's width. --cc-open: the open card's, the rest of the row. --cc-art-h: the art's height, for art that sizes itself to it. */
.cc-card {
  --cc-c: clamp(60px, 8cqw, 120px);
  --cc-open: calc(100cqw - var(--cc-n) * (var(--cc-c) + var(--cc-gap)));
  --cc-open-h: 100%;
  --cc-art-h: var(--cc-h);
  position: absolute;
  inset: 0 auto 0 0;
  width: var(--cc-c);
  flex: 0 0 var(--cc-c);
  min-width: 0;
  /* Each card owns its rounded edge, including throughout staggered entrances. */
  overflow: hidden;
  border-radius: 24px;
  contain: layout paint;
  isolation: isolate;
  color: #fff;
  cursor: pointer;
  transform: translateX(calc(var(--cc-i) * (var(--cc-c) + var(--cc-gap)) + var(--cc-after) * (var(--cc-open) - var(--cc-c))));
  will-change: transform;
  transition: transform 0.56s var(--cc-ease), width 0.56s var(--cc-ease);
  animation: cc-arrive 720ms var(--cc-ease) calc(var(--work-delay, 0s) + var(--cc-i) * 55ms) both;
}
.cc-panel {
  position: absolute;
  inset: 0;
  width: var(--cc-open);
  /* Reuse the content surface while the outer shell reveals it. */
  transform: translateZ(0);
  contain: layout paint;
  background: var(--cc-color);
}
.cc-card[data-spring] { transition: none; }
@keyframes cc-arrive {
  from { visibility: hidden; opacity: 0; translate: 0 30px; }
  to { visibility: visible; opacity: 1; translate: 0 0; }
}
.cc-card[data-active] {
  width: var(--cc-open);
  cursor: default;
}

/* The art is the open card's size and centred, so a closed card shows its middle and opening reveals the rest */
.cc-art {
  position: absolute;
  z-index: 0;
  top: 50%;
  left: 50%;
  width: var(--cc-open);
  height: var(--cc-open-h);
  translate: -50% -50%;
  opacity: 0.5;
  transform: translateY(5px);
  transition: opacity 0.4s ease-out, transform 0.8s var(--cc-ease);
}
.cc-card[data-active] .cc-art {
  opacity: 1;
  transform: translateY(-3px);
}

/* Closed, the art takes the card's colour (its light and shade kept); open, it shows in its own colours */
.cc-tone {
  position: absolute;
  inset: 0;
  background: var(--cc-color);
  opacity: 0.35;
  pointer-events: none;
  transition: opacity 0.3s cubic-bezier(0.2, 1, 0.3, 1);
}
.cc-card[data-active] .cc-tone {
  opacity: 0;
}

/* The whole closed card is its button; an open card lets clicks through to its content */
.cc-head {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: inherit;
}
.cc-card[data-active] .cc-head {
  pointer-events: none;
}
.cc-head:focus-visible {
  outline: 2px solid #fff;
  outline-offset: -5px;
}

.cc-idx {
  position: absolute;
  top: 22px;
  left: 22px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  line-height: 1;
  white-space: nowrap;
}

.cc-v-title {
  position: absolute;
  left: 22px;
  bottom: 24px;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-family: var(--font-display);
  font-weight: 900;
  font-size: clamp(22px, 2.3cqw, 32px);
  line-height: 1;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  white-space: nowrap;
  transition: opacity 0.2s ease;
}
.cc-card[data-active] .cc-v-title {
  opacity: 0;
}

.cc-content {
  position: absolute;
  z-index: 3;
  left: 0;
  bottom: 0;
  width: var(--cc-open);
  height: var(--cc-open-h);
  padding: 26px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  pointer-events: none;
}
.cc-card[data-active] .cc-content {
  pointer-events: auto;
}

/* Fills the content box (so anything the content pins with position: absolute stays put while this slides) */
.cc-reveal {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.22s ease 0.06s,
    transform 0.32s cubic-bezier(0.2, 1, 0.3, 1) 0.06s;
}
.cc-card:not([data-active]) .cc-reveal {
  transition-delay: 0s;
}
.cc-card[data-active] .cc-reveal {
  opacity: 1;
  transform: none;
}

/* Phones: a column of bars; the open one is --cc-open-h tall */
@media (max-width: 767px) {
  .cc-cards {
    --cc-gap: 8px;
    border-radius: 0;
    flex-direction: column;
    height: auto;
    container-type: normal;
  }
  .cc-card {
    position: relative;
    inset: auto;
    width: auto;
    transform: none;
    clip-path: none;
    will-change: auto;
    transition: flex-basis 0.36s cubic-bezier(0.2, 1, 0.3, 1);
    --cc-c: 72px;
    --cc-open: 100%;
    --cc-open-h: 470px;
    --cc-art-h: var(--cc-open-h);
  }
  .cc-card { border-radius: 20px; }
  .cc-card[data-active] { width: auto; }
  .cc-card[data-active] {
    flex-basis: var(--cc-open-h);
  }
  .cc-idx {
    top: 30px;
    left: auto;
    right: 20px;
  }
  .cc-v-title {
    top: 23px;
    left: 20px;
    bottom: auto;
    writing-mode: horizontal-tb;
    transform: none;
    font-size: 26px;
  }
  .cc-content {
    padding: 20px;
  }
  /* A closed bar is only its colour and name */
  .cc-card:not([data-active]) .cc-art {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cc-card { animation: none; will-change: auto; }
  .cc-art { will-change: auto; }
  .cc-card,
  .cc-art,
  .cc-tone,
  .cc-reveal,
  .cc-v-title {
    transition-duration: 0.15s !important;
    transition-delay: 0s !important;
  }
}
`;
