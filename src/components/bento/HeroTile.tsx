"use client";

import { FileText, Mail } from "lucide-react";
import type { CSSProperties } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import LiquidGlassCard from "@/components/glass/LiquidGlassCard";
import { useSite } from "@/components/SiteShell";
import { PillButton, PillLink } from "@/components/ui/Pill";
import { hero, site } from "@/lib/content";

/** Row 1, left. The copy uses the CSS .rise entrance so it paints before JavaScript loads. */
export default function HeroTile() {
  const { resumeHref, openContact } = useSite();

  return (
    <LiquidGlassCard as="section" id="top" reveal={false} className="lg:col-span-7" aria-labelledby="hero-title">
      <div className="flex h-full min-h-[380px] flex-col p-7 sm:p-10">
        <p className="rise inline-flex items-center gap-2 text-[13px] font-medium text-slate" style={{ "--d": 0 } as CSSProperties}>
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-pass/50" />
            <span className="relative size-2 rounded-full bg-pass" />
          </span>
          Open to Summer 2027 internships
        </p>
        <h1
          id="hero-title"
          className="rise mt-6 text-5xl font-semibold tracking-[-0.035em] text-ink sm:text-6xl"
          style={{ "--d": 1 } as CSSProperties}
        >
          {hero.headline}
        </h1>
        <p className="rise mt-4 max-w-xl text-lg leading-relaxed text-slate sm:text-xl sm:leading-relaxed" style={{ "--d": 2 } as CSSProperties}>
          {hero.sub}
        </p>

        <div className="rise mt-auto flex flex-wrap gap-2 pt-10" style={{ "--d": 3 } as CSSProperties}>
          {resumeHref ? (
            <PillLink href={resumeHref} external variant="glass">
              <FileText size={15} aria-hidden /> Resume
            </PillLink>
          ) : (
            <PillButton variant="glass" onClick={() => openContact("resume")}>
              <FileText size={15} aria-hidden /> Resume
            </PillButton>
          )}
          <PillLink href={site.githubHref} external variant="glass">
            <GithubIcon className="size-[15px]" /> GitHub
          </PillLink>
          <PillLink href={site.linkedinHref} external variant="glass">
            <LinkedinIcon className="size-[15px]" /> LinkedIn
          </PillLink>
          <PillButton variant="primary" onClick={() => openContact()}>
            <Mail size={15} aria-hidden /> Get in Touch
          </PillButton>
        </div>
      </div>
    </LiquidGlassCard>
  );
}
