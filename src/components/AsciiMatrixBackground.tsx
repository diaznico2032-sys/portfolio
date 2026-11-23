"use client";

import { useEffect, useRef } from "react";

/**
 * Full-bleed reactive ASCII / data-matrix field.
 *
 * Performance model:
 *  - Every glyph × colour level is pre-rendered into a sprite atlas (glow baked in) in small slices,
 *    so a frame is a few thousand cheap drawImage blits with no per-frame fillText or shadowBlur.
 *  - Starts after first paint + webfont, so it never competes with the hero for the main thread.
 *  - Adaptive quality: it samples its own frame rate and steps down a tier (bigger cells, lower
 *    resolution, no glow) on slow devices. Phones and low-core machines start one tier down.
 *  - Runs at half rate while a dialog is open (the field is hidden behind a blur anyway).
 *  - Ambient wave uses separable sine tables, so the cost is per row/column, not per cell.
 *
 * Interaction: pointer spotlight + click ripple, keyboard focus lights the field too, scrolling
 * shifts the wave phase, and floating telemetry follows the section being read and stays off the copy.
 */

const GLYPHS = [" ", "·", "+", "×", "0", "1", "β", "Σ", "∆", "λ", "∂", "π", "µ", "%", "/", "=", "7", "4", "#", "ƒ"];
// [glyph index, weight] for the resting field. Index 0 is blank.
const BASE_POOL: [number, number][] = [
  [0, 0.38],
  [1, 0.3],
  [2, 0.11],
  [3, 0.04],
  [4, 0.05],
  [5, 0.05],
  [6, 0.02],
  [7, 0.025],
  [8, 0.025],
];

/** Floating labels per section (keys match the section ids on the page). Every figure is a real one from the work. */
const TELEMETRY: Record<string, string[]> = {
  top: ["R² 0.85", "Brier 0.498", "n = 4,965", "z ≥ 1.96", "500K sims", "ŷ = Xβ", "p < 0.05", "λ 1.46"],
  work: ["337 passed", "4,965 graded", "Brier 0.498", "z ≥ 1.96", "Elo", "grade A–F", "CPA", "ROAS", "λ 1.46", "500K sims"],
  story: ["Marketing", "Economics", "Build", "CAC", "ROI", "H0", "ŷ = Xβ", "p < 0.05", "∆ WoW", "LTV"],
  "looking-for": ["Summer 2027", "Brand", "Analytics", "Strategy", "EN / ES", "Relocate: yes", "Remote: ok"],
  brief: ["Summer 2027", "EN / ES", "Relocate: yes", "Remote: ok", "Brand", "Analytics", "Strategy"],
};

const LEVELS = 20;
const RADIUS = 180;
const LAYOUT_EVERY_MS = 120;

type Tier = { cell: number; mobileCell: number; maxDpr: number; snippets: number; glow: boolean };
const TIERS: Tier[] = [
  { cell: 18, mobileCell: 16, maxDpr: 2, snippets: 10, glow: true }, // full
  { cell: 22, mobileCell: 20, maxDpr: 1.5, snippets: 7, glow: true }, // balanced
  { cell: 28, mobileCell: 26, maxDpr: 1, snippets: 4, glow: false }, // light
];

type RGB = [number, number, number];
type Stops = [number, RGB][];

// Shared dim band: every ramp is identical slate at rest, so colour only appears under the spotlight.
const DIM: Stops = [
  [0, [24, 24, 27]],
  [0.16, [39, 39, 42]], // #27272A: muted slate
  [0.3, [63, 63, 70]],
];
const RAMPS: Stops[] = [
  // 0: Disney blue
  [...DIM, [0.5, [17, 60, 207]], [0.78, [79, 123, 255]], [1, [190, 208, 255]]],
  // 1: Mickey yellow
  [...DIM, [0.5, [150, 108, 10]], [0.78, [251, 191, 22]], [1, [255, 236, 170]]],
  // 2: Disney red (rare sparks)
  [...DIM, [0.5, [130, 14, 16]], [0.78, [230, 20, 21]], [1, [255, 170, 160]]],
];
// [ramp, weight]: mostly blue, some gold, a few red sparks.
const RAMP_POOL: [number, number][] = [
  [0, 0.56],
  [1, 0.36],
  [2, 0.08],
];

