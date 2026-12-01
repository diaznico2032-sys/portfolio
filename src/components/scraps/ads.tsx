"use client";

import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Ad, Frame } from "./adData";
import { useReducedMotion } from "./motion";
import { IMG } from "./ui";

const ALT: Record<string, string> = {
  [IMG.scoop]: "Hands scooping onion and carrot peels off a cutting board, with a kitchen trash can in the background",
  [IMG.sweep]: "A knife sweeping scraps off a cutting board into the Scraps bin clipped to the counter edge",
  [IMG.flip]: "The Scraps basin flipped inside out over a trash can",
  [IMG.before]: "A cluttered galley kitchen counter with a scrap bowl, a plastic bag and a cutting board",
  [IMG.after]: "The same counter, clear, with the Scraps bin full on the counter edge",
  [IMG.hero]: "Scraps food-scrap bin clipped to a butcher-block counter",
};

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

function frameAt(frames: Frame[], t: number) {
  let idx = 0;
  frames.forEach((f, i) => {
    if (t >= f.from) idx = i;
  });
  return idx;
}

function EndCard({ end }: { end: NonNullable<Frame["end"]> }) {
  return (
    <div className="sc-endcard">
      {end.logo && <Image src={IMG.logo} alt="Scraps logo" width={654} height={513} sizes="120px" className="sc-end-logo" />}
      {end.image && (
        <div className="sc-end-img">
          <Image src={IMG.hero} alt={ALT[IMG.hero]} fill sizes="260px" />
        </div>
      )}
      {end.lines.map((l) => (
        <p key={l} className="sc-end-line">
          {l}
        </p>
      ))}
      {end.small?.map((l) => (
        <p key={l} className="sc-end-small">
          {l}
        </p>
      ))}
      {end.cta && <span className="sc-end-cta">{end.cta}</span>}
    </div>
  );
}

/**
 * A storyboard that plays inside a phone frame. It starts when the phone is at least half on screen, pauses when it
 * leaves, and can be paused or replayed. With reduced motion it never autoplays: you step through still frames.
 */
