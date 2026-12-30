import { ArrowUpRight } from "lucide-react";
import DeckViewer from "@/components/work/DeckViewer";

// Slide headlines, used as alt text and screen-reader labels (the slides show them visually).
const SLIDES = [
  "Would you actually run in them?",
  "Why I reached for another shoe",
  "HOKA is the competitor to worry about",
  "Make the Cloudmonster 3 easy to recommend",
  "The first run is free",
  "Judge it by who buys a second pair",
];
const PDF = "/case-studies/On-Running-Brand-Audit-Nicolas-Diaz-Bedregal.pdf";

/** Theater mode: the deck is the page. Slide 6 carries the measurement plan, so nothing repeats it below. */
export default function OnRunningPage() {
  return (
    <section data-nav-dark aria-label="The deck" className="surface-dark deck-stage pb-16 pt-4 sm:pb-24">
      <div className="site-wrap">
        <DeckViewer slides={SLIDES} base="/case-studies/on-running" />
        <a
          href={PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="press mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[#fcfcfd] px-5 text-[15px] font-medium text-[#0b0c0f] shadow-[inset_0_-1px_0_rgb(12_13_16/0.12)] hover:bg-[#fcfcfd]/90"
        >
          Open the PDF <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
    </section>
  );
}
