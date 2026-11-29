import type { CSSProperties } from "react";
import { hero, site } from "@/lib/content";

/*
 * "Hi, I'm Nick." typed out, then the one-line intro. Server-rendered and animated in CSS only (.type-* in
 * globals.css), so the headline paints on the first frame, before JavaScript, and screen readers get the plain text.
 * Each letter appears in turn with the caret riding the newest one; the caret keeps blinking after the last.
 */

const START = 0.35; // seconds before the first letter
const STEP = 0.075; // seconds per letter

// Hyphenated words (go-to-market) stay whole, so a line never ends on a dangling "go-to-"
const keepHyphenated = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );

export default function Hero() {
  const text = hero.headline.replace("'", "’");
  const chars = [...text];
  // The first name is in the accent blue, like the wordmark
  const nameAt = text.indexOf(site.name.split(" ")[0]);

  return (
    <section id="top" aria-labelledby="hero-title" className="site-wrap pt-[92px] sm:pt-[100px]">
      <h1 id="hero-title" className="font-display text-[clamp(52px,7.2vw,104px)] font-black leading-[0.95] tracking-[-0.015em] text-fg">
        <span className="sr-only">{text}</span>
        <span aria-hidden style={{ "--t0": `${START}s`, "--step": `${STEP}s` } as CSSProperties}>
          {chars.map((ch, i) => (
            <span
              key={i}
              className={`type-ch${i === chars.length - 1 ? " type-last" : ""}${nameAt >= 0 && i >= nameAt ? " text-accent" : ""}`}
              style={{ "--i": i } as CSSProperties}
            >
              {ch}
            </span>
          ))}
        </span>
      </h1>
      <p
        className="type-sub mt-4 max-w-[58ch] text-[17px] leading-relaxed text-fg-2 sm:text-[19px]"
        style={{ "--t": `${START + chars.length * STEP + 0.15}s` } as CSSProperties}
      >
        {keepHyphenated(hero.sub)}
      </p>
    </section>
  );
}
