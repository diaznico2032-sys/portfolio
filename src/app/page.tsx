import fs from "node:fs";
import path from "node:path";
import ApproachTile from "@/components/bento/ApproachTile";
import ExperienceTile from "@/components/bento/ExperienceTile";
import HeroTile from "@/components/bento/HeroTile";
import LookingForTile from "@/components/bento/LookingForTile";
import ProjectTile from "@/components/bento/ProjectTile";
import TelemetryTiles from "@/components/bento/TelemetryTiles";
import ToolkitTile from "@/components/bento/ToolkitTile";
import Footer from "@/components/Footer";
import AmbientField from "@/components/glass/AmbientField";
import Nav from "@/components/Nav";
import SiteShell from "@/components/SiteShell";
import BeamWidget from "@/components/widgets/BeamWidget";
import DisWidget from "@/components/widgets/DisWidget";
import NarrateIqWidget from "@/components/widgets/NarrateIqWidget";
import ScrapsWidget from "@/components/widgets/ScrapsWidget";
import WorldCupWidget from "@/components/widgets/WorldCupWidget";
import { projectById, site } from "@/lib/content";

export default function Home() {
  // Resolved at build time: the resume button only links to a file that actually exists.
  const resumeHref = fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;

  return (
    <SiteShell resumeHref={resumeHref}>
      <AmbientField />
      <Nav />
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 pb-24 pt-24 sm:gap-6 sm:px-6 sm:pt-28 lg:grid-cols-12">
        {/* Row 1: identity + telemetry */}
        <HeroTile />
        <TelemetryTiles />

        {/* Flagship projects, full width; secondary tiles interlock between them */}
        <ProjectTile project={projectById("narrateiq")} index={0}>
          <NarrateIqWidget />
        </ProjectTile>
        <ProjectTile project={projectById("beam")} index={1}>
          <BeamWidget />
        </ProjectTile>

        <ProjectTile project={projectById("worldcup")} index={4} variant="compact">
          <WorldCupWidget />
        </ProjectTile>
        <ExperienceTile />

        <ProjectTile project={projectById("scraps")} index={2}>
          <ScrapsWidget />
        </ProjectTile>
        <ProjectTile project={projectById("dis")} index={3}>
          <DisWidget />
        </ProjectTile>

        <ApproachTile />
        <ToolkitTile />
        <LookingForTile />

        <Footer />
      </main>
    </SiteShell>
  );
}
