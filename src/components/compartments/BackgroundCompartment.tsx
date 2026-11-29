"use client";

import { FileText } from "lucide-react";
import type { ReactNode } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import Compartment from "@/components/compartments/Compartment";
import { CopyEmailButton } from "@/components/ContactModal";
import { useSite } from "@/components/SiteShell";
import { PillButton, PillLink } from "@/components/ui/Pill";
import { site } from "@/lib/content";

// Everything here is on the resume (Nov 2026). The "+" opens the full version: every role, toolkit and availability.

function Cell({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-fg-3">{term}</dt>
      <dd className="mt-2 space-y-2 text-[14px] leading-snug text-fg">{children}</dd>
    </div>
  );
}

function Line({ title, sub }: { title: ReactNode; sub?: ReactNode }) {
  return (
    <div>
      <p className="font-medium">{title}</p>
      {sub && <p className="mt-0.5 text-[12.5px] text-fg-2">{sub}</p>}
    </div>
  );
}

/** Resume, GitHub, LinkedIn and the email, for the About label's right side. */
export function AboutLinks() {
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

/** The About card: the resume in five short cells, all in one row on a desktop. Labelled by the section's heading. */
export default function BackgroundCompartment({ labelledBy, className }: { labelledBy: string; className?: string }) {
  return (
    <Compartment id="background" caseId="background" caseName="background" labelledBy={labelledBy} className={className}>
      <dl className="grid grid-cols-1 gap-x-8 gap-y-6 p-6 pr-16 sm:grid-cols-2 sm:p-7 sm:pr-16 lg:grid-cols-5 lg:pr-20">
        <Cell term="Education">
          <Line title="James Madison University ’28" sub="B.B.A. Marketing, B.S. Economics" />
        </Cell>
        <Cell term="Experience">
          <Line title="JMU Athletics" sub="Strategic Marketing & Fan Engagement Intern" />
          <Line title="Dick’s Sporting Goods" sub="Footwear Sales Associate" />
        </Cell>
        <Cell term="Leadership">
          <Line title="NarrateIQ" sub="Founder" />
          <Line title="Kappa Alpha Order" sub="Community Service Chair" />
        </Cell>
        <Cell term="Languages">
          <Line title="English, Spanish" sub="Bilingual" />
        </Cell>
        <Cell term="Available">
          <Line title="Summer 2027 internships" sub="Open to relocating" />
        </Cell>
      </dl>
    </Compartment>
  );
}
