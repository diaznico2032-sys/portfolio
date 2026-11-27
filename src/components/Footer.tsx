"use client";

import { FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { CopyEmailButton } from "@/components/ContactModal";
import LiquidGlassCard from "@/components/glass/LiquidGlassCard";
import { useSite } from "@/components/SiteShell";
import { PillButton, PillLink } from "@/components/ui/Pill";
import { footer, site } from "@/lib/content";

export default function Footer() {
  const { resumeHref, openContact } = useSite();

  return (
    <LiquidGlassCard as="footer" tilt={false} className="lg:col-span-12">
      <div className="flex flex-col gap-6 p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-[15px] font-semibold text-ink">{site.legalName}</p>
          <p className="mt-1 text-[13px] text-slate">{footer.education}</p>
          <p className="mt-1 text-[12px] text-mute">Updated November 2026</p>
        </div>
        <div className="flex flex-wrap gap-2">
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
          <CopyEmailButton />
        </div>
      </div>
    </LiquidGlassCard>
  );
}