export function AdPhone({ ad }: { ad: Ad }) {
  const reduced = useReducedMotion();
  const phoneRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const elapsed = useRef(0);
  const [t, setT] = useState(0);
  const frameRef = useRef(0);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wipeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRefs = useRef<(HTMLElement | null)[]>([]);
  const lastProgress = useRef<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);

  const ended = t >= ad.length;
  const running = visible && !paused && !ended && !reduced;

  useEffect(() => {
    const el = phoneRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const renderTime = useCallback((time: number) => {
    ad.frames.forEach((f, i) => {
      const p = clamp01((time - f.from) / (f.to - f.from));
      if (p === lastProgress.current[i]) return;
      lastProgress.current[i] = p;
      const media = mediaRefs.current[i];
      const wipe = wipeRefs.current[i];
      const line = lineRefs.current[i];
      const progress = progressRefs.current[i];
      if (f.zoom && media) media.style.transform = 'scale(' + (1 + (f.zoom.scale - 1) * p) + ')';
      if (wipe) wipe.style.clipPath = 'inset(0 ' + (100 - p * 100) + '% 0 0)';
      if (line) line.style.transform = 'translateX(' + (p * 100) + '%)';
      if (progress) progress.style.transform = 'scaleX(' + p + ')';
    });
  }, [ad.frames]);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const time = Math.min(ad.length, elapsed.current + dt);
      elapsed.current = time;
      renderTime(time);
      const next = frameAt(ad.frames, time >= ad.length ? ad.length - 0.001 : time);
      if (next !== frameRef.current) { frameRef.current = next; setT(time); }
      if (time >= ad.length) { setT(ad.length); return; }
      raf = requestAnimationFrame(tick);
    };
    const visibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', visibility); };
  }, [running, ad.length, ad.frames, renderTime]);

  useEffect(() => {
    if (!reduced) { lastProgress.current = []; renderTime(elapsed.current); }
  }, [reduced, renderTime]);

  const cur = reduced ? step : frameAt(ad.frames, ended ? ad.length - 0.001 : t);
  const replay = () => {
    elapsed.current = 0;
    frameRef.current = 0;
    renderTime(0);
    setT(0);
    setPaused(false);
    setStep(0);
  };

  return (
    <div className="sc-ad-phone">
      <div ref={phoneRef} className="sc-phone" role="group" aria-label={`${ad.label}. Concept mockup.`}>
        <div className="sc-phone-screen">
          {ad.frames.map((f, i) => {
            const p = reduced ? (f.wipeTo ? 0.5 : 1) : clamp01((t - f.from) / (f.to - f.from));
            const zoomScale = f.zoom ? 1 + (f.zoom.scale - 1) * p : 1;
            return (
              <div key={i} className={`sc-frame${i === cur ? " is-active" : ""}`} aria-hidden={i !== cur}>
                {f.img && (
                  <div
                    className="sc-frame-media"
                    ref={el => { mediaRefs.current[i] = el; }}
                    style={f.zoom ? { transform: `scale(${zoomScale})`, transformOrigin: `${f.zoom.x}% ${f.zoom.y}%` } : undefined}
                  >
                    <Image src={f.img} alt={ALT[f.img] ?? ""} fill sizes="360px" />
                    {f.wipeTo && (
                      <>
                        <div className="sc-wipe" ref={el => { wipeRefs.current[i] = el; }} style={{ clipPath: `inset(0 ${100 - p * 100}% 0 0)` }}>
                          <Image src={f.wipeTo} alt={ALT[f.wipeTo] ?? ""} fill sizes="360px" />
                        </div>
                        <div ref={el => { lineRefs.current[i] = el; }} className="pointer-events-none absolute inset-0" style={{ transform: `translateX(${p * 100}%)` }}><span className="sc-wipe-line left-0" /></div>
                      </>
                    )}
                  </div>
                )}
                {f.img && <div className="sc-phone-shade" />}
                {f.end && <EndCard end={f.end} />}
                {(f.lines || f.pill) && (
                  <div className="sc-ov">
                    {f.pill && <span className={`sc-pill${f.pillTone === "turmeric" ? " is-turmeric" : ""}`}>{f.pill}</span>}
                    {f.lines?.map((l) => (
                      <p key={l} className="sc-ov-line">
                        {l}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="sc-ad-ctrl">
        <div className="sc-seg" aria-hidden>
          {ad.frames.map((f, i) => {
            const fill = reduced ? (i <= step ? 1 : 0) : clamp01((t - f.from) / (f.to - f.from));
            return (
              <span key={i} className="sc-seg-bar" style={{ flexGrow: f.to - f.from }}>
                <i ref={el => { progressRefs.current[i] = el; }} style={{ width: "100%", transformOrigin: "left", transform: `scaleX(${fill})` }} />
              </span>
            );
          })}
        </div>
        {reduced ? (
          <div className="sc-ctrl-row">
            <button type="button" className="sc-icon-btn" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} aria-label="Previous frame">
              <ChevronLeft aria-hidden size={20} />
            </button>
            <span className="sc-fine">
              Frame {step + 1} of {ad.frames.length}
            </span>
            <button
              type="button"
              className="sc-icon-btn"
              onClick={() => setStep((s) => Math.min(ad.frames.length - 1, s + 1))}
              disabled={step === ad.frames.length - 1}
              aria-label="Next frame"
            >
              <ChevronRight aria-hidden size={20} />
            </button>
          </div>
        ) : (
          <div className="sc-ctrl-row">
            <button
              type="button"
              className="sc-icon-btn"
              onClick={() => setPaused((p) => !p)}
              disabled={ended}
              aria-label={paused ? "Play" : "Pause"}
              aria-pressed={paused}
            >
              {paused ? <Play aria-hidden size={18} /> : <Pause aria-hidden size={18} />}
            </button>
            <button type="button" className={`sc-icon-btn is-replay${ended ? " is-done" : ""}`} onClick={replay} aria-label="Replay">
              <RotateCcw aria-hidden size={18} /> Replay
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
