"use client";

import { motion, type Variants } from "framer-motion";
import { story } from "@/lib/content";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 180, damping: 24 } },
};

export default function StorySection() {
  return (
    <section id="story" aria-labelledby="story-heading" className="relative mx-auto w-full max-w-[1360px] scroll-mt-20 px-4 pb-24 sm:px-6 lg:px-8">
      <motion.div variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.h2
          variants={item}
          id="story-heading"
          className="max-w-[22ch] text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl"
          data-canvas-avoid
        >
          {story.heading}
        </motion.h2>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {story.beats.map((b) => (
            <motion.article
              key={b.label}
              variants={item}
              className="relative overflow-hidden rounded-2xl border border-hairline bg-surface/90 p-6"
            >
              <p className="text-sm font-medium text-gold">{b.label}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-zinc-50">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{b.body}</p>
            </motion.article>
          ))}
        </div>

        <motion.p
          variants={item}
          className="mt-8 max-w-[52ch] border-l-2 border-gold/60 pl-5 text-lg leading-relaxed text-zinc-200 sm:text-xl"
          data-canvas-avoid
        >
          {story.close}
        </motion.p>
      </motion.div>
    </section>
  );
}
