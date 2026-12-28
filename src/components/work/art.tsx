import Image from "next/image";
import type { ReactNode } from "react";
import type { ProjectId } from "@/lib/content";
import { cn } from "@/lib/utils";

/*
 * The picture on each Work card is a real output of the project (public/images/cards/):
 *   NarrateIQ  the sample report on narrate-iq.com/sample-report (captured Nov 29, 2026; sample client)
 *   BEAM       the BEAM Streamlit dashboard's report card (LARPING/beam/dashboard.py)
 *   Scraps     a product render, AI-generated from the COB 300 team's CAD
 *   $DIS       the Colab output: actual vs. predicted price and the statsmodels summary (Feb 16, 2026)
 *   World Cup  the model's USA vs. Australia scoreline figure (June 2026)
 * Each is framed like a sheet: on a wide row it fills the open card's right column and the text sits on the left;
 * narrower, it sits above the text. Closed cards tint it in the card's colour (the accordion's .cc-tone).
 */

const SHEET = cn(
  "absolute overflow-hidden rounded-[12px] bg-white shadow-[0_22px_50px_-20px_rgba(0,0,0,0.55)]",
  // Narrow: centred above the text block
  "left-1/2 top-[56px] w-[84%] max-w-[560px] -translate-x-1/2 max-h-[calc(var(--cc-art-h)-300px)]",
  // Wide row (open card about 650px or more): the right column, top to bottom
  "@min-[1100px]:left-auto @min-[1100px]:right-[26px] @min-[1100px]:w-[47%] @min-[1100px]:max-w-none @min-[1100px]:translate-x-0 @min-[1100px]:max-h-[calc(var(--cc-art-h)-82px)]",
);

function Sheet({ src, width, height, position = "top", className }: { src: string; width: number; height: number; position?: string; className?: string }) {
  return (
    <div className={cn(SHEET, className)}>
      <Image
        src={src}
        alt=""
        width={width}
        height={height}
        sizes="(min-width: 1100px) 360px, 84vw"
        loading="eager"
        className="block h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

export function workArt(): Record<ProjectId, ReactNode> {
  return {
    onrunning: (
      <Image src="/case-studies/on-running-cover.webp" alt="" width={960} height={540} unoptimized
        className="absolute left-1/2 top-14 max-h-[34%] w-[84%] -translate-x-1/2 rounded-xl object-contain @min-[1100px]:left-auto @min-[1100px]:right-[4%] @min-[1100px]:top-1/2 @min-[1100px]:max-h-none @min-[1100px]:w-[45%] @min-[1100px]:translate-x-0 @min-[1100px]:-translate-y-1/2" />
    ),
    reelforge: (
      <div className="absolute left-1/2 top-16 grid h-24 w-16 -translate-x-1/2 place-items-center rounded-xl border-2 border-white/40 @min-[1100px]:left-auto @min-[1100px]:right-[14%] @min-[1100px]:top-1/4 @min-[1100px]:h-48 @min-[1100px]:w-28 @min-[1100px]:translate-x-0">
        <svg viewBox="0 0 32 32" className="size-10 text-white/70" fill="currentColor"><path d="M11 6 27 16 11 26Z" /></svg>
      </div>
    ),
    narrateiq: <Sheet src="/images/cards/narrateiq-report.webp" width={1100} height={1637} />,
    beam: <Sheet src="/images/cards/beam-dashboard.webp" width={1500} height={703} />,
    // The render is tall; the frame shows the board and the bin
    scraps: <Sheet src="/images/cards/scraps-sweep.webp" width={752} height={1344} position="50% 46%" className="h-[calc(var(--cc-art-h)-82px)]" />,
    dis: <Sheet src="/images/cards/dis-regression.webp" width={1500} height={1127} />,
    worldcup: <Sheet src="/images/cards/worldcup-usa-australia.webp" width={1100} height={998} />,
  };
}
