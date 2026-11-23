"use client";

import { motion } from "framer-motion";
import { brandModel } from "@/lib/content";

const GRADE_COLORS: Record<string, string> = {
  A: "bg-gold",
  B: "bg-gold/60",
  C: "bg-zinc-500",
  D: "bg-zinc-600",
  F: "bg-scarlet/80",
};

const DIMENSIONS = [
  { name: "Awareness", src: "Wikipedia attention, 8 languages" },
  { name: "Loyalty", src: "Home attendance" },
  { name: "Quality", src: "Club Elo + market value" },
  { name: "Associations", src: "Wikipedia clickstream" },
];

/** How a Signing Brand Impact grade is built, in four steps (from the model's README). */
export default function MethodDiagram() {
  const total = brandModel.gradeCounts.reduce((s, g) => s + g.n, 0);

  return (
    <ol className="grid gap-3 md:grid-cols-2">
      {/* 1. Measure */}
      <Step n="1" label="MEASURE" title="Four brand-equity dimensions">
        <p>Aaker&apos;s brand-equity framework, built only from public data.</p>
        <ul className="mt-3 grid grid-cols-2 gap-1.5">
          {DIMENSIONS.map((d) => (
            <li key={d.name} className="rounded-md bg-white/[0.04] px-2 py-1.5">
              <p className="text-[12px] font-medium text-zinc-200">{d.name}</p>
              <p className="text-[11px] leading-snug text-zinc-500">{d.src}</p>
            </li>
          ))}
        </ul>
      </Step>

      {/* 2. Correct */}
      <Step n="2" label="CORRECT" title="Subtract selection">
        <p>
          Ambitious clubs buy big and grow anyway. A placebo pairs each outcome with signings made one or two years
          later. Whatever those &ldquo;explain&rdquo; is selection, so it&apos;s removed.
        </p>
        <div className="mt-3 space-y-1.5" aria-hidden>
          <Bar label="Observed lift" w={82} cls="bg-zinc-500" />
          <Bar label="Placebo (selection)" w={47} cls="bg-azure/70" />
          <Bar label="Signing effect" w={35} cls="bg-gold" />
        </div>
        <p className="mt-1.5 text-[11px] text-zinc-600">Illustration of the idea, not model output.</p>
      </Step>

      {/* 3. Weight */}
      <Step n="3" label="WEIGHT" title="Tie it to revenue">
        <p>
          Each dimension counts by its measured effect on the club&apos;s revenue the next season, using Deloitte Money
          League data from 150 club-seasons, checked out of sample.
        </p>
      </Step>

      {/* 4. Grade */}
      <Step n="4" label="GRADE" title="Graded on a curve, with a range">
        <p>Grades are percentiles across all {total.toLocaleString()} signings. Each one is re-scored 200 times with noise to get a likely range.</p>
        <div className="mt-3 flex h-7 overflow-hidden rounded-md" role="img" aria-label="Grade distribution: A 485, B 993, C 1,513, D 1,254, F 720">
          {brandModel.gradeCounts.map((g, i) => (
            <motion.div
              key={g.grade}
              className={`relative flex items-center justify-center ${GRADE_COLORS[g.grade]}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${(g.n / total) * 100}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 120, damping: 20 }}
            >
              <span className="font-mono text-[11px] font-semibold text-obsidian">{g.grade}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-5 gap-1 text-center font-mono text-[10px] text-zinc-500">
          {brandModel.gradeCounts.map((g) => (
            <span key={g.grade}>{g.n.toLocaleString()}</span>
          ))}
        </div>
      </Step>
    </ol>
  );
}

function Step({ n, label, title, children }: { n: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: Number(n) * 0.06, type: "spring", stiffness: 220, damping: 26 }}
      className="rounded-xl border border-hairline bg-obsidian/40 p-4"
    >
      <div className="flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-full border border-gold/40 bg-gold/10 font-mono text-[11px] text-gold">{n}</span>
        <span className="font-mono text-[10px] text-zinc-500">{label}</span>
      </div>
      <p className="mt-2 font-medium text-zinc-100">{title}</p>
      <div className="mt-1 text-sm leading-relaxed text-zinc-400">{children}</div>
    </motion.li>
  );
}

function Bar({ label, w, cls }: { label: string; w: number; cls: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-28 shrink-0 text-[11px] text-zinc-500">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.04]">
        <motion.div
          className={`h-full rounded-full ${cls}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${w}%` }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}
