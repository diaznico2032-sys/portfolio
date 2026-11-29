import { footer, site } from "@/lib/content";

/** Quiet colophon on the open canvas. The action pills sit beside the About label. */
export default function Footer() {
  return (
    <footer className="site-wrap pb-12">
      <div className="flex flex-col gap-2 border-t border-black/[0.08] pt-6 text-[12px] text-[#6e6e73] sm:flex-row sm:items-baseline sm:justify-between">
        <p>
          <span className="font-medium text-[#1d1d1f]">{site.legalName}</span> · {footer.education}
        </p>
        <p>Updated November 2026 · Press ⌘K / Ctrl K to jump anywhere</p>
      </div>
    </footer>
  );
}
