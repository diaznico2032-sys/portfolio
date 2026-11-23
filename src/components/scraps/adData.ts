import { IMG } from "./ui";

export type Frame = {
  /** Start and end, in seconds. */
  from: number;
  to: number;
  img?: string;
  /** Slow push toward a point of interest (percent origin, scale). */
  zoom?: { x: number; y: number; scale: number };
  /** Cross-wipe from `img` to `wipeTo` across the frame. */
  wipeTo?: string;
  lines?: string[];
  pill?: string;
  pillTone?: "linen" | "turmeric";
  end?: { logo?: boolean; image?: boolean; lines: string[]; small?: string[]; cta?: string };
};

export type Ad = { id: string; label: string; length: number; frames: Frame[] };

const tail: Frame[] = [
  { from: 2, to: 6, img: IMG.scoop, zoom: { x: 76, y: 18, scale: 2.1 }, pill: "Steps: 13", lines: ["Board → trash → board."] },
  { from: 6, to: 10, img: IMG.sweep, pill: "Steps: 0", pillTone: "turmeric", lines: ["Or sweep it right in."] },
  { from: 10, to: 13, img: IMG.flip, lines: ["Flip to empty."] },
  {
    from: 13,
    to: 15,
    end: { logo: true, image: true, lines: ["Keep Cooking. Skip the Trip."], cta: "$24.99 on TikTok Shop" },
  },
];

/** Ad 1, TikTok, 15 s. */
export const AD1: Ad = {
  id: "ad1",
  label: "Ad 1, TikTok, 15 seconds",
  length: 15,
  frames: [{ from: 0, to: 2, img: IMG.scoop, lines: ["The kitchen detour."] }, ...tail],
};

/** Small-kitchen cut: a different opener, then Ad 1's frames 2–5 on the same timing. */
export const SMALL_KITCHEN: Ad = {
  id: "small",
  label: "Small-kitchen cut, Reels, 15 seconds",
  length: 15,
  frames: [{ from: 0, to: 2, img: IMG.before, lines: ["Small kitchen. Long trip to the trash."] }, ...tail],
};

/** Ad 2, Reels, 12 s. */
export const AD2: Ad = {
  id: "ad2",
  label: "Ad 2, Reels, 12 seconds",
  length: 12,
  frames: [
    { from: 0, to: 2, img: IMG.before, lines: ["Before."] },
    { from: 2, to: 5, img: IMG.after, lines: ["After."] },
    { from: 5, to: 9, img: IMG.before, wipeTo: IMG.after, lines: ["A Little Less Clutter."] },
    {
      from: 9,
      to: 12,
      end: {
        logo: true,
        lines: ["A Lot More Counter."],
        small: ["An organized counter, every meal.", "Keep Cooking. Skip the Trip."],
        cta: "Shop now",
      },
    },
  ],
};
