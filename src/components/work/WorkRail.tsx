"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, ViewTransition, type CSSProperties } from "react";
import { projects } from "@/lib/content";

/*
 * The Work rail. Wide screens: a row where one card is open and the rest are narrow tabs with a vertical name.
 * Cards open on click, on keyboard focus, or after a short hover (so sweeping the mouse across doesn't flip them).
 * Movement is transform + clip-path only (globals.css .rail-*). Below 1100px every card is open, stacked.
 */

const WIDE = "(min-width: 1100px)";
const subscribe = (notify: () => void) => {
  const m = window.matchMedia(WIDE);
  m.addEventListener("change", notify);
  return () => m.removeEventListener("change", notify);
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function WorkRail() {
  const [open, setOpen] = useState(0);
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => false);
  const timer = useRef<number | undefined>(undefined);

  const intent = (i: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(i), 140);
  };
  const cancel = () => window.clearTimeout(timer.current);

  return (
    <ul
      className="rail"
      aria-label="Projects"
      style={{ "--rail-h": "clamp(460px, 100svh - 360px, 580px)" } as CSSProperties}
      onPointerLeave={cancel}
    >
      {projects.map((p, i) => {
        const isOpen = i === open;
        return (
          <li
            key={p.slug}
            className="rail-card"
            data-open={isOpen || undefined}
            style={{ "--i": i, "--rest": projects.length - 1, "--after": i > open ? 1 : 0, "--edge": p.edge } as CSSProperties}
            onPointerEnter={(e) => {
              if (wide && e.pointerType === "mouse" && i !== open) intent(i);
            }}
          >
            {/* Closed tab (shown by CSS on wide screens only): the whole tab opens the card */}
            {(
              <button
                type="button"
                className="rail-closed text-left text-white"
                aria-expanded={isOpen}
                aria-label={`${p.title}: show project`}
                tabIndex={isOpen ? -1 : 0}
                onClick={() => setOpen(i)}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) setOpen(i);
                }}
              >
                <span className="absolute left-5 top-6 font-mono text-[12px] text-white/60">{pad(i + 1)}</span>
                <span className="absolute left-1/2 top-16 -translate-x-1/2 whitespace-nowrap text-[22px] font-semibold tracking-[-0.02em] [writing-mode:vertical-rl]">
                  {p.title}
                </span>
              </button>
            )}

            <div className="rail-open surface-dark grid gap-6 p-5 sm:p-7 min-[1100px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] min-[1100px]:gap-10" inert={wide && !isOpen}>
              <div className="flex min-w-0 flex-col max-[1099px]:order-2">
                <p className="flex items-center gap-3 font-mono text-[12px] text-fg-3">
                  <span>{pad(i + 1)}</span>
                  <span aria-hidden className="h-px w-6 bg-line-2" />
                  <span className="truncate">{p.kicker}</span>
                </p>
                <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
                  <h3 className="mt-6 text-[clamp(34px,3.6vw,52px)] font-semibold leading-[0.98] tracking-[-0.04em] text-fg min-[1100px]:mt-auto">
                    {p.title}
                  </h3>
                </ViewTransition>
                <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-fg-2">{p.line}</p>
                <p className="mt-6 flex items-baseline gap-3">
                  <span className="whitespace-nowrap text-[30px] font-semibold tracking-[-0.03em] text-fg">{p.stat.value}</span>
                  <span className="text-[14px] leading-snug text-fg-3">{p.stat.label}</span>
                </p>
                <Link
                  href={`/work/${p.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="group mt-7 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-white px-5 text-[14px] font-medium text-[#0c0d10] transition-colors hover:bg-white/90"
                >
                  {p.cta}
                  <ArrowUpRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
              <Link
                href={`/work/${p.slug}`}
                transitionTypes={["nav-forward"]}
                tabIndex={-1}
                aria-hidden
                className="relative block aspect-[16/10] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_60px_-20px_rgb(0_0_0/0.6)] max-[1099px]:order-1 min-[1100px]:aspect-auto min-[1100px]:h-full"
              >
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 1100px) 640px, (min-width: 640px) 90vw, 100vw"
                  priority={i === 0}
                  className={p.image.fit === "contain" ? (p.image.wideCover ? "object-contain min-[1100px]:object-cover" : "object-contain") : "object-cover"}
                  style={{ objectPosition: p.image.position ?? "50% 0%", background: p.image.bg }}
                />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
