import Image from "next/image";
import type { ReactNode } from "react";
import series from "@/lib/data/dis-weekly.json";
import worldcup from "@/lib/data/worldcup-2026.json";
import type { ProjectId } from "@/lib/content";

/*
 * The art behind each Work card, all real (server-rendered; the cards only show it):
 *   NarrateIQ  the sample weekly report from narrate-iq.com, toned into the card's blue
 *   BEAM       every graded signing with a recorded fee: fee (log) across, brand-impact percentile up
 *              (public/images/art/beam-signings.svg, drawn from public/data/signings.json; free transfers at the left)
 *   Scraps     the product render
 *   $DIS       Disney's weekly close against the model's fitted price, Feb 2021 to Feb 2026
 *   World Cup  all 104 matches in order: filled where the model's favourite came through, outlined where it missed
 * Each piece is laid out at the open card's size; the card dims and crops it while closed.
 */

/* ------------------------------------------------------------------ $DIS */

// DIS = 194.0985 − 0.0040·S&P500 + 0.4885·NFLX − 25.8729·TNX (statsmodels OLS, Feb 16, 2026; see DisWidget)
type Row = [date: string, dis: number, spx: number, nflx: number, tnx: number];
const ROWS = series.rows as Row[];
const fitted = (r: Row) => 194.0985 - 0.004 * r[2] + 0.4885 * r[3] - 25.8729 * r[4];

function disPaths() {
  const actual = ROWS.map((r) => r[1]);
  const model = ROWS.map(fitted);
  const all = [...actual, ...model];
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const x = (i: number) => ((i / (ROWS.length - 1)) * 1000).toFixed(1);
  const y = (v: number) => (((hi - v) / (hi - lo)) * 380 + 10).toFixed(1);
  const d = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join("");
  return { actual: d(actual), model: d(model) };
}

function DisArt() {
  const { actual, model } = disPaths();
  return (
    <div className="absolute inset-x-0 top-[13%] h-[42%]">
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="size-full overflow-visible">
        <path d={model} fill="none" stroke="#c9b8ff" strokeWidth={2} strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
        <path d={actual} fill="none" stroke="#fff" strokeWidth={2.25} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="absolute -top-7 right-[26px] flex gap-4 font-mono text-[10.5px] tracking-[0.08em] text-white">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-white" /> CLOSE
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 border-t-2 border-dashed border-[#c9b8ff]" /> MODEL
        </span>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ World Cup */

type Match = { d: string; hs: number; as: number; b: [number, number, number] };

function WorldCupArt() {
  const matches = [...(worldcup.matches as unknown as Match[])].sort((a, b) => a.d.localeCompare(b.d));
  const hit = (m: Match) => m.b.indexOf(Math.max(...m.b)) === (m.hs > m.as ? 0 : m.hs === m.as ? 1 : 2);
  return (
    // 13 × 8 squares, as wide as the card allows while the grid stays clear of the text block at the bottom
    // (Phones stack the number and the button, so the text block is taller there.)
    <div className="absolute inset-x-0 top-[62px] mx-auto w-[min(84%,600px,calc((var(--cc-art-h)_-_250px)_*_1.55))] max-md:w-[min(76%,250px)]">
      <ul className="grid grid-cols-[repeat(13,minmax(0,1fr))] gap-[5px] sm:gap-[7px]">
        {matches.map((m, i) => (
          <li key={i} className={hit(m) ? "aspect-square rounded-[4px] bg-white" : "aspect-square rounded-[4px] border-[1.5px] border-white/70"} />
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ the set */

export function workArt(): Record<ProjectId, ReactNode> {
  return {
    // Luminosity keeps the report's light and shade and takes the card's blue, so the orange brand doesn't clash.
    narrateiq: (
      <div className="absolute inset-0 bg-[var(--cc-color)]">
        <div className="absolute right-[7%] top-[64px] w-[min(54%,430px)] max-md:right-[10%] max-md:w-[64%]">
          <Image
            src="/images/narrateiq-report.png"
            alt=""
            width={1304}
            height={1803}
            sizes="(min-width: 768px) 430px, 64vw"
            className="rounded-[14px] mix-blend-luminosity shadow-[0_24px_60px_-18px_rgba(0,20,60,0.55)]"
          />
        </div>
      </div>
    ),
    beam: <div className="absolute inset-0 bg-[url(/images/art/beam-signings.svg)] bg-cover bg-center" />,
    scraps: (
      <Image
        src="/scraps/scraps-img-01-hero.png"
        alt=""
        fill
        sizes="(min-width: 768px) 760px, 100vw"
        className="object-cover object-[50%_58%]"
      />
    ),
    dis: <DisArt />,
    worldcup: <WorldCupArt />,
  };
}
