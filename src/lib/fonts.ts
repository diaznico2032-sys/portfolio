import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

/*
 * One family for everything you read (Switzer, a variable neo-grotesk from Fontshare, free for commercial use),
 * plus JetBrains Mono for numbers, labels and code. Both self-hosted at build time.
 */
export const switzer = localFont({
  src: "../fonts/Switzer-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-switzer",
});

export const mono = JetBrains_Mono({ weight: ["400", "500"], subsets: ["latin"], display: "swap", variable: "--font-jbmono" });

export const fontVariables = `${switzer.variable} ${mono.variable}`;
