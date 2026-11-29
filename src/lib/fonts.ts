import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";

/*
 * One type system for the hero and the rest of the site, self-hosted at build time and applied on <html>:
 *   display  Inter 900, for the giant name, section labels and card titles
 *   sans     Figtree (one variable file, 300-900), for everything you read
 *   mono     IBM Plex Mono, for data labels and code
 * The variable names are the ones the hero's own CSS reads (--font-ea-*); globals.css maps the site's tokens to them.
 */
export const display = Inter({ weight: "900", subsets: ["latin"], display: "swap", variable: "--font-ea-inter" });
export const sans = Figtree({ weight: "variable", subsets: ["latin"], display: "swap", variable: "--font-ea-figtree" });
export const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], display: "swap", variable: "--font-ea-plex" });

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
