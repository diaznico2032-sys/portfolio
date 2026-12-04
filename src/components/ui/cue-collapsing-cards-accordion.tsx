"use client";

/**
 * Cue Foundations · Collapsing Cards Accordion (21st.dev, Cue ID cue115)
 * ────────────────────────────────────────────
 * A horizontal accordion where hovering a card expands it with a smooth flex transition while the others collapse
 * to vertical wordmarks. Awwwards-tier premium version: https://cuedesign.space/component/cue115
 *
 * Adapted for this site:
 *  - The cards come from props (wordmark, colour, art, content) instead of the five demo images.
 *  - Desktop cards keep their final width: transforms position them and clipping reveals the open panel.
 *    This avoids resizing the row and laying out its children on every animation frame.
 *  - Styles are scoped to .cc-*: no page-level rules and no font import (the site's Inter and Plex are used).
 *  - Keyboard and screen readers: each card's header is a button (focus or click opens it), and a closed card's
 *    content is inert, so Tab never lands on something you can't see.
 *  - Below 768px the row becomes a column, as in the original's phone layout.
 * ────────────────────────────────────────────
 */

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CollapsingCard = {
  id: string;
  /** The vertical label on a closed card. */
  wordmark: string;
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

  return (
    <>
      <style>{CSS}</style>
      {/* data-surface: the glass nav switches to white text while it is over the cards */}
      <ul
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
              key={c.id}
              className="cc-card"
              data-active={open || undefined}
              style={{ "--cc-color": c.color, "--cc-i": i, "--cc-after": i > activeIdx ? 1 : 0 } as CSSProperties}
              onMouseEnter={() => setActiveIdx(i)}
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
                onFocus={() => setActiveIdx(i)}
              >
                <span className="cc-idx">
                  {pad(i + 1)} / {pad(cards.length)}
                </span>
                <span className="cc-v-title">{c.wordmark}</span>
              </button>
              <div id={panel} className="cc-content" inert={!open}>
                <div className="cc-reveal">{c.content(open)}</div>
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
  --cc-gap: 10px;
  --cc-h: clamp(540px, 80svh, 700px);
  display: flex;
  gap: var(--cc-gap);
  height: var(--cc-h);
  margin: 0;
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
  width: var(--cc-open);
  flex: 0 0 var(--cc-c);
  min-width: 0;
  border-radius: 18px;
  overflow: hidden;
  isolation: isolate;
  contain: layout paint;
  background: var(--cc-color);
  color: #fff;
  cursor: pointer;
  transform: translateX(calc(var(--cc-i) * (var(--cc-c) + var(--cc-gap)) + var(--cc-after) * (var(--cc-open) - var(--cc-c))));
  clip-path: inset(0 calc(100% - var(--cc-c)) 0 0 round 18px);
  /* Keep the six clipped surfaces ready for compositing during rapid switching. */
  will-change: transform, clip-path;
  transition: transform 0.4s cubic-bezier(0.2, 1, 0.3, 1), clip-path 0.4s cubic-bezier(0.2, 1, 0.3, 1);
  animation: cc-arrive 520ms cubic-bezier(.22,1,.36,1) calc(var(--work-delay, 0s) + var(--cc-i) * 45ms) both;
}
@keyframes cc-arrive {
  from { visibility: hidden; opacity: 0; translate: 0 24px; }
  to { visibility: visible; opacity: 1; translate: 0 0; }
}
.cc-card[data-active] {
  clip-path: inset(0 0 0 0 round 18px);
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
  transform: scale(1.04);
  will-change: transform, opacity;
  transition:
    transform 0.4s cubic-bezier(0.2, 1, 0.3, 1),
    opacity 0.3s cubic-bezier(0.2, 1, 0.3, 1);
}
.cc-card[data-active] .cc-art {
  opacity: 1;
  transform: scale(1);
}

/* Closed, the art takes the card's colour (its light and shade kept); open, it shows in its own colours */
.cc-tone {
  position: absolute;
  inset: 0;
  background: var(--cc-color);
  mix-blend-mode: color;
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
    border-radius: 16px;
  }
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
