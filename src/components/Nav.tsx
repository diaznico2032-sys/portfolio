"use client";

import { motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { PointerEvent as ReactPointerEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSite } from "@/components/SiteShell";
import LiquidGlass from "@/components/ui/liquid-glass";
import { site } from "@/lib/content";
import { cn, spring, springValue } from "@/lib/utils";

const pill =
  "relative inline-flex h-9 items-center rounded-full px-4 text-[13px] font-medium whitespace-nowrap transition-colors duration-300";

// Exactly what the bar carries: the name, these three, and the Resume button. Contact opens the contact card
// (SiteShell turns any #contact link into that), so it has no section to track.
const ITEMS: { label: string; href: string; section?: string }[] = [
  { label: "Work", href: "#work", section: "work" },
  { label: "About", href: "#about", section: "about" },
  { label: "Contact", href: "#contact" },
];

// Where the rim light starts: up and to the left, like a light above the screen.
const REST = { x: 0.3, y: 0 };

// With the pointer away, the light drifts round the rim: one slow lap every DRIFT_MS, starting at REST.
const DRIFT_MS = 24000;
const DRIFT_START = -2.0;

/**
 * The only glass on the page: a floating pill of liquid glass (components/ui/liquid-glass, by Aakash Mehra) that
 * refracts what scrolls beneath it through its rim, with a slight chromatic split. On every scroll frame the bar
 * measures how much of it sits over an obsidian compartment and springs its tint and text colour toward that.
 * The active indicator sits under Work or About while that section crosses the 45% line.
 */
export default function Nav({ hideOver }: { hideOver?: string } = {}) {
  const { resumeHref, openContact } = useSite();
  // Starts tucked away when a full-screen hero with its own navbar sits at the top of the page.
  const [tucked, setTucked] = useState(!!hideOver);
  const tuckedRef = useRef(tucked);
  useEffect(() => {
    tuckedRef.current = tucked;
  }, [tucked]);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const raf = useRef(0);

  const [active, setActive] = useState("");
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [boxes, setBoxes] = useState<{ x: number; w: number }[]>([]);

  const { scrollY } = useScroll();
  const cover = useMotionValue(0);
  const dark = useSpring(cover, springValue);

  // Clear glass: only a thin wash of tone over it. The text carries a soft halo (.nav-halo) for contrast instead.
  const tint = useTransform(dark, [0, 1], ["rgba(255,255,255,0.14)", "rgba(20,20,22,0.32)"]);
  const shadow = useTransform(
    dark,
    [0, 1],
    [
      "inset 0 1px 0 rgba(255,255,255,0.95), 0 10px 30px -12px rgba(0,0,0,0.16)",
      "inset 0 1px 0 rgba(255,255,255,0.24), 0 10px 30px -12px rgba(0,0,0,0.55)",
    ],
  );

  /*
   * The rim light. Always on: a faint highlight runs round the whole edge, brightest along the top, and a brighter,
   * slightly prismatic glint travels it. With the pointer away the glint drifts slowly round the rim; over the bar it
   * follows the pointer (as fractions of the bar), and when the pointer leaves it eases back into the drift.
   */
  const lightX = useMotionValue(REST.x);
  const lightY = useMotionValue(REST.y);
  const glintX = useSpring(lightX, { stiffness: 260, damping: 30 });
  const glintY = useSpring(lightY, { stiffness: 260, damping: 30 });
  const hover = useMotionValue(0);
  const hoverSoft = useSpring(hover, { stiffness: 200, damping: 28 });
  const fx = useTransform(glintX, (v) => `${(v * 100).toFixed(2)}%`);
  const fy = useTransform(glintY, (v) => `${(v * 100).toFixed(2)}%`);
  // Barely there at rest (any more reads as frost); full strength under the pointer.
  const glintOpacity = useTransform(hoverSoft, [0, 1], [0.2, 1]);

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    lightX.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    lightY.set(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    hover.set(1);
  };

  const onPointerLeave = () => hover.set(0);

  // The drift: round an ellipse through the bar's edges (top centre, right cap, bottom centre, left cap). It holds
  // under the pointer, in a hidden tab and for reduced motion, where the light simply stays where it is.
  const reduceMotion = useReducedMotion();
  useAnimationFrame((time) => {
    if (hover.get() > 0 || reduceMotion || document.hidden || tuckedRef.current) return;
    const a = (time / DRIFT_MS) * Math.PI * 2 + DRIFT_START;
    lightX.set(0.5 + 0.5 * Math.cos(a));
    lightY.set(0.5 + 0.5 * Math.sin(a));
  });

  const measure = useCallback(() => {
    raf.current = 0;
    const nav = navRef.current;
    if (!nav) return;
    const n = nav.getBoundingClientRect();
    let c = 0;
    for (const el of document.querySelectorAll<HTMLElement>('[data-surface="dark"]')) {
      const r = el.getBoundingClientRect();
      const ix = Math.max(0, Math.min(n.right, r.right) - Math.max(n.left, r.left));
      const iy = Math.max(0, Math.min(n.bottom, r.bottom) - Math.max(n.top, r.top));
      c = Math.max(c, (ix * iy) / (n.width * n.height));
    }
    // Tint follows the text tone, not raw coverage: a half-covered bar must still give its text full contrast.
    const isDark = c > 0.5;
    cover.set(isDark ? 1 : 0);
    setTone(isDark ? "dark" : "light");

    const line = window.innerHeight * 0.45;
    const ids = ITEMS.filter((it) => {
      if (!it.section) return false;
      const r = document.getElementById(it.section)?.getBoundingClientRect();
      return !!r && r.top <= line && r.bottom > line;
    }).map((it) => it.section as string);
    // About sits inside the Work area on the page, so when both cross the line, About wins.
    setActive(ids.includes("about") ? "about" : ids.join(","));

    // Stay out of the way until the hero (and its own navbar) has nearly scrolled off.
    if (hideOver) {
      const hero = document.getElementById(hideOver)?.getBoundingClientRect();
      setTucked(!!hero && hero.bottom > 120);
    }
  }, [cover, hideOver]);

  const schedule = useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(measure);
  }, [measure]);

  useMotionValueEvent(scrollY, "change", schedule);

  useEffect(() => {
    schedule();
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [schedule]);

  // Item positions for the active indicator. Re-measured whenever the list resizes (fonts, breakpoints).
  useEffect(() => {
    const ul = listRef.current;
    if (!ul) return;
    const ro = new ResizeObserver(() =>
      setBoxes(itemRefs.current.map((a) => (a ? { x: a.offsetLeft, w: a.offsetWidth } : { x: 0, w: 0 }))),
    );
    ro.observe(ul);
    return () => ro.disconnect();
  }, []);

  const on = active ? active.split(",") : [];
  const idx = ITEMS.map((it, i) => (it.section && on.includes(it.section) ? i : -1)).filter((i) => i >= 0);
  const a = boxes[idx[0]];
  const b = boxes[idx[idx.length - 1]];
  const indicator = idx.length && a && b && b.w ? { x: a.x, width: b.x + b.w - a.x } : null;

  return (
    // Slides off the top while tucked. Transform only: animating opacity here would blank the glass (backdrop root).
    <motion.header
      inert={tucked}
      initial={false}
      animate={{ y: tucked ? -120 : 0 }}
      transition={spring}
      className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4"
    >
      <motion.nav
        ref={navRef}
        aria-label="Primary"
        data-tone={tone}
        className="nav-tone nav-in pointer-events-auto relative flex h-12 w-full max-w-[760px] items-center gap-2 rounded-full pl-5 pr-1.5"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {/* Glass (refraction + chromatic rim), the tone tint inside it, then the specular edge and drop shadow. */}
        <LiquidGlass aria-hidden radius={24} bevelDepth={24} scale={130} aberration={12} frost={0} tint={0} className="absolute inset-0">
          <motion.span className="absolute inset-0" style={{ backgroundColor: tint }} />
        </LiquidGlass>
        {/*
         * The sheen and the rim light sit outside the glass, each on its own isolated layer that alone carries the
         * light's position, so moving the light repaints these two thin layers and never re-runs the refraction.
         */}
        <span aria-hidden className="nav-layer absolute inset-0 overflow-hidden rounded-full">
          <motion.span className="nav-glint absolute inset-0" style={{ opacity: glintOpacity, ["--fx" as string]: fx, ["--fy" as string]: fy }} />
        </span>
        <motion.span
          aria-hidden
          className="nav-shine nav-layer absolute inset-0 rounded-full"
          style={{ ["--fx" as string]: fx, ["--fy" as string]: fy }}
        />
        <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-full" style={{ boxShadow: shadow }} />

        <a href="#top" className="nav-halo relative shrink-0 text-[14px] font-semibold tracking-[-0.01em] text-[var(--nav-fg)] transition-colors duration-300">
          {site.name}
        </a>

        <ul ref={listRef} className="relative mx-auto flex items-center">
          <motion.span
            aria-hidden
            className="absolute inset-y-0 left-0 rounded-full bg-[var(--nav-pill)] transition-colors duration-300"
            initial={false}
            animate={indicator ? { x: indicator.x, width: indicator.width, opacity: 1 } : { opacity: 0 }}
            transition={spring}
          />
          {ITEMS.map((it, i) => {
            const isOn = !!it.section && on.includes(it.section);
            return (
              <li key={it.label}>
                <a
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  href={it.href}
                  aria-current={isOn ? "true" : undefined}
                  aria-haspopup={it.section ? undefined : "dialog"}
                  className={cn(
                    "nav-halo relative block rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-300 sm:px-3.5",
                    isOn ? "text-[var(--nav-fg)]" : "text-[var(--nav-fg-2)] hover:text-[var(--nav-fg)]",
                  )}
                >
                  {it.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="relative flex shrink-0 items-center">
          {resumeHref ? (
            <motion.a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={spring}
              className={cn(pill, "bg-[var(--nav-cta)] text-[var(--nav-cta-fg)] hover:bg-[var(--nav-cta-hover)]")}
            >
              Resume
            </motion.a>
          ) : (
            <motion.button
              type="button"
              onClick={() => openContact("resume")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={spring}
              className={cn(pill, "bg-[var(--nav-cta)] text-[var(--nav-cta-fg)] hover:bg-[var(--nav-cta-hover)]")}
            >
              Resume
            </motion.button>
          )}
        </div>
      </motion.nav>
    </motion.header>
  );
}
