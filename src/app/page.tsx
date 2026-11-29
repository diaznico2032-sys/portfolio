import fs from "node:fs";
import path from "node:path";
import BackgroundCompartment, { AboutLinks } from "@/components/compartments/BackgroundCompartment";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import SectionHeading from "@/components/SectionHeading";
import SiteShell from "@/components/SiteShell";
import { workArt } from "@/components/work/art";
import WorkCards from "@/components/work/WorkCards";
import { site, workCards } from "@/lib/content";

/*
 * One screen, then a little more: the typed headline and its intro, the five Work cards (each opens its drawer: the
 * live widget, then the case study), and the About card with its links (its "+" opens the full background).
 */
export default function Home() {
  // Resolved at build time: the resume button only links to a file that actually exists.
  const resumeHref = fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;

  return (
    <SiteShell resumeHref={resumeHref}>
      <Nav />
      <main>
        <Hero />

        <section id="work" aria-labelledby="work-title" className="site-wrap scroll-mt-24 pt-8 sm:pt-9">
          <SectionHeading id="work-title" title="Work" facts={[`${workCards.length} projects`, "2026"]} />
          <WorkCards art={workArt()} className="mt-4" />
        </section>

        <section id="about" aria-labelledby="about-title" className="site-wrap scroll-mt-24 pb-20 pt-12 sm:pb-24">
          <SectionHeading id="about-title" title="About" facts={["JMU ’28", "Marketing", "Economics"]}>
            <AboutLinks />
          </SectionHeading>
          <BackgroundCompartment labelledBy="about-title" className="mt-4" />
        </section>
      </main>
      <Footer />
    </SiteShell>
  );
}
