import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ViewTransition } from "react";
import Footer from "@/components/Footer";
import HeroStack from "@/components/HeroStack";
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
          <section id="top" aria-labelledby="name" className="site-wrap pb-16 pt-28 sm:pb-24 sm:pt-32">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <h1 id="name" className="text-[clamp(48px,7.2vw,88px)] font-semibold leading-[0.95] tracking-[-0.04em]">
                  {site.name}
                </h1>
                <p className="mt-6 max-w-[56ch] text-[18px] leading-[1.55] tracking-[-0.01em] text-fg-2 sm:text-[20px]">{hero.intro}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {resumeHref && (
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[15px] font-medium text-on-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(12_13_16/0.2),0_8px_20px_-10px_rgb(12_13_16/0.5)] hover:bg-fg/85"
                    >
                      Resume <ArrowUpRight size={16} aria-hidden />
                    </a>
                  )}
                  <a href={`mailto:${site.email}`} className="press card inline-flex h-11 items-center rounded-full px-5 text-[15px] font-medium text-fg hover:bg-raised">
                    Email
                  </a>
                  <a
                    href={site.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium text-fg-2 hover:text-fg"
                  >
                    LinkedIn <ArrowUpRight size={15} aria-hidden />
                  </a>
                </div>
              </div>
              <div className="hidden lg:col-span-5 lg:block">
                <HeroStack />
              </div>
            </div>
          </section>

          <section id="work" aria-labelledby="work-title" data-nav-dark className="surface-dark band-dark py-16 sm:py-24">
            <div className="site-wrap">
              <h2 id="work-title" className="text-[clamp(32px,4vw,44px)] font-semibold leading-none tracking-[-0.035em]">
                Work
              </h2>
              <div className="mt-8">
                <WorkRail />
              </div>
            </div>
          </section>

          <section id="about" aria-labelledby="about-title" className="site-wrap scroll-mt-20 py-16 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 id="about-title" className="text-[clamp(32px,4vw,44px)] font-semibold leading-none tracking-[-0.035em]">
                  About
                </h2>
                {/* A print on a mount: the photo sits 8px inside a card, so its radius is the card's minus the padding. */}
                <div className="card mt-8 w-full max-w-[320px] rounded-[24px] p-2">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-raised">
                    <Image src="/images/nick-portrait.png" alt={`Portrait of ${site.name}`} fill sizes="320px" className="object-cover object-top" />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 lg:pt-[76px]">
                {/* 76px = the About heading (44px) + the photo's 32px top margin, so the bio lines up with the photo. */}
                <p className="max-w-[56ch] text-[18px] leading-[1.55] tracking-[-0.01em] text-fg sm:text-[20px]">{about.bio}</p>
                <ul className="card mt-10 overflow-hidden rounded-[24px]">
                  {experience.map((r) => (
                    <li key={r.org} className="grid gap-2 border-b border-line p-6 last:border-0 sm:grid-cols-[150px_1fr] sm:gap-6 sm:px-8">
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
                <p className="mt-8 max-w-[65ch] text-[16px] leading-[1.6] text-fg-2">{about.interests}</p>
              </div>
            </div>
          </section>
        </main>
        <Footer resumeHref={resumeHref} />
      </div>
    </ViewTransition>
  );
}
