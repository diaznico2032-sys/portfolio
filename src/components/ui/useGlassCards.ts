"use client";

import { useEffect, type RefObject } from "react";

/** Resolve a card on entry; no subtree scans, observers, or per-move DOM writes. */
export function useGlassCards(rootRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const marked = new Set<HTMLElement>();
    let active: HTMLElement | null = null;
    let pending = 0;
    let next: { target: EventTarget | null; x?: number; y?: number } | null = null;
    const clear = () => {
      if (active) delete active.dataset.glassActive;
      active = null;
    };
    const findCard = (target: EventTarget | null) => {
      let el = target instanceof Element ? target.closest<HTMLElement>('div, li, figure, section, aside, a') : null;
      while (el && el !== root && root.contains(el)) {
        if (marked.has(el)) return el;
        const classes = el.getAttribute('class') ?? '';
        if (!el.closest('[aria-hidden="true"]') && !/\b(?:absolute|fixed)\b/.test(classes)
          && /\brounded-(?:xl|2xl|3xl|\[)/.test(classes) && /\b(?:bg-|border\b)/.test(classes)) {
          const r = el.getBoundingClientRect();
          if (r.width >= 100 && r.height >= 48) {
            el.dataset.glassCard = '';
            marked.add(el);
            return el;
          }
        }
        el = el.parentElement;
      }
      return null;
    };
    const activate = (target: EventTarget | null, x?: number, y?: number) => {
      const card = findCard(target);
      if (card === active) return;
      clear();
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--card-entry-x', `${x === undefined ? r.width / 2 : x - r.left}px`);
      card.style.setProperty('--card-entry-y', `${y === undefined ? r.height / 2 : y - r.top}px`);
      card.dataset.glassActive = '';
      active = card;
    };
    const queue = (target: EventTarget | null, x?: number, y?: number) => {
      next = { target, x, y };
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        if (next) activate(next.target, next.x, next.y);
        next = null;
      });
    };
    const reset = () => { cancelAnimationFrame(pending); pending = 0; next = null; clear(); };
    // Coalesce descendant out/over events so crossing an icon or label never restarts the highlight.
    const over = (e: PointerEvent) => { if (e.pointerType === 'mouse') queue(e.target, e.clientX, e.clientY); };
    const out = (e: PointerEvent) => { if (e.pointerType === 'mouse') queue(e.relatedTarget); };
    const down = (e: PointerEvent) => { if (e.pointerType !== 'mouse') queue(e.target, e.clientX, e.clientY); };
    const release = (e: PointerEvent) => { if (e.pointerType !== 'mouse') reset(); };
    const focus = (e: FocusEvent) => { if (e.target instanceof Element && e.target.matches(':focus-visible')) queue(e.target); };
    const blur = (e: FocusEvent) => queue(e.relatedTarget);
    root.addEventListener('pointerover', over);
    root.addEventListener('pointerout', out);
    root.addEventListener('pointerleave', reset);
    root.addEventListener('pointerdown', down);
    root.addEventListener('focusin', focus);
    root.addEventListener('focusout', blur);
    root.addEventListener('scroll', reset, { capture: true, passive: true });
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    return () => {
      reset();
      root.removeEventListener('pointerover', over);
      root.removeEventListener('pointerout', out);
      root.removeEventListener('pointerleave', reset);
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('focusin', focus);
      root.removeEventListener('focusout', blur);
      root.removeEventListener('scroll', reset, true);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      marked.forEach(el => { delete el.dataset.glassCard; el.style.removeProperty('--card-entry-x'); el.style.removeProperty('--card-entry-y'); });
    };
  }, [rootRef]);
}
