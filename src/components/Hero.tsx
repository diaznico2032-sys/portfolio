"use client";

import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import type { CSSProperties } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { ResumeButton, useSite } from "@/components/SiteProvider";
import { heroStats, now, positioning, site } from "@/lib/content";
import { useShortcutLabel } from "@/lib/useShortcutLabel";

/**
 * The entrance is pure CSS (.rise / .letter in globals.css), not JavaScript. That keeps the headline
 * painting on the first frame instead of waiting for hydration, which is what Largest Contentful Paint measures.
 */
const d = (n: number) => ({ "--d": n }) as CSSProperties;

const ghostBtn =
  "inline-flex h-11 items-center gap-2 rounded-xl border border-hairline bg-surface/70 px-4 text-sm text-zinc-300 transition-colors hover:border-hairline-strong hover:text-white";

export default function Hero() {
  const { openContact, openPalette } = useSite();
  const shortcut = useShortcutLabel();
  const words = site.name.split(" ");
  let li = 0;

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-[1360px] flex-col justify-center px-4 pb-20 pt-28 sm:px-6 lg:px-8"
    >
      {/* Calm pocket behind the copy so the matrix never fights the type. */}
      <div className="pointer-events-none absolute left-0 top-1/2 h-[70%] w-full max-w-4xl -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(9,9,11,0.88),rgba(9,9,11,0.5)_60%,transparent)]" />

      <div className="relative grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7" data-canvas-avoid>
          {/* Availability */}
          <div className="rise" style={d(0)}>
            <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-hairline-strong bg-surface/90 py-1.5 pl-2.5 pr-3.5 text-[13px] text-zinc-200">
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-scarlet opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-scarlet shadow-[0_0_10px_rgba(230,20,21,0.9)]" />
              </span>
              <span className="truncate">Open to Summer 2027 internships</span>
            </span>
          </div>

          {/* Name */}
          <h1 className="mt-6 text-[clamp(3.4rem,10vw,8rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-white">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden className="flex flex-wrap gap-x-[0.22em]">
              {words.map((w) => (
                <span key={w} className="inline-flex overflow-hidden pb-[0.08em]">
                  {w.split("").map((ch) => {
                    const i = li++;
                    return (
                      <span key={`${w}-${i}`} className="letter" style={{ "--i": i } as CSSProperties}>
                        {ch}
                      </span>
                    );
                  })}
                </span>
              ))}
              <span className="rise self-end" style={d(3)}>
                <span className="mb-[0.2em] block h-[0.6em] w-[0.06em] rounded-[1px] bg-gold shadow-[0_0_24px_rgba(251,191,22,0.7)] motion-safe:animate-pulse" />
              </span>
            </span>
          </h1>

          <p className="rise mt-4 text-sm leading-relaxed text-zinc-500" style={d(2)}>
            {site.legalName} <span className="text-zinc-700">·</span> JMU &apos;28, Marketing &amp; Economics{" "}
            <span className="text-zinc-700">·</span> Founder, NarrateIQ
          </p>

          <p
            className="rise mt-6 max-w-[30ch] text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-zinc-100 sm:text-[2rem]"
            style={d(3)}
          >
            {positioning.headline}
          </p>
          <p className="rise mt-4 max-w-[54ch] text-base leading-relaxed text-zinc-400 sm:text-lg" style={d(4)}>
            {positioning.rolesLine}
          </p>

          {/* Actions */}
          <div className="rise mt-8 flex flex-wrap items-center gap-2.5" style={d(5)}>
            <ResumeButton />
            <button
              type="button"
              onClick={openContact}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-gold px-5 text-sm font-medium text-obsidian transition-all hover:shadow-[0_0_32px_-6px_rgba(251,191,22,0.75)]"
            >
              <Mail className="size-4" />
              Get in touch
            </button>
            <a href={site.productHref} target="_blank" rel="noreferrer" className={ghostBtn}>
              {site.productLabel}
              <ArrowUpRight className="size-4 text-zinc-500" />
            </a>
            {site.linkedinHref && (
              <a href={site.linkedinHref} target="_blank" rel="noreferrer" className={ghostBtn} aria-label="LinkedIn">
                <LinkedinIcon className="size-4" />
              </a>
            )}
            {site.githubHref && (
              <a href={site.githubHref} target="_blank" rel="noreferrer" className={ghostBtn} aria-label="GitHub">
                <GithubIcon className="size-4" />
              </a>
            )}
          </div>
          <p className="rise mt-4 hidden text-sm text-zinc-500 md:block" style={d(6)}>
            Short on time?{" "}
            <button type="button" onClick={openPalette} className="text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white">
              Ask me a question
            </button>{" "}
            with{" "}
            <kbd className="rounded border border-hairline-strong px-1 font-mono text-[11px] text-zinc-400" suppressHydrationWarning>
              {shortcut}
            </kbd>
            , or read the{" "}
            <a href="#brief" className="text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white">
              60-second brief
            </a>
            .
          </p>
        </div>

        {/* Right now */}
        <aside className="rise lg:col-span-5 lg:pl-6" style={d(4)} aria-label="What I'm doing right now">
          <div className="rounded-2xl border border-hairline-strong bg-surface/95 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-medium text-zinc-200">
                <span className="size-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(251,191,22,0.8)]" />
                Right now
              </p>
              <span className="text-xs text-zinc-500">{site.updated}</span>
            </div>
            <ul className="mt-2 divide-y divide-hairline">
              {now.map((n) => (
                <li key={n.title} className="py-3.5 last:pb-0">
                  <p className="text-[15px] font-medium text-zinc-100">{n.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-zinc-400">{n.body}</p>
                  {n.href && (
                    <a
                      href={n.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-sm text-gold transition-colors hover:text-white"
                    >
                      {n.hrefLabel}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Proof in numbers */}
        <dl
          className="rise grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-4 lg:col-span-12"
          style={d(7)}
        >
          {heroStats.map((s) => (
            <div key={s.label} className="bg-obsidian/95 px-4 py-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono text-2xl font-medium tracking-tight text-gold">{s.value}</dd>
              <dd className="mt-1 text-[13px] leading-snug text-zinc-400">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#work"
        className="rise absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-zinc-300 sm:flex"
        style={d(14)}
      >
        <ArrowDown className="size-3 motion-safe:animate-drift" />
        See the work
      </a>
    </section>
  );
}
