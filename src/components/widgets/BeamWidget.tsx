"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { PanelLabel } from "@/components/compartments/parts";
import RollingNumber from "@/components/ui/RollingNumber";
import { fmtFee, fmtMove, fmtRev, fmtWindow, fold, loadSignings, type SigningRow } from "@/lib/signings";
import { cn, easeOut, spring } from "@/lib/utils";

/*
 * Every number here is a real output of the Signing Brand Impact model (Nov 2026 run, public/data/signings.json):
 * search any of the 4,965 graded signings and see its fee, brand-impact grade and likely range, value-for-money
 * grade, the four brand-equity dimensions, and where it sits among the 200 signings closest to it in fee.
 */

const PEERS = 200;
const BINS = 20;
const ALL_MEDIAN = 49.9;
const RESULTS = 6;

// Quick picks. The first is shown before the data arrives, so it is kept inline.
const PICKS: { label: string; name: string; to: string; date: string }[] = [
  { label: "Bellingham", name: "Jude Bellingham", to: "Real Madrid", date: "2023-07" },
  { label: "Messi", name: "Lionel Messi", to: "Club Internacional de Fútbol Miami", date: "2023-07" },
  { label: "Kane", name: "Harry Kane", to: "Bayern Munich", date: "2023-08" },
  { label: "Rice", name: "Declan Rice", to: "Arsenal FC", date: "2023-07" },
];
const FIRST: SigningRow = ["Jude Bellingham", "Borussia Dortmund", "Real Madrid", "2023-07", 127, "B", 83.8, 77.7, 89.3, "C", "B", "B", "A", "C", 1413, 0, 0];

const DIMS: { label: string; i: 10 | 11 | 12 | 13 }[] = [
  { label: "Awareness", i: 10 },
  { label: "Loyalty", i: 11 },
  { label: "Perceived quality", i: 12 },
  { label: "Associations", i: 13 },
];

const gradeTone = (g: string | null) =>
  g === "A" || g === "B" ? "text-pass" : g === "C" ? "text-fg" : g === "D" ? "text-warn" : g ? "text-fail" : "text-fg-3";

const fmtPct = (v: number) => v.toFixed(1);
const fmtShare = (v: number) => `${Math.round(v)}%`;
const fmtFeeShort = (v: number) => (v < 0.05 ? "€0" : `€${Math.round(v)}M`);

/* ------------------------------------------------------------------ fee peers */

type FeeIndex = { f: number[]; p: number[] };

/** Every signing with a recorded fee, sorted by fee, so the closest-in-fee window is two pointers from a search. */
function buildFeeIndex(rows: SigningRow[]): FeeIndex {
  const withFee = rows.filter((r) => r[4] !== null).sort((a, b) => (a[4] as number) - (b[4] as number));
  return { f: withFee.map((r) => r[4] as number), p: withFee.map((r) => r[6]) };
}

