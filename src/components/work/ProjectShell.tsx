import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { projects, type Project } from "@/lib/content";
import { getResumeHref } from "@/lib/resume";

const slide = {
  enter: { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" },
  exit: { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" },
} as const;

/**
 * Every project page: the shared header (title morphs from its Work card), the page's own body, then the next project.
 * Slot anatomy: STYLE_GUIDE.md §7.
 */
export default function ProjectShell({ project, children, dark = false }: { project: Project; children: ReactNode; dark?: boolean }) {
  const resumeHref = getResumeHref();
  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <ViewTransition enter={slide.enter} exit={slide.exit} default="none">
      <div>
        <Nav resumeHref={resumeHref} />
        <main id="main">
          <header
            data-nav-dark={dark || undefined}
            className={dark ? "surface-dark band-dark pb-10 pt-28 sm:pt-32" : "pb-10 pt-28 sm:pt-32"}
          >
            <div className="site-wrap">
              <Link
                href="/#work"
                transitionTypes={["nav-back"]}
                className="press group -ml-2 inline-flex h-11 items-center gap-1.5 rounded-full px-2 text-[14px] font-medium text-fg-2 hover:text-fg"
              >
                <ArrowLeft size={15} aria-hidden className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-x-0.5" /> All work
              </Link>
              <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[12px] text-fg-3">{project.kicker}</p>
                  <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
                    <h1 className="mt-5 text-[clamp(40px,6vw,80px)] font-semibold leading-[0.96] tracking-[-0.04em]">{project.title}</h1>
                  </ViewTransition>
                  <p className="mt-6 max-w-[62ch] text-[18px] leading-[1.55] tracking-[-0.01em] text-fg-2 sm:text-[20px]">{project.intro}</p>
                </div>
                {/* A recessed spec plate: the facts sit below the surface, the story sits on it. */}
                <dl className="well grid grid-cols-2 gap-x-6 gap-y-4 rounded-[20px] px-5 py-4 lg:col-span-4 lg:grid-cols-1 lg:px-6 lg:py-5">
                  {project.meta.map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[12px] text-fg-3">{k}</dt>
                      <dd className="mt-0.5 text-[15px] text-fg">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </header>

          {children}

          <nav aria-label="Next project" className="site-wrap pb-16 pt-16 sm:pb-24 sm:pt-24">
            <Link
              href={`/work/${next.slug}`}
              transitionTypes={["nav-forward"]}
              className="card lift group flex items-center justify-between gap-6 rounded-[24px] px-6 py-6 sm:px-8"
            >
              <span>
                <span className="block font-mono text-[12px] text-fg-3">Next project</span>
                <span className="mt-1 block text-[24px] font-semibold leading-tight tracking-[-0.03em] sm:text-[28px]">{next.title}</span>
              </span>
              <span className="well grid size-12 shrink-0 place-items-center rounded-full">
                <ArrowRight size={20} aria-hidden className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
              </span>
            </Link>
          </nav>
        </main>
        <Footer resumeHref={resumeHref} />
      </div>
    </ViewTransition>
  );
}
