import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import ProjectSection from "@/components/ProjectSection";
import SiteShell from "@/components/SiteShell";
import BeamWidget from "@/components/widgets/BeamWidget";
import DisWidget from "@/components/widgets/DisWidget";
import NarrateIqWidget from "@/components/widgets/NarrateIqWidget";
import ScrapsWidget from "@/components/widgets/ScrapsWidget";
import { projects, site, type ProjectId } from "@/lib/content";

const WIDGETS: Record<ProjectId, ReactNode> = {
  narrateiq: <NarrateIqWidget />,
  beam: <BeamWidget />,
  scraps: <ScrapsWidget />,
  dis: <DisWidget />,
};

export default function Home() {
  // Resolved at build time: the resume button only links to a file that actually exists.
  const resumeHref = fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;

  return (
    <SiteShell resumeHref={resumeHref}>
      <Nav />
      <main>
        <Hero />
        <div className="mx-auto max-w-5xl space-y-32 px-4 sm:space-y-40 sm:px-6">
          {projects.map((p, i) => (
            <ProjectSection key={p.id} project={p} index={i}>
              {WIDGETS[p.id]}
            </ProjectSection>
          ))}
        </div>
      </main>
      <Footer />
    </SiteShell>
  );
}
