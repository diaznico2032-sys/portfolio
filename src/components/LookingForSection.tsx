"use client";

import { motion, type Variants } from "framer-motion";
import { Mail } from "lucide-react";
import { ResumeButton, useSite } from "@/components/SiteProvider";
import { lookingFor } from "@/lib/content";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 180, damping: 24 } },
};

export default function LookingForSection() {
  const { openContact } = useSite();

  return (
    <section
      id="looking-for"
      aria-labelledby="looking-heading"
      className="relative mx-auto w-full max-w-[1360px] scroll-mt-20 px-4 pb-28 sm:px-6 lg:px-8"
    >
      <motion.div
        variants={list}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-surface/95 p-6 sm:p-10"
      >
        <div className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-royal/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 size-80 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <motion.h2 variants={item} id="looking-heading" className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
              {lookingFor.heading}
            </motion.h2>
            <motion.p variants={item} className="mt-3 max-w-[48ch] text-lg leading-relaxed text-zinc-400">
              {lookingFor.intro}
            </motion.p>
          </div>
          <motion.ul variants={item} className="flex flex-wrap gap-2">
            {lookingFor.details.map((d) => (
              <li key={d} className="rounded-full border border-hairline-strong bg-obsidian/60 px-3 py-1 text-[13px] text-zinc-300">
                {d}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative mt-8 grid gap-3 md:grid-cols-3">
          {lookingFor.roles.map((r) => (
            <motion.div key={r.title} variants={item} className="rounded-2xl border border-hairline bg-obsidian/50 p-5">
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-zinc-50">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{r.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={item} className="relative mt-8 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openContact}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-gold px-5 text-sm font-medium text-obsidian transition-all hover:shadow-[0_0_32px_-6px_rgba(251,191,22,0.75)]"
          >
            <Mail className="size-4" />
            Get in touch
          </button>
          <ResumeButton />
        </motion.div>
      </motion.div>
    </section>
  );
}
