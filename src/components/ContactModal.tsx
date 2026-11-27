"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import Modal from "@/components/ui/Modal";
import { site } from "@/lib/content";
import { cn, spring } from "@/lib/utils";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers or a denied permission: fall back to a hidden textarea.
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

/** Copy-to-clipboard button whose icon morphs to a check on success. Shared with the footer. */
export function CopyEmailButton({ className, label = "Copy email" }: { className?: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={spring}
      onClick={async () => {
        if (await copyText(site.email)) {
          setCopied(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setCopied(false), 1800);
        }
      }}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-5 text-[14px] font-medium whitespace-nowrap transition-colors duration-200",
        copied ? "bg-pass/10 text-pass" : "bg-black/[0.05] text-ink hover:bg-black/[0.08]",
        className,
      )}
    >
      <span className="relative grid size-4 place-items-center" aria-hidden>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={copied ? "check" : "copy"}
            initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.4, opacity: 0, rotate: 30 }}
            transition={spring}
            className="absolute"
          >
            {copied ? <Check size={16} strokeWidth={2.4} /> : <Copy size={15} strokeWidth={2} />}
          </motion.span>
        </AnimatePresence>
      </span>
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </motion.button>
  );
}

function Row({ href, icon, title, detail }: { href: string; icon: ReactNode; title: string; detail: string }) {
  const external = href.startsWith("http") || href.endsWith(".pdf");
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={spring}
      className="group flex items-center gap-4 rounded-2xl border border-hairline bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[var(--shadow-lift)]"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-frame-2 text-ink">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium text-ink">{title}</span>
        <span className="block truncate text-[13px] text-slate">{detail}</span>
      </span>
      <ArrowUpRight size={16} className="shrink-0 text-mute transition-colors group-hover:text-ink" aria-hidden />
    </motion.a>
  );
}

export default function ContactModal({
  open,
  reason,
  onClose,
  resumeHref,
}: {
  open: boolean;
  reason: "contact" | "resume";
  onClose: () => void;
  resumeHref: string | null;
}) {
  return (
    <Modal open={open} onClose={onClose} label="Contact" width="narrow">
      <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-ink">Contact</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-slate">
        {reason === "resume" && !resumeHref
          ? "Email me and I'll send my current resume."
          : "Email is the fastest way to reach me."}
      </p>

      <div className="mt-7 rounded-[22px] border border-hairline bg-white p-5 shadow-[var(--shadow-stage)]">
        <p className="text-[13px] text-slate">Email</p>
        <p className="mt-1 break-all font-mono text-[15px] text-ink sm:text-[16px]">{site.email}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <CopyEmailButton />
          <motion.a
            href={`mailto:${site.email}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={spring}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#333336]"
          >
            <Mail size={15} aria-hidden /> Write an email
          </motion.a>
        </div>
      </div>

      <div className="mt-3 space-y-3">
        <Row href={site.linkedinHref} icon={<LinkedinIcon className="size-4" />} title="LinkedIn" detail="in/nickdiazbedregal" />
        <Row href={site.githubHref} icon={<GithubIcon className="size-4" />} title="GitHub" detail="diaznico2032-sys" />
        {resumeHref && <Row href={resumeHref} icon={<FileText size={16} />} title="Resume" detail="PDF · November 2026" />}
      </div>
    </Modal>
  );
}
