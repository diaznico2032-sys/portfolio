"use client";

import { FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { CopyEmailButton } from "@/components/ContactModal";
import { useSite } from "@/components/SiteShell";
import { PillButton, PillLink } from "@/components/ui/Pill";
import { footer, site } from "@/lib/content";

export default function Footer() {
  const { resumeHref, openContact } = useSite();

  return (
    <footer className="mt-40 border-t border-hairline">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="text-[15px] font-semibold text-ink">{site.name}</p>
          <p className="mt-1 text-[14px] text-slate">{footer.education}</p>
          <ul className="mt-6 space-y-2.5">
            {footer.roles.map((r) => (
              <li key={r.role} className="text-[14px] leading-relaxed">
                <span className="text-ink">{r.role}</span>
                <span className="text-slate">, {r.org}</span>
                {r.detail && <span className="block text-[13px] text-mute">{r.detail}</span>}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-ink">{footer.availability}</p>
        </div>

        <div className="flex flex-wrap content-start gap-2 lg:justify-end">
          {resumeHref ? (
            <PillLink href={resumeHref} external>
              <FileText size={15} aria-hidden /> Resume
            </PillLink>
          ) : (
            <PillButton onClick={() => openContact("resume")}>
              <FileText size={15} aria-hidden /> Resume
            </PillButton>
          )}
          <PillLink href={site.githubHref} external>
            <GithubIcon className="size-[15px]" /> GitHub
          </PillLink>
          <PillLink href={site.linkedinHref} external>
            <LinkedinIcon className="size-[15px]" /> LinkedIn
          </PillLink>
          <CopyEmailButton />
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 pb-10 text-[12px] text-mute sm:px-6">
        {site.legalName} · Updated November 2026
      </div>
    </footer>
  );
}
