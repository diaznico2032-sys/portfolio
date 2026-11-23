"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import InteractivePipelineWidget from "@/components/InteractivePipelineWidget";
import { ModalSection, SectionBody, modalItem } from "@/components/ProjectModal";
import { narrateiq, projects, site } from "@/lib/content";
import { cn, springs } from "@/lib/utils";

// The panel must speak in variant labels so the ModalSection children (which use variants) animate in on every tab switch.
const panel: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.05 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

const TABS = ["Product", "Go-to-market", "How it works"] as const;
type Tab = (typeof TABS)[number];

const SHOTS = [
  { src: "/work/niq-home.webp", label: "Homepage", caption: "Founder-led positioning, with a real report as the hero." },
  { src: "/work/niq-dental.webp", label: "Dental page", caption: "A niche landing page that speaks in cost per booking, not ROAS." },
  { src: "/work/niq-compare.webp", label: "Comparison", caption: "The case against dashboard tools like AgencyAnalytics and Whatagraph." },
];

const p = projects.narrateiq;
const stepsSection = p.sections.find((s) => s.kind === "steps");
const steps = stepsSection && stepsSection.kind === "steps" ? stepsSection.steps : [];
const why = p.sections.find((s) => s.heading === "Why I built it");
const status = p.sections.find((s) => s.heading === "Where it stands");

export default function NarrateIqCaseStudy() {
  const [tab, setTab] = useState<Tab>("Product");
  const uid = useId();

  return (
    <div className="space-y-8">
      <motion.div variants={modalItem} role="tablist" aria-label="NarrateIQ case study" className="flex gap-1 rounded-xl border border-hairline bg-obsidian/60 p-1">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              "relative isolate flex-1 rounded-lg px-2 py-2 text-[13px] font-medium transition-colors",
              tab === t ? "text-obsidian" : "text-zinc-400 hover:text-zinc-100",
            )}
          >
            {tab === t && (
              <motion.span layoutId={`niq-tab-${uid}`} transition={springs.snappy} className="absolute inset-0 -z-10 rounded-lg bg-gold" />
            )}
            {t}
          </button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          role="tabpanel"
          variants={panel}
          initial="hidden"
          animate="show"
          exit="exit"
          className="space-y-9"
        >
          {tab === "Product" && <ProductTab />}
          {tab === "Go-to-market" && <GtmTab />}
          {tab === "How it works" && (
            <>
              {why && (
                <ModalSection heading={why.heading}>
                  <SectionBody section={why} />
                </ModalSection>
              )}
              <ModalSection heading="The pipeline">
                <ArchitectureDiagram steps={steps} />
              </ModalSection>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProductTab() {
  const [shot, setShot] = useState(0);
  const s = SHOTS[shot];

  return (
    <>
      <ModalSection heading="The live site">
        <div className="overflow-hidden rounded-xl border border-hairline-strong bg-obsidian">
          <div className="flex items-center gap-2 border-b border-hairline px-3 py-2">
            <span className="flex gap-1">
              <span className="size-2 rounded-full bg-zinc-700" />
              <span className="size-2 rounded-full bg-zinc-700" />
              <span className="size-2 rounded-full bg-zinc-700" />
            </span>
            <span className="ml-2 truncate rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
              {site.productLabel}
            </span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={s.src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <Image
                src={s.src}
                alt={`NarrateIQ ${s.label.toLowerCase()} screenshot`}
                width={1440}
                height={900}
                sizes="(max-width: 768px) 100vw, 680px"
                className="h-auto w-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" aria-label="Screenshots" className="flex flex-wrap gap-1.5">
            {SHOTS.map((x, i) => (
              <button
                key={x.src}
                type="button"
                role="tab"
                aria-selected={i === shot}
                onClick={() => setShot(i)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs transition-colors",
                  i === shot ? "border-gold/50 bg-gold/10 text-gold" : "border-hairline text-zinc-400 hover:text-zinc-100",
                )}
              >
                {x.label}
              </button>
            ))}
          </div>
          <a
            href={site.productHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm text-gold transition-colors hover:text-white"
          >
            Visit {site.productLabel} <ArrowUpRight className="size-3.5" />
          </a>
        </div>
        <p className="mt-2 text-sm text-zinc-400">{s.caption}</p>
      </ModalSection>

      <ModalSection heading="Try the pipeline">
        <div className="rounded-2xl border border-hairline bg-obsidian/50 p-4 sm:p-5">
          <InteractivePipelineWidget />
        </div>
      </ModalSection>

      {status && (
        <ModalSection heading={status.heading}>
          <SectionBody section={status} />
        </ModalSection>
      )}
    </>
  );
}

function GtmTab() {
  const n = narrateiq;
  return (
    <>
      <ModalSection heading="Customer">
        <dl className="grid gap-2 sm:grid-cols-3">
          {[
            ["Who", n.customer.who],
            ["Buyer", n.customer.buyer],
            ["Pain", n.customer.pain],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-hairline bg-obsidian/40 p-4">
              <dt className="text-xs text-zinc-500">{k}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-zinc-200">{v}</dd>
            </div>
          ))}
        </dl>
      </ModalSection>

      <ModalSection heading="Positioning">
        <blockquote className="border-l-2 border-gold pl-5">
          <p className="text-2xl font-semibold leading-snug tracking-[-0.02em] text-zinc-50 sm:text-[1.7rem]">
            &ldquo;{n.positioning.headline}&rdquo;
          </p>
          <footer className="mt-2 text-sm text-zinc-400">{n.positioning.note}</footer>
        </blockquote>
      </ModalSection>

      <ModalSection heading="Pricing">
        <div className="grid gap-3 sm:grid-cols-3">
          {n.pricing.map((t) => (
            <div
              key={t.name}
              className={cn(
                "relative rounded-xl border p-4",
                t.highlight ? "border-gold/50 bg-gold/[0.06]" : "border-hairline bg-obsidian/40",
              )}
            >
              <p className="text-sm font-medium text-zinc-300">{t.name}</p>
              <p className="mt-1 font-mono text-2xl text-zinc-50">
                {t.price}
                <span className="text-sm text-zinc-500">{t.unit}</span>
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">{t.clients}</p>
              <ul className="mt-3 space-y-1.5">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2 text-[13px] text-zinc-300">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ModalSection>

      <div className="grid gap-9 sm:grid-cols-2 sm:gap-6">
        <ModalSection heading="Marketing">
          <ItemList items={n.marketing} />
        </ModalSection>
        <ModalSection heading="Sales kit">
          <ItemList items={n.sales} />
        </ModalSection>
      </div>
    </>
  );
}

function ItemList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it.title} className="rounded-xl border border-hairline bg-obsidian/40 p-4">
          <p className="text-sm font-medium text-zinc-100">{it.title}</p>
          <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">{it.body}</p>
        </li>
      ))}
    </ul>
  );
}
