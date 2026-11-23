import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-obsidian/90">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-4 py-8 text-[13px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-zinc-300">{site.name}</span>
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-zinc-200">
            {site.email}
          </a>
          <a
            href={site.productHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-0.5 transition-colors hover:text-zinc-200"
          >
            {site.productLabel} <ArrowUpRight className="size-3" />
          </a>
        </p>
        <p className="flex items-center gap-4">
          <span className="text-zinc-600">Updated {site.updated}</span>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200">
            <ArrowUp className="size-3" /> Top
          </a>
        </p>
      </div>
    </footer>
  );
}
