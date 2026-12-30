"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";

const base =
  "press inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-5 text-[14px] font-medium whitespace-nowrap";

/** Surface-aware: "primary" is near-black on white compartments and near-white on obsidian. */
const variants: Record<Variant, string> = {
  primary: "bg-fg text-on-fg hover:opacity-90",
  secondary: "bg-fg/[0.06] text-fg hover:bg-fg/[0.1]",
  outline: "border border-line-2 text-fg hover:bg-fg/[0.04]",
  ghost: "text-accent hover:bg-accent/[0.08]",
};

export function PillButton({
  variant = "secondary",
  className,
  children,
  ...rest
}: { variant?: Variant; children: ReactNode } & Omit<ComponentProps<"button">, "children">) {
  // Press feedback is CSS (the press utility: scale .97 at 120ms); no hover scale (STYLE_GUIDE.md §6).
  return (
    <button type="button" {...rest} className={cn(base, variants[variant], className)}>
      {children}
    </button>
  );
}

export function PillLink({
  href,
  variant = "secondary",
  external,
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "children" | "href">) {
  const cls = cn(base, variants[variant], className);
  if (external || href.endsWith(".pdf")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
