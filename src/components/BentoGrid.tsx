"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, type ReactNode } from "react";
import BentoTile from "@/components/BentoTile";
import DisModelWidget from "@/components/DisModelWidget";
import InteractiveBeamWidget from "@/components/InteractiveBeamWidget";
import InteractivePipelineWidget from "@/components/InteractivePipelineWidget";
import LeadershipTabs from "@/components/LeadershipTabs";
import ProjectModal from "@/components/ProjectModal";
import ScrapsTile from "@/components/ScrapsTile";
import StackStrip from "@/components/StackStrip";
import WorldCupSimWidget from "@/components/WorldCupSimWidget";
import { projects, projectSlugs, site, type ProjectId } from "@/lib/content";
import { closeHash, openHash, useHash } from "@/lib/hashRoute";
import { afterSettled } from "@/lib/idle";

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

// Case-study bodies (diagrams, charts, the signing lookup) only matter once a dialog is open, so they load on demand
// and are warmed up quietly after the page settles. Keeps them out of the first-load JavaScript.
const caseLoading = () => <div className="h-72 animate-pulse rounded-2xl bg-white/[0.03]" aria-label="Loading" />;
const NarrateIqCaseStudy = dynamic(() => import("@/components/NarrateIqCaseStudy"), { ssr: false, loading: caseLoading });
const BrandImpactCaseStudy = dynamic(() => import("@/components/CaseStudies").then((m) => m.BrandImpactCaseStudy), {
  ssr: false,
  loading: caseLoading,
});
const ForecasterCaseStudy = dynamic(() => import("@/components/CaseStudies").then((m) => m.ForecasterCaseStudy), {
  ssr: false,
  loading: caseLoading,
});

/** Rich case-study bodies; other projects use the default modal layout. */
const BODY: Partial<Record<ProjectId, ReactNode>> = {
  narrateiq: <NarrateIqCaseStudy />,
  brand: <BrandImpactCaseStudy />,
  wc26: <ForecasterCaseStudy />,
};

const SHOWCASE: Partial<Record<ProjectId, ReactNode>> = {
  dis: <DisModelWidget />,
};

const NIQ_COMMERCIAL = [
  { k: "Customer", v: "Agencies of 1–10 people" },
  { k: "Pricing", v: "$149 / $249 / custom" },
  { k: "Sales kit", v: "Free audit + call script" },
];

const IDS = Object.keys(projectSlugs) as ProjectId[];

export const openProject = (id: ProjectId) => openHash(projectSlugs[id]);

export default function BentoGrid() {
  const hash = useHash();

  useEffect(() => {
    const warm = () => {
      void import("@/components/NarrateIqCaseStudy");
      void import("@/components/CaseStudies");
    };
    return afterSettled(warm);
  }, []);

  const open = IDS.find((id) => projectSlugs[id] === hash) ?? null;
  const p = projects;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative mx-auto w-full max-w-[1360px] scroll-mt-20 px-4 pb-24 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4" data-canvas-avoid>
        <h2 id="work-heading" className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
          What I&apos;ve built
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-500">
          Every tile works. Play with them, or open one for the full case study, including what isn&apos;t finished yet.
        </p>
      </div>

      <motion.div
        variants={grid}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.08 }}
        className="grid auto-rows-[minmax(300px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5"
      >
        {/* NarrateIQ (2×2) */}
        <BentoTile
          className="md:col-span-2 lg:row-span-2"
          kicker={p.narrateiq.kicker}
          title={p.narrateiq.title}
          description="Software that writes the weekly client report for small ad agencies. Tap a stage to watch the data change."
          onOpen={() => openProject("narrateiq")}
          aside={
            <a
              href={site.productHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-full border border-gold/30 bg-gold/10 px-3 text-xs text-gold transition-colors hover:bg-gold/20"
            >
              Live site <ArrowUpRight className="size-3.5" />
            </a>
          }
        >
          <div className="flex h-full flex-col gap-4">
            <div className="flex-1">
              <InteractivePipelineWidget />
            </div>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline">
              {NIQ_COMMERCIAL.map((c) => (
                <div key={c.k} className="bg-obsidian/70 px-3 py-2.5">
                  <dt className="text-[11px] text-zinc-500">{c.k}</dt>
                  <dd className="mt-0.5 text-[13px] font-medium leading-snug text-zinc-100">{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </BentoTile>

        {/* Signing Brand Impact (1×2) */}
        <BentoTile
          className="md:row-span-2"
          kicker={p.brand.kicker}
          title={p.brand.title}
          description="Did a signing move the club's brand, and was it worth the fee? Real grades from my model."
          onOpen={() => openProject("brand")}
        >
          <InteractiveBeamWidget showChart={false} />
        </BentoTile>

        {/* World Cup (1×1) */}
        <BentoTile kicker={p.wc26.kicker} title="World Cup Forecaster" onOpen={() => openProject("wc26")}>
          <WorldCupSimWidget />
        </BentoTile>

        {/* $DIS — coursework, deliberately compact and last on mobile */}
        <BentoTile
          className="order-last md:order-none"
          kicker={p.dis.kicker}
          title="$DIS Regression"
          onOpen={() => openProject("dis")}
          bodyClassName="flex flex-col justify-between gap-4"
        >
          <div className="flex items-baseline gap-2">
            <p className="font-mono text-2xl font-medium leading-none tracking-tight text-gold">0.85</p>
            <p className="text-[13px] text-zinc-500">R² across three factors</p>
          </div>
          <DisModelWidget />
        </BentoTile>

        {/* Experience (2×1) */}
        <BentoTile
          className="md:col-span-2 lg:col-span-4 xl:col-span-2"
          kicker={p.leadership.kicker}
          title={p.leadership.title}
          onOpen={() => openProject("leadership")}
        >
          <LeadershipTabs />
        </BentoTile>
      </motion.div>

      {/* Scraps case study: its own page, so it sits outside the modal grid as a full-width card */}
      <motion.div variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} id="scraps" className="mt-4 scroll-mt-24">
        <ScrapsTile />
      </motion.div>

      {/* Tools strip (outside the fixed-row grid so it stays slim) */}
      <motion.div variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} id="stack" className="mt-4 scroll-mt-24">
        <BentoTile kicker={p.stack.kicker} title={p.stack.title} onOpen={() => openProject("stack")} bodyClassName="pt-3">
          <StackStrip />
        </BentoTile>
      </motion.div>

      <ProjectModal
        project={open ? projects[open] : null}
        onClose={closeHash}
        slug={open ? projectSlugs[open] : undefined}
        showcase={open ? SHOWCASE[open] : undefined}
        body={open ? BODY[open] : undefined}
      />
    </section>
  );
}
