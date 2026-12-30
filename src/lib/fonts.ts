import { Geist, Geist_Mono } from "next/font/google";

/*
 * Geist for everything you read, Geist Mono for numbers, data labels and code (STYLE_GUIDE.md §3).
 * Both are variable fonts, self-hosted by next/font at build time.
 */
export const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist" });

export const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });

export const fontVariables = `${geist.variable} ${geistMono.variable}`;