function lowerBound(a: number[], x: number) {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function feePeers(ix: FeeIndex, fee: number, pct: number) {
  const n = ix.f.length;
  const at = lowerBound(ix.f, fee);
  let lo = at;
  let hi = at;
  while (hi - lo < PEERS) {
    if (lo === 0) hi++;
    else if (hi === n) lo--;
    else if (fee - ix.f[lo - 1] <= ix.f[hi] - fee) lo--;
    else hi++;
  }
  const peerP = ix.p.slice(lo, hi);
  const sorted = [...peerP].sort((a, b) => a - b);
  const median = (sorted[PEERS / 2 - 1] + sorted[PEERS / 2]) / 2;
  const beats = (peerP.reduce((s, p) => s + (p < pct ? 1 : p === pct ? 0.5 : 0), 0) / PEERS) * 100;
  const bins = Array.from({ length: BINS }, () => 0);
  for (const p of peerP) bins[Math.min(BINS - 1, Math.floor(p / (100 / BINS)))]++;
  return { median, beats, bins, range: [ix.f[lo], ix.f[hi - 1]] as const };
}

/* ------------------------------------------------------------------ pieces */

function Kpi({ label, children, sub }: { label: string; children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="min-w-0 px-3 py-3 first:pl-0">
      <p className="truncate text-[11px] text-fg-3">{label}</p>
      <div className="mt-1 flex items-baseline gap-1.5">{children}</div>
      {sub && <p className="mt-0.5 truncate text-[11px] text-fg-3">{sub}</p>}
    </div>
  );
}

function Distribution({ bins, pct, median }: { bins: number[] | null; pct: number; median: number | null }) {
  const max = bins ? Math.max(...bins, 1) : 1;
  const hit = Math.min(BINS - 1, Math.floor(pct / (100 / BINS)));
  return (
    <div className="@container">
      <div className="relative h-24">
        <div className="absolute inset-0 flex items-end gap-[3px]">
          {Array.from({ length: BINS }, (_, i) => (
            <motion.div
              key={i}
              className={cn("h-full flex-1 origin-bottom rounded-t-[3px]", i === hit ? "bg-accent" : "bg-fg/[0.14]")}
              initial={false}
              animate={{ scaleY: (bins ? Math.max((bins[i] / max) * 100, 2) : 2) / 100 }}
              transition={spring}
            />
          ))}
        </div>
        <span aria-hidden className="absolute inset-y-0 w-0 border-l border-dotted border-fg-3" style={{ left: `${ALL_MEDIAN}%` }} />
        {median !== null && (
          <motion.span aria-hidden className="absolute inset-y-0 left-0 w-0 border-l border-dashed border-fg" initial={false} animate={{ x: `${median}cqw` }} transition={spring} />
        )}
        <motion.span aria-hidden className="absolute -top-1 bottom-0 left-0 -ml-px w-[2px] rounded-full bg-accent" initial={false} animate={{ x: `${pct}cqw` }} transition={spring}>
          <span className="absolute -left-[3px] -top-1 size-2 rounded-full bg-accent ring-2 ring-surface" />
        </motion.span>
      </div>
      <div aria-hidden className="relative mt-1.5 h-4 border-t border-line text-[10px] text-fg-3">
        {[0, 25, 50, 75, 100].map((t) => (
          <span key={t} className={cn("absolute top-1", t === 0 ? "" : t === 100 ? "-translate-x-full" : "-translate-x-1/2")} style={{ left: `${t}%` }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ search */

function SigningSearch({ rows, onPick }: { rows: SigningRow[] | null; onPick: (r: SigningRow) => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const query = useDeferredValue(q);
  const listId = useId();

  // Player and buying club match first (grades belong to the buying club); the selling club is a fallback.
  const index = useMemo(() => rows?.map((r) => ({ name: fold(r[0]), primary: fold(`${r[0]} ${r[2]}`), all: fold(`${r[0]} ${r[1]} ${r[2]}`) })) ?? [], [rows]);

  const { hits, total } = useMemo(() => {
    const terms = fold(query).trim().split(/\s+/).filter(Boolean);
    if (!rows || !terms.length) return { hits: [] as SigningRow[], total: 0 };
    const whole = terms.join(" ");
    const scored: { r: SigningRow; s: number }[] = [];
    rows.forEach((r, i) => {
      const x = index[i];
      if (terms.every((t) => x.primary.includes(t))) {
        const s = x.name.startsWith(whole) ? 0 : x.name.split(" ").some((w) => w.startsWith(terms[0])) ? 1 : 2;
        scored.push({ r, s });
      } else if (terms.every((t) => x.all.includes(t))) scored.push({ r, s: 3 });
    });
    // Rows are stored by brand percentile, so a stable sort keeps the strongest signings first within a tier.
    scored.sort((a, b) => a.s - b.s);
    return { hits: scored.slice(0, RESULTS).map((x) => x.r), total: scored.length };
  }, [rows, index, query]);

  const choose = (r: SigningRow) => {
    onPick(r);
    setQ("");
    setOpen(false);
    setActive(0);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!hits.length) return;
      e.preventDefault();
      setOpen(true);
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length);
    } else if (e.key === "Enter" && open && hits[active]) {
      e.preventDefault();
      choose(hits[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showList = open && query.trim().length > 0;

  return (
    <div className="relative">
      <label className="relative block">
        <span className="sr-only">Search the 4,965 graded signings by player or club</span>
        <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-3" aria-hidden />
        <input
          type="text"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && hits[active] ? `${listId}-${active}` : undefined}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          placeholder={rows ? "Search 4,965 signings: player or club" : "Loading 4,965 graded signings…"}
          disabled={!rows}
          className="well h-12 w-full rounded-full pl-11 pr-4 text-[14.5px] text-fg outline-none transition-[box-shadow] duration-150 placeholder:text-fg-3 focus:shadow-[var(--elev-well),0_0_0_2px_var(--accent),0_0_0_6px_rgb(47_69_255/0.12)] disabled:opacity-70"
        />
      </label>

      <AnimatePresence>
        {showList && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label="Matching signings"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.18, ease: easeOut } }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.14, ease: easeOut } }}
            className="glass absolute inset-x-0 top-14 z-20 origin-top overflow-hidden rounded-[20px] p-1.5"
          >
            {hits.map((r, i) => (
              <li
                key={`${r[0]}-${r[2]}-${r[3]}`}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(r)}
                className={cn("flex cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2", i === active && "bg-fg/[0.06]")}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-medium text-fg">{r[0]}</span>
                  <span className="block truncate text-[11.5px] text-fg-3">
                    {fmtMove(r[1], r[2])} · {fmtWindow(r[3])}
                  </span>
                </span>
                <span className={cn("text-[13px] font-semibold", gradeTone(r[5]))}>{r[5]}</span>
              </li>
            ))}
            {!hits.length && <li className="px-3 py-3 text-[13px] text-fg-2">No graded signing matches that.</li>}
            {total > hits.length && (
              <li className="px-3 pb-1 pt-1.5 text-[11px] text-fg-3">
                {total - hits.length} more. Add a club or a surname to narrow it down.
              </li>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ widget */

export default function BeamWidget() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState<SigningRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [pick, setPick] = useState<SigningRow>(FIRST);

  // The database (~570 KB) loads only once the widget is near the screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let live = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        loadSignings()
          .then((d) => live && setRows(d.rows))
          .catch(() => live && setFailed(true));
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, []);

  const feeIndex = useMemo(() => (rows ? buildFeeIndex(rows) : null), [rows]);
  const [name, from, to, date, fee, brand, pct, lo, hi, vfm, , , , , revK, extrap, prov] = pick;
  const peers = useMemo(() => (feeIndex && fee !== null ? feePeers(feeIndex, fee, pct) : null), [feeIndex, fee, pct]);

  const quick = (p: (typeof PICKS)[number]) => {
    const r = rows?.find((x) => x[0] === p.name && x[2] === p.to && x[3] === p.date);
    if (r) setPick(r);
    else if (p.name === FIRST[0]) setPick(FIRST);
  };

  return (
    <div ref={rootRef}>
      <SigningSearch rows={rows} onPick={setPick} />
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[11.5px] text-fg-3">Try</span>
        {PICKS.map((p) => {
          const on = pick[0] === p.name && pick[2] === p.to;
          return (
            <motion.button
              key={p.label}
              type="button"
              onClick={() => quick(p)}
              disabled={!rows && p.name !== FIRST[0]}
              aria-pressed={on}
              whileTap={{ scale: 0.95 }}
              transition={spring}
              className={cn(
                "press h-7 rounded-full px-3 text-[12px] font-medium disabled:opacity-50",
                on ? "bg-fg text-on-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]" : "bg-fg/[0.06] text-fg-2 hover:text-fg",
              )}
            >
              {p.label}
            </motion.button>
          );
        })}
      </div>
      {failed && <p className="mt-2 text-[12px] text-fail">The signing database didn&apos;t load. Refresh to try again.</p>}

      <div className="mt-5 min-h-[42px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={`${name}-${to}-${date}`} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={spring}>
            <p className="flex flex-wrap items-center gap-2 text-[15px] font-medium text-fg">
              {name}
              {prov === 1 && <span className="rounded-full bg-fg/[0.06] px-2 py-0.5 text-[10.5px] font-normal text-fg-2">Provisional grade</span>}
            </p>
            <p className="truncate text-[12.5px] text-fg-2">
              {fmtMove(from, to)} · {fmtWindow(date)}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 grid grid-cols-3 divide-x divide-line border-y border-line">
        <Kpi label="Transfer fee">
          <span className="text-[19px] font-medium tracking-tight text-fg">{fmtFee(fee)}</span>
        </Kpi>
        <Kpi label="Brand equity lift" sub={`Likely ${fmtPct(lo)}–${fmtPct(hi)}`}>
          <RollingNumber value={pct} format={fmtPct} className="text-[19px] font-medium tracking-tight text-fg" />
          <span className="text-[11px] text-fg-3">pctl</span>
          <span className={cn("text-[13px] font-semibold", gradeTone(brand))}>{brand}</span>
        </Kpi>
        <Kpi label="Value for money" sub={revK !== null ? `${fmtRev(revK)}/yr brand revenue${extrap ? "*" : ""}` : undefined}>
          <span className={cn("text-[19px] font-semibold", gradeTone(vfm))}>{vfm ?? "n/a"}</span>
        </Kpi>
      </div>

      <div className="mt-6">
        {fee === null ? (
          <p className="text-[12.5px] text-fg-2">No transfer fee is recorded for this move, so it has no fee peers to compare against.</p>
        ) : (
          <>
            <PanelLabel
              right={
                <span className="text-[12px] text-fg-2">
                  Beats {peers ? <RollingNumber value={peers.beats} format={fmtShare} className="font-medium text-fg" /> : <span className="text-fg-3">…</span>} of them
                </span>
              }
            >
              Vs. the {PEERS} signings closest in fee
            </PanelLabel>
            <p className="mt-1 text-[11.5px] text-fg-3">{peers ? `${fmtFeeShort(peers.range[0])}–${fmtFeeShort(peers.range[1])}` : "Loading fees…"} · brand impact percentile</p>
            <div className="mt-4">
              <Distribution bins={peers?.bins ?? null} pct={pct} median={peers?.median ?? null} />
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-fg-2">
              <li className="flex items-center gap-1.5">
                <span aria-hidden className="size-2 rounded-full bg-accent" /> This signing <span className="text-fg">{fmtPct(pct)}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden className="h-3 w-0 border-l border-dashed border-fg" /> Fee-peer median <span className="text-fg">{peers ? fmtPct(peers.median) : "…"}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden className="h-3 w-0 border-l border-dotted border-fg-3" /> All 4,965 median <span className="text-fg">{fmtPct(ALL_MEDIAN)}</span>
              </li>
            </ul>
          </>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-1.5 pt-5 sm:grid-cols-4" aria-label="Grade by brand-equity dimension">
        {DIMS.map((d) => (
          <li key={d.label} className="well flex items-center justify-between gap-2 rounded-[10px] px-2.5 py-2 text-[11.5px]">
            <span className="truncate text-fg-2">{d.label}</span>
            <span className={cn("font-semibold", gradeTone(pick[d.i]))}>{pick[d.i] ?? "—"}</span>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-[11.5px] leading-relaxed text-fg-3">
        Transfermarkt fees; grades from the November 2026 run. The likely range comes from 200 re-scorings.
        {extrap === 1 && " *Revenue outside the Deloitte Money League is extrapolated."}{" "}
        {/* The widget lives in the BEAM drawer, above the case study's full table */}
        <button
          type="button"
          onClick={() => document.getElementById("signing-lookup")?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className="font-medium text-accent hover:underline"
        >
          Browse and filter all signings
        </button>
      </p>
    </div>
  );
}
