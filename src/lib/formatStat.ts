import type { Stat } from "@/lib/content";

export function formatStat({ decimals = 0, prefix = "", suffix = "" }: Pick<Stat, "decimals" | "prefix" | "suffix">) {
  const formatter = new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (value: number) =>
    `${prefix}${formatter.format(value)}${suffix}`;
}
