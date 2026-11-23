"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LinkedinIcon } from "@/components/BrandIcons";
import Modal from "@/components/Modal";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for insecure contexts / older browsers.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export default function ContactModal({
  open,
  onClose,
  resumeHref = null,
}: {
  open: boolean;
  onClose: () => void;
  resumeHref?: string | null;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(site.email);
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="contact-title" className="sm:max-w-md">
      <div className="relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -left-20 -top-28 size-72 rounded-full bg-royal/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-16 size-64 rounded-full bg-gold/10 blur-3xl" />

        <h2 id="contact-title" className="relative text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
          Let&apos;s talk.
        </h2>
        <p className="relative mt-3 text-[15px] leading-relaxed text-zinc-400">
          I&apos;m looking for a Summer 2027 internship in marketing, brand strategy or analytics. Email is the fastest way
          to reach me.
        </p>

        <div className="relative mt-6 flex items-center gap-2 rounded-xl border border-hairline-strong bg-obsidian/70 p-1.5 pl-4">
          <Mail className="size-4 shrink-0 text-zinc-500" />
          <span className="min-w-0 flex-1 truncate font-mono text-sm text-zinc-100">{site.email}</span>
          <button
            type="button"
            onClick={onCopy}
            aria-label={copied ? "Email copied" : "Copy email address"}
            className={cn(
              "relative flex h-9 shrink-0 items-center gap-1.5 overflow-hidden rounded-lg px-3 font-mono text-xs transition-colors",
              copied ? "bg-gold text-obsidian" : "bg-zinc-100 text-obsidian hover:bg-white",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "y" : "n"}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="flex items-center gap-1.5"
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? "Copied" : "Copy"}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </p>

        <div className={cn("relative mt-3 grid gap-2", site.linkedinHref ? "grid-cols-2" : "grid-cols-1")}>
          <a
            href={`mailto:${site.email}`}
            className="group flex items-center justify-between rounded-xl border border-hairline px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-hairline-strong hover:text-white"
          >
            Open mail app
            <ArrowUpRight className="size-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          {site.linkedinHref && (
            <a
              href={site.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-hairline px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-hairline-strong hover:text-white"
            >
              <span className="flex items-center gap-2">
                <LinkedinIcon className="size-3.5" /> LinkedIn
              </span>
              <ArrowUpRight className="size-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>

        <p className="relative mt-6 text-xs text-zinc-500">
          {site.location} · English / Español ·{" "}
          {resumeHref ? (
            <a href={resumeHref} download className="text-zinc-300 underline-offset-2 hover:underline">
              Download resume
            </a>
          ) : (
            "Email me and I'll send my resume"
          )}
        </p>
      </div>
    </Modal>
  );
}
