"use client";

import AboutDetails from "@/components/AboutDetails";
import AboutLinks from "@/components/AboutLinks";
import Image from "next/image";

export default function BackgroundCase() {
  return (
    <article className="text-fg">
      <header className="flex items-end justify-between gap-5 border-b border-line pb-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-2">A little about me</p>
          <h2 className="mt-3 font-display text-[42px] font-black leading-[0.95] tracking-tight sm:text-[64px]">Nick<br />Diaz.</h2>
          <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-fg-2">Marketing &amp; Economics at James Madison University. Class of 2028.</p>
        </div>
        <div className="relative h-40 w-28 shrink-0 overflow-hidden rounded-[20px] bg-[#e9edf2] sm:h-52 sm:w-40">
          <Image src="/images/nick-portrait.png" alt="Nick Diaz" fill sizes="160px" className="object-cover object-top" />
        </div>
      </header>
      <div className="mt-9">
        <AboutDetails />
      </div>
      <footer className="mt-10 border-t border-line pt-6"><AboutLinks /></footer>
    </article>
  );
}
