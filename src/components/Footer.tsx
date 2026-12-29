import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { site } from "@/lib/content";

const link = "inline-flex items-center gap-1 text-[14px] text-fg-2 transition-colors hover:text-fg";

/** Contact and colophon, on every page. */
export default function Footer({ resumeHref }: { resumeHref: string | null }) {
  return (
    <footer id="contact" className="site-wrap pb-12 pt-4">
      <div className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="text-[28px] font-semibold leading-tight tracking-[-0.03em] sm:text-[36px]">Let&apos;s talk.</p>
          <a href={`mailto:${site.email}`} className="mt-2 inline-block text-[17px] text-fg-2 underline decoration-line-2 underline-offset-4 transition-colors hover:text-fg sm:text-[19px]">
            {site.email}
          </a>
          <div className="mt-5">
            <CopyEmailButton />
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={site.linkedinHref} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn <ArrowUpRight size={14} aria-hidden />
            </a>
          </li>
          <li>
            <a href={site.githubHref} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub <ArrowUpRight size={14} aria-hidden />
            </a>
          </li>
          {resumeHref && (
            <li>
              <a href={resumeHref} target="_blank" rel="noopener noreferrer" className={link}>
                Resume (PDF) <ArrowUpRight size={14} aria-hidden />
              </a>
            </li>
          )}
        </ul>
      </div>
      <p className="mt-10 text-[13px] text-fg-3">
        {site.name} · James Madison University &apos;28 · Updated {site.updated}
      </p>
    </footer>
  );
}
