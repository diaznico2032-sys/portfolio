import type { CSSProperties, ReactNode } from "react";
import { hero, site } from "@/lib/content";

/*
 * "Hi, I'm Nick." typed out, then the intro typed after it. Server-rendered and animated in CSS only (.type-* in
 * globals.css), so the text paints on the first frame, before JavaScript, and screen readers get it plain.
 * Every letter has its own start time; the caret rides the newest one and blinks through pauses (after a comma, a
 * full stop, and between the two lines), then blinks for three seconds at the end.
 */

const START = 0.5; // seconds before the first letter
const HEAD_STEP = 0.13; // seconds per letter in the headline
const SUB_STEP = 0.04; // seconds per letter in the intro
const LINE_GAP = 0.7; // between the headline's last letter and the intro's first
const pauseAfter = (ch: string) => (ch === "," ? 0.25 : ch === "." ? 0.45 : 0);
const BLINK = 1.06; // the caret's blink cycle, as in globals.css

type Letter = { ch: string; d: number };

function schedule(text: string, start: number, step: number) {
  let t = start;
  const letters: Letter[] = [...text].map((ch) => {
    const d = t;
    t += step + pauseAfter(ch);
    return { ch, d };
  });
  return { letters, end: t };
}

const curly = (s: string) => s.replace(/'/g, "’");

/** Start the card sequence just after the first sentence; the second keeps typing. */
export function getWorkRevealDelay() {
  const head = schedule(curly(hero.headline), START, HEAD_STEP);
  const text = curly(hero.sub);
  const sub = schedule(text, head.end + LINE_GAP, SUB_STEP);
  const firstSentence = text.indexOf(".");
  return firstSentence >= 0 ? sub.letters[firstSentence].d + 0.35 : sub.end + 0.25;
}

export default function Hero() {
  const headText = curly(hero.headline);
  const subText = curly(hero.sub);
  const head = schedule(headText, START, HEAD_STEP);
  const sub = schedule(subText, head.end + LINE_GAP, SUB_STEP);
  const all = [...head.letters, ...sub.letters];
  // The first name is in the accent blue, like the wordmark
  const nameAt = headText.indexOf(site.name.split(" ")[0]);

  // One letter: shows at its start time; its caret blinks until the next letter starts, or three final cycles.
  const letter = (l: Letter, i: number, extra = "") => {
    const next = all[i + 1];
    const k = next ? ((next.d - l.d) / BLINK).toFixed(3) : "3";
    return (
      <span key={i} className={`type-ch${extra}`} style={{ "--d": `${l.d.toFixed(3)}s`, "--k": k } as CSSProperties}>
        {l.ch}
      </span>
    );
  };

  // The intro, with hyphenated words (go-to-market) kept whole so a line never ends on a dangling "go-to-"
  const parts = subText.split(/(\S+-\S+)/);
  const firstIndex = parts.reduce<number[]>((acc, _, n) => [...acc, n ? acc[n - 1] + [...parts[n - 1]].length : head.letters.length], []);
  const subLetters: ReactNode[] = parts.map((part, n) => {
    const spans = [...part].map((_, j) => letter(all[firstIndex[n] + j], firstIndex[n] + j));
    return n % 2 ? (
      <span key={`w${n}`} className="whitespace-nowrap">
        {spans}
      </span>
    ) : (
      spans
    );
  });

  return (
    <section id="top" aria-labelledby="hero-title" className="hero-scene site-wrap pt-[92px] sm:pt-[100px]">
      <span aria-hidden className="hero-light" />
      <h1 id="hero-title" className="font-display text-[clamp(52px,7.2vw,104px)] font-black leading-[0.95] tracking-[-0.015em] text-fg">
        <span className="sr-only">{headText}</span>
        <span aria-hidden>{head.letters.map((l, j) => letter(l, j, nameAt >= 0 && j >= nameAt ? " text-accent" : ""))}</span>
      </h1>
      <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-fg-2 sm:text-[19px]">
        <span className="sr-only">{subText}</span>
        <span aria-hidden>{subLetters}</span>
      </p>
    </section>
  );
}
