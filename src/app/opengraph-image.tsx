import { ImageResponse } from "next/og";
import { positioning, site } from "@/lib/content";

export const alt = "Nick Diaz: marketing, economics and the tools to connect them";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Deterministic ASCII field (latin glyphs only; the default OG font has no Greek).
const GLYPHS = ["·", "·", "·", "+", "×", "0", "1", " ", " "];
function field(rows: number, cols: number) {
  let s = 7;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => GLYPHS[Math.floor(rand() * GLYPHS.length)]).join(" "),
  );
}

export default function OpengraphImage() {
  const lines = field(22, 44);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#09090b", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            right: -40,
            top: 10,
            display: "flex",
            flexDirection: "column",
            fontSize: 22,
            lineHeight: 1.25,
            color: "#27272a",
            fontFamily: "monospace",
          }}
        >
          {lines.map((l, i) => (
            <div key={i} style={{ display: "flex", whiteSpace: "pre" }}>
              {l}
            </div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(90deg, #09090b 0%, #09090b 48%, rgba(9,9,11,0.2) 100%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 80px", position: "relative", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#e4e4e7" }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#E61415" }} />
            Open to Summer 2027 internships
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 132, fontWeight: 700, color: "#ffffff", letterSpacing: -6 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 36, lineHeight: 1.25, color: "#a1a1aa", maxWidth: 820 }}>
            {positioning.headline}
          </div>
          <div style={{ display: "flex", marginTop: "auto", alignItems: "center", gap: 18, fontSize: 26, color: "#71717a" }}>
            <div style={{ width: 56, height: 6, background: "#FBBF16", borderRadius: 3 }} />
            JMU &apos;28 · Marketing &amp; Economics · Founder, NarrateIQ
          </div>
        </div>
      </div>
    ),
    size,
  );
}
