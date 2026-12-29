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

/** Every project page: the shared header (title morphs from its Work card), the page's own body, then the next project. */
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
            className={dark ? "surface-dark bg-inv pb-10 pt-28 sm:pt-32" : "pb-10 pt-28 sm:pt-32"}
          >
            <div className="site-wrap">
              <Link
                href="/#work"
                transitionTypes={["nav-back"]}
                className="inline-flex items-center gap-1.5 rounded-full py-1 text-[14px] font-medium text-fg-2 transition-colors hover:text-fg"
              >
                <ArrowLeft size={15} aria-hidden /> All work
              </Link>
              <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <p className="flex items-center gap-3 font-mono text-[12px] text-fg-3">
                    <span aria-hidden className="h-[2px] w-8 rounded-full" style={{ background: project.edge }} />
                    {project.kicker}
                  </p>
                  <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
                    <h1 className="mt-5 text-[clamp(44px,6.4vw,88px)] font-semibold leading-[0.95] tracking-[-0.045em]">{project.title}</h1>
                  </ViewTransition>
                  <p className="mt-6 max-w-[62ch] text-[18px] leading-[1.55] text-fg-2 sm:text-[20px]">{project.intro}</p>
                </div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:col-span-4 lg:grid-cols-1">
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

          <nav aria-label="Next project" className="site-wrap pb-16 pt-10">
            <Link
              href={`/work/${next.slug}`}
              transitionTypes={["nav-forward"]}
              className="group flex items-center justify-between gap-6 rounded-[20px] bg-white px-6 py-6 shadow-[var(--shadow-e2)] ring-1 ring-line transition-shadow hover:shadow-[var(--shadow-e3)] sm:px-8"
              style={{ boxShadow: `inset 0 2px 0 ${next.edge}, var(--shadow-e2)` }}
            >
              <span>
                <span className="block font-mono text-[12px] text-fg-3">Next project</span>
                <span className="mt-1 block text-[24px] font-semibold tracking-[-0.03em] sm:text-[30px]">{next.title}</span>
              </span>
              <ArrowRight size={22} aria-hidden className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </nav>
        </main>
        <Footer resumeHref={resumeHref} />
      </div>
    </ViewTransition>
  );
}
