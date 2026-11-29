"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { spring } from "@/lib/utils";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const subscribe = () => () => {};

/**
 * Frosted case-study drawer. Slides in from the right on the site spring; the page stays visible, blurred, behind
 * it. Esc, the close button or a click on the dimmed page closes it. Focus is trapped while open and restored after.
 */
export default function Drawer({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const t = window.setTimeout(() => panelRef.current?.focus({ preventScroll: true }), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const activeEl = document.activeElement;
      if (e.shiftKey && (activeEl === first || activeEl === panelRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && activeEl === last) {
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
        <div key="drawer" className="fixed inset-0 z-[100]">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-[#111113]/20 backdrop-blur-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            initial={{ x: "8%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "6%", opacity: 0 }}
            transition={{ ...spring, opacity: { duration: 0.2 } }}
            className="surface-light absolute inset-y-2 right-2 flex w-[min(780px,calc(100vw-1rem))] flex-col overflow-hidden rounded-[28px] border border-white/70 bg-[#fbfbfd]/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] outline-none backdrop-blur-2xl backdrop-saturate-[180%]"
          >
            <div className="quiet-scroll relative flex-1 overflow-y-auto overscroll-contain px-5 pb-20 pt-16 sm:px-10 sm:pt-16">
              {children}
            </div>
            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-black/[0.06] bg-white/80 text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-colors hover:bg-white"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileTap={{ scale: 0.92 }}
              transition={spring}
            >
              <X size={18} strokeWidth={2} aria-hidden />
            </motion.button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
