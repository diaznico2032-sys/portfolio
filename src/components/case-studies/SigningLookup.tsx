"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import Segmented from "@/components/ui/Segmented";
import { cn, spring } from "@/lib/utils";

// Every graded signing from the Nov 2026 model run (public/data/signings.json, sorted by brand percentile).
type Row = [
  name: string,
  from: string,
  to: string,
  date: string,
  feeM: number | null,
  brand: string,
  pct: number,
  lo: number,
  hi: number,
  vfm: string | null,
  aware: string,
  loyal: string,
  quality: string,
  assoc: string | null,
  revK: number | null,
  extrap: 0 | 1,
  prov: 0 | 1,
];
type Payload = { cols: string[]; rows: Row[] };

let cache: Promise<Payload> | null = null;
const load = () => (cache ??= fetch("/data/signings.json").then((r) => r.json() as Promise<Payload>));

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const GRADES = ["All", "A", "B", "C", "D", "F"] as const;
type GradeFilter = (typeof GRADES)[number];
type Sort = "brand" | "fee" | "date";
const PAGE = 25;

const tone = (g: string | null) =>
  g === "A" || g === "B" ? "text-pass" : g === "C" ? "text-ink" : g === "D" ? "text-amber" : g ? "text-fail" : "text-mute";
const fmtFee = (m: number | null) => (m === null ? "n/a" : m === 0 ? "Free" : `€${m % 1 ? m.toFixed(1) : m}M`);
const fmtRev = (k: number | null) => (k === null ? "n/a" : k >= 1000 ? `€${(k / 1000).toFixed(1)}M` : `€${k}K`);

