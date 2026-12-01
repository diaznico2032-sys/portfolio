import fs from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import BackgroundCompartment from "@/components/compartments/BackgroundCompartment";
import Footer from "@/components/Footer";
import Hero, { getWorkRevealDelay } from "@/components/Hero";
import Nav from "@/components/Nav";
import IntroScrollReset from "@/components/IntroScrollReset";
import SectionHeading from "@/components/SectionHeading";
import SiteShell from "@/components/SiteShell";
import { workArt } from "@/components/work/art";
import WorkCards from "@/components/work/WorkCards";
import { site, workCards } from "@/lib/content";

/*
 * The typed intro, project cards, and a compact About card. Details open in drawers.
 */
export default function Home() {
  // Resolved at build time: the resume button only links to a file that actually exists.
  const resumeHref = fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;
  const revealStyle = { "--work-delay": `${getWorkRevealDelay()}s` } as CSSProperties;

  return (
    <SiteShell resumeHref={resumeHref}>
      <style>{`:root:has([data-intro-sequence]) { --intro-delay: ${getWorkRevealDelay().toFixed(3)}s; scrollbar-gutter: stable; }`}</style>
      <IntroScrollReset />
      <Nav />
      <main data-intro-sequence style={revealStyle}>
        <Hero />

        <section id="work" aria-labelledby="work-title" className="after-intro work-entrance site-wrap scroll-mt-24 pt-8 sm:pt-9">
          <div className="work-heading-entrance"><SectionHeading id="work-title" title="Work" facts={[`${workCards.length} projects`, "2026"]} /></div>
          <WorkCards art={workArt()} className="mt-4" />
        </section>

        <section id="about" aria-labelledby="about-title" className="after-intro site-wrap scroll-mt-24 pb-20 pt-12 sm:pb-24">
          <BackgroundCompartment labelledBy="about-title" />
        </section>
      </main>
      <div className="after-intro" style={revealStyle}><Footer /></div>
    </SiteShell>
  );
}
