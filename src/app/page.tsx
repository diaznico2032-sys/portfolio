import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ViewTransition } from "react";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import WorkRail from "@/components/work/WorkRail";
import { about, experience, hero, site } from "@/lib/content";
import { getResumeHref } from "@/lib/resume";

const slide = {
  enter: { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" },
  exit: { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" },
} as const;

export default function Home() {
  const resumeHref = getResumeHref();

  return (
    <ViewTransition enter={slide.enter} exit={slide.exit} default="none">
      <div>
        <Nav resumeHref={resumeHref} />
        <main id="main">
          {/* Everything a recruiter needs is here at first paint: name, what I do, availability, a way to reach me. */}
          <section id="top" aria-labelledby="name" className="site-wrap pb-12 pt-28 sm:pb-14 sm:pt-32">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1 id="name" className="text-[clamp(52px,8.4vw,116px)] font-semibold leading-[0.9] tracking-[-0.05em]">
                  {site.name}
                </h1>
                <p className="mt-6 max-w-[30ch] text-balance text-[22px] leading-[1.3] tracking-[-0.015em] text-fg-2 sm:text-[26px]">{hero.line}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {resumeHref && (
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[15px] font-medium text-on-fg shadow-[var(--shadow-e2)] transition-colors hover:bg-fg/85"
                    >
                      Resume <ArrowUpRight size={16} aria-hidden />
                    </a>
                  )}
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex h-11 items-center rounded-full bg-white px-5 text-[15px] font-medium text-fg shadow-[var(--shadow-e1)] ring-1 ring-line transition-shadow hover:shadow-[var(--shadow-e2)]"
                  >
                    Email me
                  </a>
                  <a
                    href={site.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium text-fg-2 transition-colors hover:text-fg"
                  >
                    LinkedIn <ArrowUpRight size={15} aria-hidden />
                  </a>
                </div>
              </div>
              <dl className="grid gap-5 border-t border-line pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {hero.facts.map((f) => (
                  <div key={f.k} className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-4">
                    <dt className="font-mono text-[12px] leading-6 text-fg-3">{f.k}</dt>
                    <dd className="text-[15px] leading-6 text-fg">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section id="work" aria-labelledby="work-title" data-nav-dark className="surface-dark scroll-mt-4 bg-inv pb-16 pt-12 sm:pb-20 sm:pt-14">
            <div className="site-wrap">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 id="work-title" className="text-[34px] font-semibold leading-none tracking-[-0.035em] sm:text-[44px]">
                  Work
                </h2>
                <p className="text-[15px] text-fg-3">Two strategy projects, the startup I&apos;m building, and three models.</p>
              </div>
              <div className="mt-6 sm:mt-8">
                <WorkRail />
              </div>
            </div>
          </section>

          <section id="about" aria-labelledby="about-title" className="site-wrap scroll-mt-20 py-20 sm:py-28">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 id="about-title" className="text-[34px] font-semibold leading-none tracking-[-0.035em] sm:text-[44px]">
                  About
                </h2>
                <div className="relative mt-8 aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-[20px] bg-white shadow-[var(--shadow-e3)]">
                  <Image src="/images/nick-portrait.png" alt={`Portrait of ${site.name}`} fill sizes="320px" className="object-cover object-top" />
                </div>
              </div>
              <div className="lg:col-span-8 lg:pt-[76px]">
                <p className="max-w-[56ch] text-[20px] leading-[1.5] tracking-[-0.01em] text-fg sm:text-[22px]">{about.bio}</p>
                <ul className="mt-10 overflow-hidden rounded-[20px] bg-white shadow-[var(--shadow-e2)] ring-1 ring-line">
                  {experience.map((r) => (
                    <li key={r.org} className="grid gap-2 border-b border-line px-5 py-5 last:border-0 sm:grid-cols-[150px_1fr] sm:gap-6 sm:px-7">
                      <p className="font-mono text-[12px] leading-6 text-fg-3">{r.period}</p>
                      <div>
                        <p className="text-[17px] font-semibold tracking-[-0.01em]">
                          {r.org} <span className="font-normal text-fg-2">· {r.role}</span>
                        </p>
                        <p className="mt-1 text-[15px] leading-relaxed text-fg-2">{r.line}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 max-w-[64ch] text-[16px] leading-relaxed text-fg-2">{about.interests}</p>
              </div>
            </div>
          </section>
        </main>
        <Footer resumeHref={resumeHref} />
      </div>
    </ViewTransition>
  );
}
