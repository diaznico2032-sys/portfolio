"use client";

import { motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import type { PointerEvent as ReactPointerEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSite } from "@/components/SiteShell";
import LiquidGlass from "@/components/ui/liquid-glass";
import { site } from "@/lib/content";
import { cn, spring, springValue } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

const pill =
  "relative inline-flex h-9 items-center rounded-full px-4 text-[13px] font-medium whitespace-nowrap transition-colors duration-300";

// Contact opens the contact card, so it has no section to track.
const ITEMS: { label: string; href: string; section?: string }[] = [
  { label: "Work", href: "#work", section: "work" },
  { label: "About", href: "#about", section: "about" },
  { label: "Contact", href: "#contact" },
];

// Where the rim light starts: up and to the left, like a light above the screen.
const REST = { x: 0.3, y: 0 };

// With the pointer away, the light drifts round the rim: one slow lap every DRIFT_MS, starting at REST.
const DRIFT_MS = 24000;

/**
 * One fixed refraction surface with a composited moving highlight and elastic selector. On every scroll frame the bar
 * measures how much of it sits over an obsidian compartment and springs its tint and text colour toward that.
 * The active indicator sits under Work or About while that section crosses the 45% line.
 */
export default function Nav({ hideOver }: { hideOver?: string } = {}) {
  const { resumeHref, openContact, overlayOpen } = useSite();
  // Starts tucked away when a full-screen hero with its own navbar sits at the top of the page.
  const [tucked, setTucked] = useState(!!hideOver);
  const tuckedRef = useRef(tucked);
  useEffect(() => {
    tuckedRef.current = tucked;
  }, [tucked]);
  const navRef = useRef<HTMLElement>(null);
  const bounds = useRef<DOMRect | null>(null);
  const visible = useRef(false);
  const entering = useRef(false);
  const surfaces = useRef<HTMLElement[]>([]);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const raf = useRef(0);
  const geometry = useRef<{
    nav: DOMRect;
    surfaces: { left: number; right: number; top: number; bottom: number }[];
    sections: { id: string; top: number; bottom: number }[];
    heroBottom?: number;
  } | null>(null);

  const [active, setActive] = useState("");
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [boxes, setBoxes] = useState<{ x: number; w: number }[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [pressed, setPressed] = useState<number | null>(null);
  const [resting, setResting] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    surfaces.current = Array.from(document.querySelectorAll<HTMLElement>('[data-surface="dark"]'));
    const check = () => {
      visible.current = getComputedStyle(nav).visibility === "visible";
      bounds.current = null;
    };
    const animation = (event: AnimationEvent) => {
      if (event.animationName === "nav-in") entering.current = event.type === "animationstart";
      check();
    };
    check();
    nav.addEventListener("animationstart", animation);
    nav.addEventListener("animationend", animation);
    nav.addEventListener("animationcancel", animation);
    window.addEventListener("hashchange", check);
    return () => {
      nav.removeEventListener("animationstart", animation);
      nav.removeEventListener("animationend", animation);
      nav.removeEventListener("animationcancel", animation);
      window.removeEventListener("hashchange", check);
    };
  }, [reduceMotion]);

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
  const drift = useRef({
    angle: Math.atan2(REST.y - 0.5, REST.x - 0.5),
    radius: Math.hypot(REST.x - 0.5, REST.y - 0.5),
    elapsed: 0,
  });
  const hover = useMotionValue(0);
  const hoverSoft = useSpring(hover, { stiffness: 200, damping: 28 });
  const navWidth = useMotionValue(760);
  const shineX = useTransform(() => glintX.get() * navWidth.get() - 200);
  const shineY = useTransform(glintY, v => v * 48 - 110);
  // Barely there at rest (any more reads as frost); full strength under the pointer.
  const glintOpacity = useTransform(hoverSoft, [0, 1], [0.2, 1]);

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = entering.current ? e.currentTarget.getBoundingClientRect() : bounds.current ?? (bounds.current = e.currentTarget.getBoundingClientRect());
    lightX.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    lightY.set(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    hover.set(1);
  };

  const onPointerLeave = () => {
    if (!hover.get()) return;
    // Resume from the visible shine, including any lag behind a fast-moving pointer.
    const x = glintX.get();
    const y = glintY.get();
    drift.current = {
      angle: Math.atan2(y - 0.5, x - 0.5),
      radius: Math.hypot(x - 0.5, y - 0.5),
      elapsed: 0,
    };
    lightX.set(x);
    lightY.set(y);
    hover.set(0);
  };

  // The drift: round an ellipse through the bar's edges (top centre, right cap, bottom centre, left cap). It holds
  // under the pointer, in a hidden tab and for reduced motion, where the light simply stays where it is.
  useAnimationFrame((_, delta) => {
    if (hover.get() > 0 || reduceMotion || document.hidden || tuckedRef.current || !visible.current || overlayOpen) return;
    // Integrate from the last position, never from a separate wall-clock animation.
    // Ease back to rim distance and idle speed without snapping to the ellipse.
    const dt = Math.min(delta, 64);
    const d = drift.current;
    d.elapsed += dt;
    d.angle += (dt / DRIFT_MS) * Math.PI * 2 * Math.min(d.elapsed / 1200, 1);
    d.radius += (0.5 - d.radius) * (1 - Math.exp(-dt / 3000));
    lightX.set(0.5 + d.radius * Math.cos(d.angle));
    lightY.set(0.5 + d.radius * Math.sin(d.angle));
  });

  const measure = useCallback(() => {
    raf.current = 0;
    const nav = navRef.current;
    if (!nav) return;
    const y = window.scrollY;
    // Read geometry only when layout changes, not after every animated DOM write.
    if (!geometry.current) {
      const rect = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { left: r.left, right: r.right, top: r.top + y, bottom: r.bottom + y };
      };
      const hero = hideOver ? document.getElementById(hideOver) : null;
      geometry.current = {
        nav: nav.getBoundingClientRect(),
        surfaces: surfaces.current.map(rect),
        sections: ITEMS.flatMap(it => {
          const el = it.section ? document.getElementById(it.section) : null;
          return el ? [{ id: it.section!, ...rect(el) }] : [];
        }),
        heroBottom: hero ? rect(hero).bottom : undefined,
      };
    }
    const { nav: n, surfaces: darkSurfaces, sections, heroBottom } = geometry.current;
    let c = 0;
    for (const r of darkSurfaces) {
      const ix = Math.max(0, Math.min(n.right, r.right) - Math.max(n.left, r.left));
      const iy = Math.max(0, Math.min(n.bottom, r.bottom - y) - Math.max(n.top, r.top - y));
      c = Math.max(c, (ix * iy) / (n.width * n.height));
    }
    // Tint follows the text tone, not raw coverage: a half-covered bar must still give its text full contrast.
    const isDark = c > 0.5;
    cover.set(isDark ? 1 : 0);
    setTone(isDark ? "dark" : "light");

    const line = y + window.innerHeight * 0.45;
    const ids = sections.filter(r => r.top <= line && r.bottom > line).map(r => r.id);
    // About sits inside the Work area on the page, so when both cross the line, About wins.
    setActive(ids.includes("about") ? "about" : ids.join(","));

    // Stay out of the way until the hero (and its own navbar) has nearly scrolled off.
    if (hideOver) {
      setTucked(heroBottom !== undefined && heroBottom - y > 120);
    }
  }, [cover, hideOver]);

  const schedule = useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(measure);
  }, [measure]);

  useMotionValueEvent(scrollY, "change", schedule);

  useEffect(() => {
    const refresh = () => { geometry.current = null; schedule(); };
    const entered = (event: AnimationEvent) => {
      if (["nav-in", "after-intro-enter"].includes(event.animationName)) refresh();
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(document.body);
    refresh();
    window.addEventListener("resize", refresh);
    document.addEventListener("animationend", entered);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", refresh);
      document.removeEventListener("animationend", entered);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [schedule, tucked]);

  // All five controls share the nav's coordinate space, including the name and Resume.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const ro = new ResizeObserver(() => {
      bounds.current = null;
      const origin = nav.getBoundingClientRect().left;
      navWidth.set(nav.getBoundingClientRect().width);
      setBoxes(itemRefs.current.map((item) => {
        if (!item) return { x: 0, w: 0 };
        const box = item.getBoundingClientRect();
        return { x: box.left - origin, w: box.width };
      }));
    });
    ro.observe(nav);
    itemRefs.current.forEach((item) => { if (item) ro.observe(item); });
    return () => ro.disconnect();
  }, [navWidth]);

  const on = active ? active.split(",") : [];
  const interacting = pressed ?? hovered ?? focused;
  const selectedBox = boxes[interacting ?? resting];
  const target = selectedBox?.w ? { x: selectedBox.x, width: selectedBox.w } : null;
  const lensX = useSpring(0, { stiffness: 440, damping: 34 });
  const lensWidth = useSpring(0, { stiffness: 440, damping: 34 });
  const velocity = useSpring(useVelocity(lensX), { stiffness: 120, damping: 24 });
  const stretch = useTransform(velocity, (v) => reduceMotion ? 1 : 1 + Math.min(Math.abs(v) / 6500, 0.12));
  const squash = useTransform(stretch, (v) => 1 - (v - 1) * 0.45);
  const lensScaleX = useTransform(() => lensWidth.get() / 100 * stretch.get());
  const positioned = useRef(false);
  const targetX = target?.x;
  const targetWidth = target?.width;
  useEffect(() => {
    if (targetX === undefined || targetWidth === undefined) return;
    if (reduceMotion || !positioned.current) {
      lensX.jump(targetX);
      lensWidth.jump(targetWidth);
    } else {
      lensX.set(targetX);
      lensWidth.set(targetWidth);
    }
    positioned.current = true;
  }, [targetX, targetWidth, reduceMotion, lensX, lensWidth]);
  useEffect(() => {
    const release = () => setPressed(null);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", release);
    };
  }, []);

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
        className="nav-tone nav-in pointer-events-auto relative flex h-12 w-full max-w-[760px] items-center gap-1 rounded-full px-1.5 sm:gap-2"
        onPointerMove={onPointerMove}
        onPointerEnter={() => { bounds.current = null; }}
        onPointerLeave={() => { onPointerLeave(); setHovered(null); setFocused(null); setPressed(null); }}
        onPointerOver={(e) => {
          if (e.pointerType === "touch") return;
          const item = (e.target as Element).closest<HTMLElement>("[data-nav-index]");
          if (item) { const i = Number(item.dataset.navIndex); setHovered(i); setResting(i); }
        }}
        onPointerDownCapture={(e) => {
          if (e.button !== 0) return;
          const item = (e.target as Element).closest<HTMLElement>("[data-nav-index]");
          if (item) { const i = Number(item.dataset.navIndex); setPressed(i); setResting(i); }
        }}
        onFocusCapture={(e) => {
          const item = (e.target as Element).closest<HTMLElement>("[data-nav-index]");
          if (item && item.matches(":focus-visible")) {
            const i = Number(item.dataset.navIndex); setHovered(null); setFocused(i); setResting(i);
          }
        }}
        onBlurCapture={() => { setFocused(null); setPressed(null); }}
        onKeyDownCapture={(e) => {
          const item = (e.target as Element).closest<HTMLElement>("[data-nav-index]");
          if (item && (e.key === "Enter" || (e.key === " " && item.tagName === "BUTTON"))) {
            const i = Number(item.dataset.navIndex); setPressed(i); setResting(i);
          }
        }}
        onKeyUpCapture={() => setPressed(null)}
      >
        {/* One fixed displacement pass. Highlights and selector move independently above the material. */}
        <LiquidGlass aria-hidden radius={24} bevelDepth={22} scale={140} aberration={0} frost={0} tint={0} className="pointer-events-none absolute inset-0">
          <motion.span className="nav-material absolute inset-0 rounded-full" style={{ backgroundColor: tint }} />
        </LiquidGlass>
        {/*
         * The sheen and the rim light sit outside the glass, each on its own isolated layer that alone carries the
         * light's position, so moving the light repaints these two thin layers and never re-runs the refraction.
         */}
        <span aria-hidden className="nav-layer absolute inset-0 overflow-hidden rounded-full">
          <motion.span className="nav-glint" style={{ opacity: glintOpacity, x: shineX, y: shineY }} />
        </span>
        <span
          aria-hidden
          className="nav-shine nav-layer absolute inset-0 rounded-full"
        />
        <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-full" style={{ boxShadow: shadow }} />

          <span aria-hidden className="pointer-events-none absolute inset-0">
            <motion.span className="absolute top-1.5 left-0 h-9 w-[100px] origin-left" style={{ x: lensX, scaleX: lensScaleX, scaleY: squash }}>
              <motion.span
                className="nav-lens absolute inset-0 rounded-full"
                data-engaged={interacting !== null || undefined}
                data-pressed={pressed !== null || undefined}
                initial={false}
                animate={{ opacity: target ? 1 : 0, scale: !reduceMotion && pressed !== null ? 0.93 : 1 }}
                transition={reduceMotion ? { duration: 0 } : { ...spring, opacity: { duration: 0.14 } }}
              />
            </motion.span>
          </span>
        <a ref={(el) => { itemRefs.current[0] = el; }} data-nav-index="0" href="#top" className="nav-halo relative inline-flex h-9 shrink-0 items-center rounded-full px-2 text-[14px] font-semibold tracking-[-0.01em] text-[var(--nav-fg)] transition-colors duration-300 sm:px-3">
          {site.name}
        </a>

        <ul className="relative mx-auto flex items-center">
          {ITEMS.map((it, i) => {
            const isOn = !!it.section && on.includes(it.section);
            return (
              <li key={it.label}>
                <a
                  ref={(el) => {
                    itemRefs.current[i + 1] = el;
                  }}
                  data-nav-index={i + 1}
                  href={it.href}
                  onClick={it.href === "#contact" ? (event) => {
                    event.preventDefault();
                    openContact();
                  } : undefined}
                  aria-current={isOn ? "true" : undefined}
                  aria-haspopup={it.section ? undefined : "dialog"}
                  className={cn(
                    "nav-halo relative block rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-300 sm:px-3.5",
                    isOn || (interacting ?? resting) === i + 1 ? "text-[var(--nav-fg)]" : "text-[var(--nav-fg-2)] hover:text-[var(--nav-fg)]",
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
              ref={(el) => { itemRefs.current[4] = el; }}
              data-nav-index="4"
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              transition={spring}
              className={cn(pill, "border border-current/10 text-[var(--nav-fg)]")}
            >
              Resume
            </motion.a>
          ) : (
            <motion.button
              ref={(el) => { itemRefs.current[4] = el; }}
              data-nav-index="4"
              type="button"
              onClick={() => openContact("resume")}
              transition={spring}
              className={cn(pill, "border border-current/10 text-[var(--nav-fg)]")}
            >
              Resume
            </motion.button>
          )}
        </div>
      </motion.nav>
    </motion.header>
  );
}
