"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LinkedinIcon } from "@/components/BrandIcons";
import { ResumeButton } from "@/components/SiteProvider";
import { brief, lookingFor, site } from "@/lib/content";
import { useBriefMode } from "@/lib/useBriefMode";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 220, damping: 26 } },
};

/** One screen a recruiter can read in a minute: who, what roles, proof, how to reach me. */
export default function ExecutiveBrief() {
  const [, setBrief] = useBriefMode();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="brief" aria-labelledby="brief-heading" className="relative mx-auto w-full max-w-3xl px-4 pb-24 pt-28 sm:px-6">
      <motion.div
        variants={list}
        initial="hidden"
        animate="show"
        className="rounded-3xl border border-hairline-strong bg-surface/95 p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-10"
      >
        <motion.div variants={item} className="flex items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">The 60-second version</p>
          <button
            type="button"
            onClick={() => setBrief(false)}
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            Full portfolio <ArrowRight className="size-3.5" />
          </button>
        </motion.div>

        <motion.h1 variants={item} id="brief-heading" className="mt-6 text-5xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">
          {site.name}
        </motion.h1>
        <motion.p variants={item} className="mt-3 text-[15px] leading-relaxed text-zinc-400">
          {brief.who}
        </motion.p>

        {/* Looking for */}
        <motion.div variants={item} className="mt-7">
          <h2 className="text-sm font-medium text-zinc-200">Looking for a Summer 2027 internship in</h2>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {lookingFor.roles.map((r) => (
              <li key={r.title} className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-sm text-gold">
                {r.title}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Proof */}
        <motion.div variants={item} className="mt-8">
          <h2 className="text-sm font-medium text-zinc-200">Proof</h2>
          <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
            {brief.proof.map((p) => (
              <li key={p.title} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <p className="font-medium text-zinc-100">{p.title}</p>
                <div>
                  <p className="text-[15px] leading-relaxed text-zinc-400">{p.body}</p>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm text-gold transition-colors hover:text-white"
                    >
                      {p.hrefLabel} <ArrowUpRight className="size-3.5" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div variants={item} className="mt-7">
          <h2 className="text-sm font-medium text-zinc-200">Tools</h2>
          <p className="mt-2 font-mono text-[13px] text-zinc-400">{brief.skills.join("  ·  ")}</p>
        </motion.div>

        {/* Actions */}
        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-2.5">
          <ResumeButton />
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-gold px-5 text-sm font-medium text-obsidian transition-all hover:shadow-[0_0_32px_-6px_rgba(251,191,22,0.75)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "y" : "n"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? "Email copied" : "Copy my email"}
              </motion.span>
            </AnimatePresence>
          </button>
          {site.linkedinHref && (
            <a
              href={site.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-hairline px-4 text-sm text-zinc-300 transition-colors hover:border-hairline-strong hover:text-white"
            >
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
          )}
          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied to clipboard" : ""}
          </span>
        </motion.div>
        <motion.p variants={item} className="mt-4 font-mono text-xs text-zinc-500">
          {site.email}
        </motion.p>
      </motion.div>
    </section>
  );
}