export default function SigningLookup() {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState(false);
  const [q, setQ] = useState("");
  const [grade, setGrade] = useState<GradeFilter>("All");
  const [sort, setSort] = useState<Sort>("brand");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const query = useDeferredValue(q);

  useEffect(() => {
    let alive = true;
    load()
      .then((d) => alive && setData(d))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, []);

  // Grades belong to the buying club, so player + buying club match first; the selling club is a fallback.
  const index = useMemo(
    () => data?.rows.map((r) => ({ primary: fold(`${r[0]} ${r[2]}`), all: fold(`${r[0]} ${r[1]} ${r[2]}`) })) ?? [],
    [data],
  );

  const results = useMemo(() => {
    if (!data) return [];
    const terms = fold(query).split(/\s+/).filter(Boolean);
    const primary: number[] = [];
    const secondary: number[] = [];
    data.rows.forEach((r, i) => {
      if (grade !== "All" && r[5] !== grade) return;
      if (!terms.length || terms.every((t) => index[i].primary.includes(t))) primary.push(i);
      else if (terms.every((t) => index[i].all.includes(t))) secondary.push(i);
    });
    const order = (list: number[]) => {
      if (sort === "fee") list.sort((a, b) => (data.rows[b][4] ?? -1) - (data.rows[a][4] ?? -1));
      else if (sort === "date") list.sort((a, b) => data.rows[b][3].localeCompare(data.rows[a][3]));
      return list;
    };
    return [...order(primary), ...order(secondary)];
  }, [data, index, query, grade, sort]);

  const reset = () => {
    setLimit(PAGE);
    setOpen(null);
  };

  return (
    <div className="rounded-2xl border border-hairline bg-white p-4">
      <label className="relative block">
        <span className="sr-only">Search signings by player or club</span>
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            reset();
          }}
          placeholder="Search a player or club"
          className="h-11 w-full rounded-full border border-hairline-strong bg-slate-900/[0.03] pl-10 pr-4 text-[14px] text-ink placeholder:text-mute focus:border-blue/50 focus:outline-none focus:ring-4 focus:ring-blue/10"
        />
      </label>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <Segmented
          label="Filter by brand grade"
          size="sm"
          value={grade}
          onChange={(g) => {
            setGrade(g);
            reset();
          }}
          options={GRADES.map((g) => ({ value: g, label: g }))}
        />
        <label className="flex items-center gap-2 text-[12px] text-slate">
          Sort
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as Sort);
              reset();
            }}
            className="h-8 rounded-full border border-hairline-strong bg-white px-3 text-[12px] text-ink focus:border-blue/50 focus:outline-none"
          >
            <option value="brand">Brand impact</option>
            <option value="fee">Transfer fee</option>
            <option value="date">Most recent</option>
          </select>
        </label>
      </div>

      <div className="mt-3" aria-live="polite">
        {!data && !error && (
          <div className="space-y-1.5" aria-label="Loading signings">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-900/[0.04]" />
            ))}
          </div>
        )}
        {error && <p className="py-6 text-center text-[13px] text-slate">Couldn&apos;t load the signings data.</p>}
        {data && (
          <>
            <p className="mb-2 text-[12px] text-mute">
              {results.length.toLocaleString()} of {data.rows.length.toLocaleString()} signings
            </p>
            <ul className="divide-y divide-hairline overflow-hidden rounded-xl border border-hairline">
              {results.slice(0, limit).map((i) => {
                const r = data.rows[i];
                const isOpen = open === i;
                return (
                  <li key={i}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="grid w-full grid-cols-[1fr_auto_auto] items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-slate-900/[0.025]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[14px] font-medium text-ink">
                          {r[0]}
                          {r[16] === 1 && <span className="ml-2 rounded-full bg-slate-900/[0.05] px-2 py-0.5 text-[10px] font-normal text-mute">provisional</span>}
                        </span>
                        <span className="block truncate text-[12px] text-mute">
                          {r[1] ? `${r[1]} → ` : ""}
                          {r[2]} · {r[3]}
                        </span>
                      </span>
                      <span className="hidden font-mono text-[12px] text-slate sm:block">{fmtFee(r[4])}</span>
                      <span className="flex items-center gap-2">
                        <span className={cn("w-4 text-center font-mono text-[15px] font-medium", tone(r[5]))} title="Brand impact grade">
                          {r[5]}
                        </span>
                        <ChevronDown size={16} className={cn("text-mute transition-transform", isOpen && "rotate-180")} aria-hidden />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={spring}
                          className="overflow-hidden"
                        >
                          <Detail r={r} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
              {results.length === 0 && <li className="px-3 py-6 text-center text-[13px] text-slate">No signings match that search.</li>}
            </ul>
            {results.length > limit && (
              <button
                type="button"
                onClick={() => setLimit((l) => l + PAGE)}
                className="mt-3 h-10 w-full rounded-full bg-slate-900/[0.05] text-[13px] font-medium text-ink transition-colors hover:bg-slate-900/[0.08]"
              >
                Show more ({(results.length - limit).toLocaleString()} left)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Detail({ r }: { r: Row }) {
  const dims: [string, string | null][] = [
    ["Awareness", r[10]],
    ["Loyalty", r[11]],
    ["Perceived quality", r[12]],
    ["Associations", r[13]],
  ];
  return (
    <div className="grid gap-4 bg-slate-900/[0.02] px-3 pb-4 pt-2 sm:grid-cols-2">
      <div>
        <div className="flex items-baseline justify-between text-[12px]">
          <span className="text-slate">Brand impact percentile</span>
          <span className="font-mono text-ink">{r[6]}</span>
        </div>
        <div className="relative mt-1.5 h-2 overflow-hidden rounded-full bg-slate-900/[0.06]">
          <div className="absolute inset-y-0 rounded-full bg-blue/25" style={{ left: `${r[7]}%`, width: `${Math.max(r[8] - r[7], 1)}%` }} />
          <div className="absolute inset-y-0 left-0 rounded-full bg-blue" style={{ width: `${Math.max(r[6], 1.5)}%` }} />
        </div>
        <p className="mt-1 font-mono text-[10.5px] text-mute">
          likely range {r[7]}–{r[8]}
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[12px]">
          <dt className="text-slate">Fee</dt>
          <dd className="text-right font-mono text-ink">{fmtFee(r[4])}</dd>
          <dt className="text-slate">Value for money</dt>
          <dd className={cn("text-right font-mono", tone(r[9]))}>{r[9] ?? "n/a"}</dd>
          <dt className="text-slate">Brand revenue / yr</dt>
          <dd className="text-right font-mono text-ink">
            {fmtRev(r[14])}
            {r[15] === 1 && <span className="text-mute">*</span>}
          </dd>
        </dl>
      </div>
      <ul className="grid grid-cols-2 content-start gap-1.5">
        {dims.map(([label, g]) => (
          <li key={label} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[12px]">
            <span className="text-slate">{label}</span>
            <span className={cn("font-mono font-medium", tone(g))}>{g ?? "–"}</span>
          </li>
        ))}
        {r[15] === 1 && <li className="col-span-2 text-[10.5px] text-mute">*Revenue outside the Money League is extrapolated.</li>}
      </ul>
    </div>
  );
}
