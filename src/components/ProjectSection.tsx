"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { useSite } from "@/components/SiteShell";
import { PillButton, PillLink } from "@/components/ui/Pill";
import type { ProjectMeta } from "@/lib/content";
import { spring, springValue } from "@/lib/utils";

const header: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: spring },
};

export default function ProjectSection({
  project,
  index,
  children,
}: {
  project: ProjectMeta;
  index: number;
  children: ReactNode;
}) {
  const { openCase } = useSite();
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  // Scroll-linked reveal: the stage scales up and settles as its top edge travels from the bottom of the viewport to 30%.
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "start 0.3"] });
  const progress = useSpring(scrollYProgress, springValue);
  const scale = useTransform(progress, [0, 1], [0.92, 1]);
  const y = useTransform(progress, [0, 1], [64, 0]);
  const opacity = useTransform(progress, [0, 0.6], [0.35, 1]);

  const titleId = `${project.id}-title`;

  return (
    <section id={project.id} aria-labelledby={titleId} className="scroll-mt-24">
      <motion.header
        className="max-w-3xl"
        variants={header}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px 0px" }}
      >
        <motion.p variants={item} className="flex items-center gap-3 text-[13px] font-medium text-slate">
          <span className="font-mono text-[12px] text-mute">0{index + 1}</span>
          <span aria-hidden className="h-px w-6 bg-black/15" />
          {project.eyebrow}
        </motion.p>
        <motion.h2
          id={titleId}
          variants={item}
          className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[56px]"
        >
          {project.title}
        </motion.h2>
        <motion.p variants={item} className="mt-5 text-lg leading-relaxed text-slate sm:text-xl sm:leading-relaxed">
          {project.summary}
        </motion.p>
        <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-2">
          <PillButton variant="primary" onClick={() => openCase(project.id)}>
            Read case study
          </PillButton>
          {project.live && (
            <PillLink href={project.live.href} external={project.live.external} variant="ghost">
              {project.live.label}
              {project.live.external ? (
                <ArrowUpRight size={15} aria-hidden />
              ) : (
                <ArrowRight size={15} aria-hidden />
              )}
            </PillLink>
          )}
        </motion.div>
      </motion.header>

      <motion.div
        ref={stageRef}
        style={reduce ? undefined : { scale, y, opacity }}
        className="mt-12 origin-top rounded-[28px] border border-hairline bg-frame p-4 shadow-[var(--shadow-stage)] sm:p-8 lg:p-10"
      >
        {children}
      </motion.div>
    </section>
  );
}
