import { Fraunces, Instrument_Sans } from "next/font/google";
import "@/components/scraps/scraps.css";

// Scraps' own type pair. Loaded only on this route and exposed as variables on the .scraps wrapper,
// so nothing here reaches the rest of the portfolio.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export default function ScrapsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={`scraps ${fraunces.variable} ${instrument.variable}`}>{children}</div>;
}
