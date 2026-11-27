import type { CSSProperties } from "react";
import { hero } from "@/lib/content";

/** Server-rendered. The entrance is CSS (see .rise in globals.css), so the copy paints before JavaScript loads. */
export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-4 pb-24 pt-36 sm:px-6 sm:pt-44">
      <div className="max-w-4xl">
        <h1
          className="rise text-5xl font-semibold tracking-[-0.035em] text-ink sm:text-7xl"
          style={{ "--d": 0 } as CSSProperties}
        >
          {hero.headline}
        </h1>
        <p
          className="rise mt-6 max-w-2xl text-xl leading-relaxed text-slate sm:text-2xl sm:leading-relaxed"
          style={{ "--d": 1 } as CSSProperties}
        >
          {hero.sub}
        </p>
      </div>

      <a
        href="#narrateiq"
        aria-label="Skip to projects"
        className="cue-in mt-20 inline-flex items-center gap-3 text-[13px] text-slate transition-colors hover:text-ink"
      >
        <span className="relative flex h-9 w-[22px] justify-center rounded-full border border-black/[0.14] pt-2">
          <span className="cue-dot block size-1.5 rounded-full bg-ink" />
        </span>
        Four projects
      </a>
    </section>
  );
}
