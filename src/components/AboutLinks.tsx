"use client";

import { FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { useSite } from "@/components/SiteShell";
import { PillButton, PillLink } from "@/components/ui/Pill";
import { site } from "@/lib/content";

/** Contact and resume links inside the About drawer. */
export default function AboutLinks() {
  const { resumeHref, openContact } = useSite();
  return (
    <div className="flex flex-wrap gap-2">
      {resumeHref ? (
        <PillLink href={resumeHref} external variant="primary" className="h-9 px-4 text-[13px]">
          <FileText size={14} aria-hidden /> Resume PDF
        </PillLink>
      ) : (
        <PillButton variant="primary" onClick={() => openContact("resume")} className="h-9 px-4 text-[13px]">
          <FileText size={14} aria-hidden /> Resume PDF
        </PillButton>
      )}
      <PillLink href={site.githubHref} external className="h-9 px-4 text-[13px]">
        <GithubIcon className="size-[14px]" /> GitHub
      </PillLink>
      <PillLink href={site.linkedinHref} external className="h-9 px-4 text-[13px]">
        <LinkedinIcon className="size-[14px]" /> LinkedIn
      </PillLink>
      <CopyEmailButton className="h-9 px-4 text-[13px]" />
    </div>
  );
}

