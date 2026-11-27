"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn, spring } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-5 text-[14px] font-medium whitespace-nowrap transition-colors duration-200";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-[#333336]",
  secondary: "bg-black/[0.05] text-ink hover:bg-black/[0.08]",
  ghost: "text-link hover:bg-[#0066cc]/[0.06]",
};

const press = { whileHover: { scale: 1.02 }, whileTap: { scale: 0.97 }, transition: spring };

const MotionLink = motion.create(Link);

export function PillButton({
  variant = "secondary",
  className,
  children,
  ...rest
}: { variant?: Variant; children: ReactNode } & Omit<ComponentProps<typeof motion.button>, "children">) {
  return (
    <motion.button type="button" {...press} {...rest} className={cn(base, variants[variant], className)}>
      {children}
    </motion.button>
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
} & Omit<ComponentProps<typeof motion.a>, "children" | "href">) {
  const cls = cn(base, variants[variant], className);
  if (external || href.endsWith(".pdf")) {
    return (
      <motion.a href={href} target="_blank" rel="noopener noreferrer" {...press} {...rest} className={cls}>
        {children}
      </motion.a>
    );
  }
  return (
    <MotionLink href={href} {...press} className={cls}>
      {children}
    </MotionLink>
  );
}
