"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import CountUp from "@/components/glass/CountUp";
import ExpandButton from "@/components/glass/ExpandButton";
import LiquidGlassCard from "@/components/glass/LiquidGlassCard";
import { useSite } from "@/components/SiteShell";
import { PillLink } from "@/components/ui/Pill";
import type { ProjectMeta } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * A project tile. "wide" spans the full grid: title, summary and stats on the left, the widget on the right
 * (stacked below xl). "compact" stacks everything for a narrower column.
 */
export default function ProjectTile({
  project,
  index,
  variant = "wide",
  className,
  children,
}: {
  project: ProjectMeta;
  index: number;
  variant?: "wide" | "compact";
  className?: string;
  children: ReactNode;
}) {
  const { openCase } = useSite();
  const titleId = `${project.id}-title`;
  const wide = variant === "wide";

  return (
    <LiquidGlassCard
      as="section"
      id={project.id}
      aria-labelledby={titleId}
      className={cn("scroll-mt-24", wide ? "lg:col-span-12" : "lg:col-span-5", className)}
    >
      <ExpandButton
        label={`Open the ${project.nav} case study`}
        onClick={() => openCase(project.id)}
        className="absolute right-4 top-4 z-10 sm:right-6 sm:top-6"
      />
      <div className={cn("p-5 sm:p-8", wide && "xl:grid xl:grid-cols-12 xl:gap-10")}>
        <header className={cn("pr-12", wide && "xl:col-span-4 xl:pr-0")}>
          <p className="flex items-center gap-3 text-[13px] font-medium text-slate">
            <span className="font-mono text-[12px] text-mute">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden className="h-px w-6 bg-slate-900/15" />
            {project.eyebrow}
          </p>
          <h2 id={titleId} className="mt-3 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px]">
            {project.title}
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-slate sm:text-[17px]">{project.summary}</p>
          {project.live && (
            <div className="mt-5">
              <PillLink href={project.live.href} external={project.live.external} variant="glass">
                {project.live.label}
                {project.live.external ? <ArrowUpRight size={15} aria-hidden /> : <ArrowRight size={15} aria-hidden />}
              </PillLink>
            </div>
          )}

          <dl className={cn("mt-6 grid gap-3", wide ? "grid-cols-2 sm:grid-cols-3 xl:mt-8 xl:grid-cols-1 xl:gap-4" : "grid-cols-2")}>
            {project.stats.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <CountUp stat={s} className="block text-[22px] font-medium leading-none tracking-tight text-ink sm:text-[26px]" />
                  <span className="mt-1.5 block text-[12px] leading-snug text-mute">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>

        </header>

        <div className={cn("@container mt-8 min-w-0", wide && "xl:col-span-8 xl:mt-0 xl:pt-14")}>{children}</div>
      </div>
    </LiquidGlassCard>
  );
}
