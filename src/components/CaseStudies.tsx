"use client";

import { CalibrationChart, HoldoutChart, ScorelineHeatmap } from "@/components/ForecasterCharts";
import InteractiveBeamWidget from "@/components/InteractiveBeamWidget";
import MethodDiagram from "@/components/MethodDiagram";
import { ModalSection, SectionBody } from "@/components/ProjectModal";
import SigningLookup from "@/components/SigningLookup";
import WorldCupSimWidget from "@/components/WorldCupSimWidget";
import { projects, type Section } from "@/lib/content";

const sec = (id: keyof typeof projects, heading: string): Section | undefined =>
  projects[id].sections.find((s) => s.heading === heading);

function Sec({ s }: { s?: Section }) {
  if (!s) return null;
  return (
    <ModalSection heading={s.heading}>
      <SectionBody section={s} />
    </ModalSection>
  );
}

export function BrandImpactCaseStudy() {
  return (
    <>
      <Sec s={sec("brand", "The question")} />
      <ModalSection heading="Four 2023 signings, side by side">
        <div className="rounded-2xl border border-hairline bg-obsidian/50 p-4 sm:p-5">
          <InteractiveBeamWidget />
        </div>
      </ModalSection>
      <ModalSection heading="How a grade gets built">
        <MethodDiagram />
      </ModalSection>
      <ModalSection heading="Look up any signing">
        <SigningLookup />
      </ModalSection>
      <Sec s={sec("brand", "What the evidence says")} />
    </>
  );
}

export function ForecasterCaseStudy() {
  return (
    <>
      <ModalSection heading="Try it">
        <div className="rounded-2xl border border-hairline bg-obsidian/50 p-4 sm:p-5">
          <WorldCupSimWidget />
        </div>
      </ModalSection>
      <Sec s={sec("wc26", "How it works")} />
      <ModalSection heading="How it held up">
        <div className="grid gap-3 sm:grid-cols-2">
          <HoldoutChart />
          <CalibrationChart />
        </div>
      </ModalSection>
      <ModalSection heading="A forecast, in full">
        <ScorelineHeatmap />
      </ModalSection>
      <Sec s={sec("wc26", "The honest miss")} />
    </>
  );
}
