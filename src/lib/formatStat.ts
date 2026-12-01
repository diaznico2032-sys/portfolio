import type { Stat } from "@/lib/content";

export function formatStat({ decimals = 0, prefix = "", suffix = "" }: Pick<Stat, "decimals" | "prefix" | "suffix">) {
  return (value: number) =>
    `${prefix}${value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
}
