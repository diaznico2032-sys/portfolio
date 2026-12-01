"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import GlassFrame from "@/components/ui/GlassFrame";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const subscribe = () => () => {};

/**
 * Full-screen frosted modal. Opens and closes on a spring (scale + opacity).
 * Esc, the close button, or a click on the frosted area closes it. Focus is trapped while open and restored after.
 */
export default function Modal({
  open,
  onClose,
  label,
  width = "wide",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  width?: "wide" | "narrow";
  children: ReactNode;
}) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const previousWidth = root.clientWidth;
    root.style.overflow = "hidden";
    const scrollbar = root.clientWidth - previousWidth;
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const t = window.setTimeout(() => dialogRef.current?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      document.body.style.paddingRight = "";
      restoreRef.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          tabIndex={-1}
          className="fixed inset-0 z-[100] outline-none"
          initial={false}
        >
          <motion.div aria-hidden className="absolute inset-0 bg-[#111113]/20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} />
          <div
            className="quiet-scroll absolute inset-0 overflow-y-auto overscroll-contain"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <GlassFrame
              floating
              className={cn(
                "surface-light relative mx-auto my-16 border border-white/60 px-6 pb-8 pt-12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] sm:my-20 sm:px-8",
                width === "wide" ? "w-[calc(100%-2rem)] max-w-3xl" : "w-[calc(100%-2rem)] max-w-lg",
              )}
              initial={{ scale: 0.96, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 18 }}
              transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
              <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-30 grid size-9 place-items-center rounded-full border border-white/80 bg-white/50 text-ink shadow-sm">
                <X size={18} strokeWidth={2} aria-hidden />
              </button>
            </GlassFrame>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