function pickRamp(): number {
  let r = Math.random();
  for (const [idx, w] of RAMP_POOL) {
    r -= w;
    if (r <= 0) return idx;
  }
  return 0;
}

function colorAt(stops: Stops, t: number): RGB {
  for (let i = 1; i < stops.length; i++) {
    const [t1, c1] = stops[i];
    const [t0, c0] = stops[i - 1];
    if (t <= t1) {
      const k = (t - t0) / (t1 - t0);
      return [
        Math.round(c0[0] + (c1[0] - c0[0]) * k),
        Math.round(c0[1] + (c1[1] - c0[1]) * k),
        Math.round(c0[2] + (c1[2] - c0[2]) * k),
      ];
    }
  }
  return stops[stops.length - 1][1];
}

function pickBase(): number {
  let r = Math.random();
  for (const [idx, w] of BASE_POOL) {
    r -= w;
    if (r <= 0) return idx;
  }
  return 1;
}

const yieldToBrowser = () => new Promise<void>((res) => window.setTimeout(res, 0));

/** Builds the sprite atlas one colour ramp at a time, yielding in between so no single task runs long. */
async function buildAtlas(cellPx: number, fontPx: number, family: string, glow: boolean, stale: () => boolean) {
  const atlas = document.createElement("canvas");
  atlas.width = GLYPHS.length * cellPx;
  atlas.height = RAMPS.length * LEVELS * cellPx;
  const g = atlas.getContext("2d");
  if (!g) return atlas;
  g.font = `500 ${fontPx}px ${family}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (let rp = 0; rp < RAMPS.length; rp++) {
    for (let lv = 0; lv < LEVELS; lv++) {
      const t = lv / (LEVELS - 1);
      const [r, gg, b] = colorAt(RAMPS[rp], t);
      const row = rp * LEVELS + lv;
      g.fillStyle = `rgb(${r},${gg},${b})`;
      // Glow is only baked into the hottest levels; that is where it is visible, and it is the costly part.
      if (glow && t > 0.68) {
        g.shadowColor = `rgba(${r},${gg},${b},${0.35 + (t - 0.5)})`;
        g.shadowBlur = cellPx * 0.28 * t;
      } else {
        g.shadowBlur = 0;
      }
      for (let gi = 1; gi < GLYPHS.length; gi++) {
        g.fillText(GLYPHS[gi], gi * cellPx + cellPx / 2, row * cellPx + cellPx / 2 + cellPx * 0.03);
      }
    }
    await yieldToBrowser();
    if (stale()) return null;
  }
  return atlas;
}

type Ripple = { x: number; y: number; t0: number };
type Snippet = { text: string; x: number; y: number; vy: number; age: number; life: number; vis: number };
type Rect = { l: number; t: number; r: number; b: number };

export default function AsciiMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

    // Start one tier down on touch devices, and another on low-core / low-memory / data-saver devices.
    let tier = 0;
    if (window.matchMedia("(pointer: coarse)").matches) tier += 1;
    if ((nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || nav.connection?.saveData) tier += 1;
    tier = Math.min(tier, TIERS.length - 1);
    let cfg = TIERS[tier];

    // ---------- mutable field state (kept out of React on purpose) ----------
    let cancelled = false;
    let dpr = 1;
    let w = 0;
    let h = 0;
    let cell = 18;
    let cp = 36; // cell size in device px
    let cols = 0;
    let rows = 0;
    let xs = new Float32Array(0); // device-px draw origin per column
    let ys = new Float32Array(0);
    let cxs = new Float32Array(0); // css-px centre per column
    let cys = new Float32Array(0);
    let base = new Uint8Array(0);
    let disp = new Uint8Array(0);
    let heat = new Float32Array(0);
    let jitter = new Float32Array(0);
    let ramp = new Uint8Array(0);
    let colWave = new Float32Array(0);
    let rowWave = new Float32Array(0);
    let diagWave = new Float32Array(0);
    let atlas: HTMLCanvasElement | null = null;
    let atlasKey = "";
    let atlasToken = 0;
    let family = "monospace";

    const pointer = { x: -9999, y: -9999, active: false };
    const spot = { x: 0, y: 0, presence: 0 };
    let kbd = false; // spotlight is following keyboard focus rather than the mouse
    let scrollY = 0;
    const ripples: Ripple[] = [];
    const snippets: Snippet[] = [];
    let avoid: Rect[] = [];
    let sectionKey = "top";
    let lastLayout = -1e9;

    let raf = 0;
    let last = performance.now();
    let dirty = true;
    let halfRate = false;

    // adaptive-quality sampling (time-based as well as frame-based, so a very slow device decides quickly)
    let warm = 0;
    let warmStart = 0;
    let sampleN = 0;
    let sampleSum = 0;
    let lastLoop = 0;
    let wasOverlay = false;

    const resolveFamily = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim();
      family = v ? `${v}, monospace` : "ui-monospace, monospace";
    };

    // ---------- keep floating labels off the copy ----------
    const hitsAvoid = (x: number, y: number, bw: number, bh: number) => {
      for (let i = 0; i < avoid.length; i++) {
        const a = avoid[i];
        if (x < a.r + 10 && x + bw > a.l - 10 && y < a.b + 10 && y + bh > a.t - 10) return true;
      }
      return false;
    };

    const spawnSnippet = (initial = false): Snippet => {
      const pool = TELEMETRY[sectionKey] ?? TELEMETRY.top;
      const text = pool[(Math.random() * pool.length) | 0];
      const estW = (text.length + 4) * 6.4 + 8;
      let x = 0;
      let y = 0;
      for (let tries = 0; tries < 8; tries++) {
        x = Math.round(Math.random() * Math.max(1, cols - 8)) * cell + (w - cols * cell) / 2;
        y = Math.random() * h;
        if (!hitsAvoid(x - 4, y - 8, estW, 16)) break;
      }
      return { text, x, y, vy: 6 + Math.random() * 8, age: initial ? Math.random() * 6 : 0, life: 8 + Math.random() * 6, vis: 1 };
    };

    /** Reads layout at most every 120ms: which section is on screen, and where the copy sits. */
    const refreshLayout = (now: number) => {
      if (now - lastLayout < LAYOUT_EVERY_MS) return;
      lastLayout = now;

      const probe = h * 0.4;
      document.querySelectorAll<HTMLElement>("main section[id]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe && TELEMETRY[el.id] && el.id !== sectionKey) {
          sectionKey = el.id;
          canvas.dataset.section = sectionKey;
          // Let the current labels fade out soon; they respawn from the new section's pool.
          for (const sn of snippets) sn.life = Math.min(sn.life, sn.age + 1.2);
        }
      });

      const next: Rect[] = [];
      document.querySelectorAll<HTMLElement>("[data-canvas-avoid]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < h && r.right > 0 && r.left < w) next.push({ l: r.left, t: r.top, r: r.right, b: r.bottom });
      });
      avoid = next;
    };

    // ---------- geometry ----------
    const ensureAtlas = async () => {
      const key = `${cp}|${family}|${cfg.glow}`;
      if (key === atlasKey && atlas) return;
      atlasKey = key;
      atlas = null; // blank for a few ms rather than drawing a stale atlas at the wrong size
      const token = ++atlasToken;
      const next = await buildAtlas(cp, Math.round(cell * 0.68 * dpr), family, cfg.glow, () => cancelled || token !== atlasToken);
      if (next && token === atlasToken && !cancelled) {
        atlas = next;
        dirty = true;
        if (reduceMotion) renderOnce();
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, cfg.maxDpr);
      w = window.innerWidth;
      h = window.innerHeight;
      cell = w < 640 ? cfg.mobileCell : cfg.cell;
      cp = Math.round(cell * dpr);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      const offX = (w - cols * cell) / 2;
      const offY = (h - rows * cell) / 2;
      xs = new Float32Array(cols);
      cxs = new Float32Array(cols);
      ys = new Float32Array(rows);
      cys = new Float32Array(rows);
      for (let c = 0; c < cols; c++) {
        xs[c] = Math.round((offX + c * cell) * dpr);
        cxs[c] = offX + c * cell + cell / 2;
      }
      for (let r = 0; r < rows; r++) {
        ys[r] = Math.round((offY + r * cell) * dpr);
        cys[r] = offY + r * cell + cell / 2;
      }
      const n = cols * rows;
      base = new Uint8Array(n);
      disp = new Uint8Array(n);
      heat = new Float32Array(n);
      jitter = new Float32Array(n);
      ramp = new Uint8Array(n);
      for (let i = 0; i < n; i++) {
        base[i] = pickBase();
        disp[i] = base[i];
        jitter[i] = Math.random();
        ramp[i] = pickRamp();
      }
      colWave = new Float32Array(cols);
      rowWave = new Float32Array(rows);
      diagWave = new Float32Array(cols + rows);

      void ensureAtlas();

      snippets.length = 0;
      lastLayout = -1e9;
      refreshLayout(performance.now());
      const count = w < 640 ? Math.min(5, cfg.snippets) : cfg.snippets;
      for (let i = 0; i < count; i++) snippets.push(spawnSnippet(true));

      spot.x = w * 0.62;
      spot.y = h * 0.42;
      dirty = true;
    };

    const ghostPosition = (t: number) => ({
      x: w * (0.5 + 0.3 * Math.sin(t * 0.21) * Math.cos(t * 0.13)),
      y: h * (0.42 + 0.22 * Math.sin(t * 0.17 + 1.3)),
    });

    // ---------- one frame ----------
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const step = dt * 60; // 1.0 at 60fps

      refreshLayout(now);

      // --- spotlight target: live pointer / keyboard focus, or a slow "ghost" orbit when idle ---
      const target = pointer.active ? pointer : ghostPosition(t);
      const presenceTarget = pointer.active ? 1 : reduceMotion ? 0 : 0.42;
      const follow = reduceMotion ? 1 : 1 - Math.pow(1 - 0.2, step);
      spot.x += (target.x - spot.x) * follow;
      spot.y += (target.y - spot.y) * follow;
      spot.presence += (presenceTarget - spot.presence) * (1 - Math.pow(1 - 0.06, step));

      // --- separable ambient wave tables; scrolling shifts the row phase so the field shimmers as you read ---
      const tw = reduceMotion ? 0 : t;
      const sp = reduceMotion ? 0 : scrollY * 0.004;
      for (let c = 0; c < cols; c++) colWave[c] = Math.sin(c * 0.19 + tw * 0.7);
      for (let r = 0; r < rows; r++) rowWave[r] = Math.sin(r * 0.27 - tw * 0.52 + sp);
      for (let k = 0; k < cols + rows; k++) diagWave[k] = Math.sin(k * 0.085 + tw * 0.33);

      // --- expire ripples ---
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (t - ripples[i].t0 > 1.5) ripples.splice(i, 1);
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Soft Disney-blue bloom under the cursor (one gradient fill, cheap).
      if (spot.presence > 0.02) {
        const gx = spot.x * dpr;
        const gy = spot.y * dpr;
        const gr = RADIUS * 1.6 * dpr;
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        grad.addColorStop(0, `rgba(17,60,207,${0.11 * spot.presence})`);
        grad.addColorStop(0.5, `rgba(251,191,22,${0.025 * spot.presence})`);
        grad.addColorStop(1, "rgba(9,9,11,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
      }

      if (!atlas) return;
      const R2 = RADIUS * RADIUS;
      const decay = reduceMotion ? 0 : Math.pow(0.93, step);
      const scrambleRate = reduceMotion ? 0 : 0.55 * step;
      const twinkle = reduceMotion ? 0 : 0.0005 * step;
      const presence = spot.presence;
      const sx = spot.x;
      const sy = spot.y;
      const L1 = LEVELS - 1;
      const nG = GLYPHS.length - 1;

      for (let r = 0; r < rows; r++) {
        const cy = cys[r];
        const dy = cy - sy;
        const dy2 = dy * dy;
        const rw = rowWave[r];
        const rowOff = r * cols;
        const yDraw = ys[r];
        for (let c = 0; c < cols; c++) {
          const i = rowOff + c;

          // Ambient: 0..1, mapped into the dim slate band.
          const amb = 0.5 + 0.25 * (colWave[c] * rw) + 0.25 * diagWave[c + r];
          let s = 0;

          const dx = cxs[c] - sx;
          const d2 = dx * dx + dy2;
          if (d2 < R2 && presence > 0.01) {
            let f = 1 - Math.sqrt(d2) / RADIUS;
            f = f * f * (3 - 2 * f);
            s = f * presence;
          }

          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const age = t - rp.t0;
            const front = age * 560;
            const rx = cxs[c] - rp.x;
            const ry = cy - rp.y;
            const dist = Math.sqrt(rx * rx + ry * ry);
            const band = 1 - Math.abs(dist - front) / 44;
            if (band > 0) {
              const v = band * (1 - age / 1.5) * 0.9;
              if (v > s) s = v;
            }
          }

          let hv = heat[i] * decay;
          if (s > hv) hv = s;
          heat[i] = hv;

          // Scramble while hot, then settle back to the resting glyph.
          if (hv > 0.06) {
            if (Math.random() < hv * scrambleRate) disp[i] = 1 + ((Math.random() * nG) | 0);
          } else if (disp[i] !== base[i] && Math.random() < 0.08 * step) {
            disp[i] = base[i];
          }
          if (twinkle && Math.random() < twinkle) {
            base[i] = pickBase();
            if (hv <= 0.06) disp[i] = base[i];
          }

          const g = disp[i];
          if (g === 0) continue;

          const intensity = 0.05 + amb * 0.24 + hv * (0.62 + jitter[i] * 0.14);
          const lv = intensity >= 1 ? L1 : (intensity * L1) | 0;
          ctx.drawImage(atlas, g * cp, (ramp[i] * LEVELS + lv) * cp, cp, cp, xs[c], yDraw, cp, cp);
        }
      }

      // --- floating telemetry labels ---
      const fontPx = 10.5 * dpr;
      ctx.font = `500 ${fontPx}px ${family}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "left";
      const visK = reduceMotion ? 1 : 1 - Math.pow(0.75, step);
      for (let i = 0; i < snippets.length; i++) {
        const sn = snippets[i];
        if (!reduceMotion) {
          sn.age += dt;
          sn.y -= sn.vy * dt;
        }
        if (sn.age > sn.life || sn.y < -20) {
          snippets[i] = spawnSnippet();
          continue;
        }
        const fadeIn = Math.min(1, sn.age / 1.4);
        const fadeOut = Math.min(1, (sn.life - sn.age) / 1.6);
        let a = reduceMotion ? 0.8 : Math.max(0, Math.min(fadeIn, fadeOut));
        if (a <= 0) continue;

        const label = `[ ${sn.text} ]`;
        const tw2 = ctx.measureText(label).width;
        // Ease out of the way of the copy; once invisible, move somewhere clear.
        const blocked = hitsAvoid(sn.x - 4, sn.y - 8, tw2 / dpr + 8, 16);
        sn.vis += ((blocked ? 0 : 1) - sn.vis) * visK;
        if (blocked && sn.vis < 0.04) {
          snippets[i] = spawnSnippet();
          continue;
        }
        a *= sn.vis;
        if (a <= 0.01) continue;

        const ddx = sn.x - sx;
        const ddy = sn.y - sy;
        const near = Math.max(0, 1 - Math.sqrt(ddx * ddx + ddy * ddy) / (RADIUS * 1.4)) * presence;
        const px = sn.x * dpr;
        const py = sn.y * dpr;
        ctx.fillStyle = `rgba(9,9,11,${0.9 * a})`;
        ctx.fillRect(px - 4 * dpr, py - 8 * dpr, tw2 + 8 * dpr, 16 * dpr);
        const cr = Math.round(82 + (251 - 82) * near);
        const cg = Math.round(82 + (191 - 82) * near);
        const cb = Math.round(91 + (22 - 91) * near);
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${a * (0.75 + near * 0.25)})`;
        ctx.fillText(label, px, py);
      }
    };

    // ---------- loop with adaptive quality ----------
    const adapt = (now: number, overlay: boolean) => {
      if (overlay !== wasOverlay) {
        // Opening or closing a dialog changes the frame cadence on purpose; restart the sample.
        wasOverlay = overlay;
        warm = 0;
        warmStart = 0;
        sampleN = 0;
        sampleSum = 0;
        lastLoop = now;
        return;
      }
      const dtMs = now - lastLoop;
      lastLoop = now;
      // Skip frames from a backgrounded tab, but count genuinely slow ones: a device stuck at 4fps is exactly
      // the one that should step down.
      if (document.hidden || dtMs > 2000 || overlay) return;
      if (warmStart === 0) warmStart = now;
      if (warm < 30 && now - warmStart < 2500) {
        warm++;
        return;
      }
      sampleSum += dtMs;
      sampleN++;
      if (sampleN < 90 && sampleSum < 3000) return;
      const avg = sampleSum / sampleN;
      sampleN = 0;
      sampleSum = 0;
      if (avg > 28 && tier < TIERS.length - 1) {
        tier++;
        cfg = TIERS[tier];
        canvas.dataset.tier = String(tier);
        warm = 0;
        warmStart = 0;
        resize();
      }
    };

    const loop = (now: number) => {
      const overlay = document.documentElement.dataset.overlay === "1";
      if (overlay) {
        halfRate = !halfRate;
        if (halfRate) {
          raf = requestAnimationFrame(loop);
          return;
        }
      }
      adapt(now, overlay);
      frame(now);
      raf = requestAnimationFrame(loop);
    };

    // Reduced motion: render on demand only (pointer, focus and scroll recolour; nothing animates).
    function renderOnce() {
      if (!dirty) return;
      dirty = false;
      raf = requestAnimationFrame((now) => frame(now));
    }

    // ---------- events ----------
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      kbd = false;
      if (reduceMotion) {
        dirty = true;
        renderOnce();
      }
    };
    const onDown = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      kbd = false;
      if (!reduceMotion) {
        ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() / 1000 });
        if (ripples.length > 4) ripples.shift();
      }
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") pointer.active = false;
    };
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) pointer.active = false;
    };
    const onFocusIn = (e: FocusEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el || typeof el.matches !== "function" || !el.matches(":focus-visible")) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      pointer.x = r.left + r.width / 2;
      pointer.y = r.top + r.height / 2;
      pointer.active = true;
      kbd = true;
      if (reduceMotion) {
        dirty = true;
        renderOnce();
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      if (kbd && !e.relatedTarget) {
        pointer.active = false;
        kbd = false;
      }
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      canvas.style.opacity = Math.max(0.38, 1 - scrollY / 1400).toFixed(3);
      if (reduceMotion) {
        dirty = true;
        renderOnce();
      }
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reduceMotion) renderOnce();
      }, 120);
    };

    // ---------- start after first paint, once the mono font is ready ----------
    const start = async () => {
      if (cancelled) return;
      await Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((res) => window.setTimeout(res, 900))]);
      if (cancelled) return;
      resolveFamily();
      resize();
      canvas.dataset.tier = String(tier); // read by tests / debugging
      canvas.dataset.section = sectionKey;

      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      document.addEventListener("mouseout", onLeave);
      document.addEventListener("focusin", onFocusIn);
      document.addEventListener("focusout", onFocusOut);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);

      onScroll(); // sets the opacity, which fades the canvas in
      last = performance.now();
      lastLoop = last;
      if (reduceMotion) renderOnce();
      else raf = requestAnimationFrame(loop);

      // If the webfont turned out different from the fallback we started with, rebuild the atlas once.
      document.fonts?.ready.then(() => {
        const before = family;
        resolveFamily();
        if (family !== before && !cancelled) void ensureAtlas();
      });
    };

    const ric = window.requestIdleCallback as ((cb: () => void, o?: { timeout: number }) => number) | undefined;
    const idleHandle = ric ? ric(() => void start(), { timeout: 1500 }) : window.setTimeout(() => void start(), 350);

    return () => {
      cancelled = true;
      if (ric && window.cancelIdleCallback) window.cancelIdleCallback(idleHandle);
      else window.clearTimeout(idleHandle);
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseout", onLeave);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500" />
      {/* Vignette keeps the field atmospheric and the content legible. */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_40%,transparent_35%,rgba(9,9,11,0.78)_100%)]" />
    </div>
  );
}
