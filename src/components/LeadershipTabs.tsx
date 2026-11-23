"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn, springs } from "@/lib/utils";

// Source: Nick's resume (Nov 2026).
const TABS = [
  {
    id: "jmu",
    short: "JMU Athletics",
    role: "Strategic Marketing & Fan Engagement Intern",
    meta: "Aug 2024 – now",
    points: [
      "I run fan engagement at 20+ home events across 4 varsity sports, in venues up to the 8,500-seat Atlantic Union Bank Center.",
      "I coordinate live promotions over headset with staff in the press box, sidelines and rafters. When a halftime contestant backed out, I reordered two promotions so both still ran.",
      "I design home-game flyers and graphics in Canva to JMU's brand guidelines.",
    ],
  },
  {
    id: "dicks",
    short: "Dick's",
    role: "Footwear Sales Associate",
    meta: "Dick's Sporting Goods · Jul 2023 – now",
    points: [
      "I average 1.5x the daily footwear sales goal per shift through one-on-one fittings and product recommendations.",
      "I handle high-volume sales, returns and loyalty sign-ups with 100% transaction accuracy.",
      "I build merchandising displays for the footwear department.",
    ],
  },
  {
    id: "niq",
    short: "NarrateIQ",
    role: "Founder",
    meta: "May 2026 – now · Diaz Strategic Enterprises LLC",
    points: [
      "I priced three subscription tiers ($149, $249, custom) and built a free-audit offer, a sales call script and an objection-handling guide.",
      "I formed the LLC and set up the entity, EIN and business banking myself.",
    ],
  },
  {
    id: "ka",
    short: "Kappa Alpha",
    role: "Community Service Chair",
    meta: "Kappa Alpha Order · JMU",
    points: ["I run the chapter's community service programming.", "I also captain my intramural soccer team."],
  },
];

export default function LeadershipTabs() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = TABS[active];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div data-no-open className="flex h-full flex-col">
      <div
        role="tablist"
        aria-label="Leadership roles"
        onKeyDown={onKey}
        className="flex gap-1 overflow-x-auto border-b border-hairline"
      >
        {TABS.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${tab.id}`}
            aria-selected={active === i}
            aria-controls={`${uid}-panel`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "relative shrink-0 px-3 pb-2.5 pt-1 text-[13px] transition-colors",
              active === i ? "text-zinc-100" : "text-zinc-500 hover:text-zinc-300",
            )}
          >
            {tab.short}
            {active === i && (
              <motion.span
                layoutId={`lead-underline-${uid}`}
                transition={springs.snappy}
                className="absolute inset-x-2 -bottom-px h-px bg-gold shadow-[0_0_10px_rgba(251,191,22,0.8)]"
              />
            )}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${t.id}`} className="relative flex-1 pt-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="text-lg font-medium tracking-tight text-zinc-100">{t.role}</p>
              <p className="text-[13px] text-azure">{t.meta}</p>
            </div>
            <ul className="mt-3 space-y-2">
              {t.points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                >
                  <span className="mt-[7px] font-mono text-[9px] text-gold">▸</span>
                  {p}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
