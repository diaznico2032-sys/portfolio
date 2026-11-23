"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { brandModel } from "@/lib/content";
import { cn } from "@/lib/utils";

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

// One fetch per page load, shared by every mount.
let cache: Promise<Payload> | null = null;
const load = () => (cache ??= fetch(brandModel.dataHref).then((r) => r.json() as Promise<Payload>));

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const GRADES = ["All", "A", "B", "C", "D", "F"] as const;
type Sort = "brand" | "fee" | "date";
const PAGE = 30;

const tone = (g: string | null) =>
  g === "A" || g === "B" ? "text-gold" : g === "C" ? "text-zinc-200" : g ? "text-scarlet" : "text-zinc-600";

const fmtFee = (m: number | null) => (m === null ? "n/a" : m === 0 ? "Free" : `€${m % 1 ? m.toFixed(1) : m}M`);
const fmtRev = (k: number | null) => (k === null ? "n/a" : k >= 1000 ? `€${(k / 1000).toFixed(1)}M` : `€${k}K`);

export default function SigningLookup() {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState(false);
  const [q, setQ] = useState("");
  const [grade, setGrade] = useState<(typeof GRADES)[number]>("All");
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

  // Primary = player + buying club (grades belong to the buying club); secondary adds the selling club.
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
      return list; // the file is already sorted by brand percentile
    };
    return [...order(primary), ...order(secondary)];
  }, [data, index, query, grade, sort]);

  const reset = () => {
    setLimit(PAGE);
    setOpen(null);
  };

  return (
    <div data-no-open className="rounded-2xl border border-hairline bg-obsidian/50 p-4 sm:p-5">
      {/* Controls */}
      <label className="relative block">
        <span className="sr-only">Search signings by player or club</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            reset();
          }}
          placeholder="Search a player or club"
          className="h-11 w-full rounded-xl border border-hairline-strong bg-surface pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-gold/50 focus:outline-none"
        />
      </label>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div role="radiogroup" aria-label="Filter by brand grade" className="flex gap-1">
          {GRADES.map((g) => (
            <button
              key={g}
              type="button"
              role="radio"
              aria-checked={grade === g}
              onClick={() => {
                setGrade(g);
                reset();
              }}
              className={cn(
                "h-7 min-w-8 rounded-md px-2 font-mono text-xs transition-colors",
                grade === g ? "bg-zinc-100 text-obsidian" : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100",
              )}
            >
              {g}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-zinc-500">
          Sort
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as Sort);
              reset();
            }}
            className="h-7 rounded-md border border-hairline bg-surface px-2 text-xs text-zinc-200 focus:border-gold/50 focus:outline-none"
          >
            <option value="brand">Brand impact</option>
            <option value="fee">Transfer fee</option>
            <option value="date">Most recent</option>
          </select>
        </label>
      </div>

      {/* Results */}
      <div className="mt-3" aria-live="polite">
        {!data && !error && (
          <div className="space-y-1.5" aria-label="Loading signings">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded-lg bg-white/[0.03]" />
            ))}
          </div>
        )}
        {error && <p className="py-6 text-center text-sm text-zinc-500">Couldn&apos;t load the signings data.</p>}
        {data && (
          <>
            <p className="mb-2 text-xs text-zinc-500">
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
                      className="grid w-full grid-cols-[1fr_auto_auto] items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-white/[0.03]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-zinc-100">
                          {r[0]}
                          {r[16] === 1 && <span className="ml-2 rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-normal text-zinc-500">provisional</span>}
                        </span>
                        <span className="block truncate text-xs text-zinc-500">
                          {r[1] ? `${r[1]} → ` : ""}
                          {r[2]} · {r[3]}
                        </span>
                      </span>
                      <span className="hidden font-mono text-xs text-zinc-400 sm:block">{fmtFee(r[4])}</span>
                      <span className="flex items-center gap-2">
                        <span className={cn("w-4 text-center font-mono text-base font-medium", tone(r[5]))} title="Brand impact grade">
                          {r[5]}
                        </span>
                        <ChevronDown className={cn("size-4 text-zinc-600 transition-transform", isOpen && "rotate-180")} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <Detail r={r} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-zinc-500">No signings match that search.</li>}
            </ul>
            {results.length > limit && (
              <button
                type="button"
                onClick={() => setLimit((l) => l + PAGE)}
                className="mt-3 w-full rounded-lg border border-hairline py-2 text-sm text-zinc-300 transition-colors hover:border-hairline-strong hover:text-white"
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
  return (
    <div className="grid gap-3 bg-white/[0.02] px-3 pb-4 pt-1 sm:grid-cols-2">
      <div>
        <div className="flex items-baseline justify-between text-xs">
          <span className="text-zinc-500">Brand impact percentile</span>
          <span className="font-mono text-zinc-200">{r[6]}</span>
        </div>
        <div className="relative mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.05]">
          <div className="absolute inset-y-0 rounded-full bg-azure/30" style={{ left: `${r[7]}%`, width: `${Math.max(r[8] - r[7], 1)}%` }} />
          <div className="absolute inset-y-0 left-0 rounded-full bg-gold/85" style={{ width: `${Math.max(r[6], 1.5)}%` }} />
        </div>
        <p className="mt-1 font-mono text-[10px] text-zinc-600">
          likely range {r[7]}–{r[8]}
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          <dt className="text-zinc-500">Fee</dt>
          <dd className="text-right font-mono text-zinc-200">{fmtFee(r[4])}</dd>
          <dt className="text-zinc-500">Value for money</dt>
          <dd className={cn("text-right font-mono", tone(r[9]))}>{r[9] ?? "n/a"}</dd>
          <dt className="text-zinc-500">Brand revenue / yr</dt>
          <dd className="text-right font-mono text-azure">
            {fmtRev(r[14])}
            {r[15] === 1 && <span className="text-zinc-600">*</span>}
          </dd>
        </dl>
      </div>
      <div>
        <p className="text-xs text-zinc-500">Dimension grades</p>
        <ul className="mt-1.5 grid grid-cols-2 gap-1.5">
          {[
            ["Awareness", r[10]],
            ["Loyalty", r[11]],
            ["Quality", r[12]],
            ["Assoc.", r[13]],
          ].map(([k, v]) => (
            <li key={k} className="flex items-center justify-between rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px]">
              <span className="text-zinc-500">{k}</span>
              <span className={tone(v)}>{v ?? "–"}</span>
            </li>
          ))}
        </ul>
        {(r[15] === 1 || r[16] === 1) && (
          <p className="mt-2 text-[11px] leading-snug text-zinc-600">
            {r[15] === 1 && "* Revenue extrapolated: club is outside the Money League. "}
            {r[16] === 1 && "Provisional: the outcome window hasn't closed yet."}
          </p>
        )}
      </div>
    </div>
  );
}
