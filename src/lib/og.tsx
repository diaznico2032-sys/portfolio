import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const dir = join(process.cwd(), "src/fonts/og");
  const [regular, semibold] = await Promise.all([readFile(join(dir, "Switzer-Regular.ttf")), readFile(join(dir, "Switzer-Semibold.ttf"))]);
  return [
    { name: "Switzer", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Switzer", data: semibold, weight: 600 as const, style: "normal" as const },
  ];
}

/** One link-preview layout for every page: the edge colour, a kicker, a big title, one line. */
export async function ogImage({ kicker, title, line, edge = "#2F45FF" }: { kicker: string; title: string; line: string; edge?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#EEF0F3", padding: "64px 72px", fontFamily: "Switzer" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#454852" }}>
          <div style={{ width: 44, height: 4, borderRadius: 4, background: edge }} />
          {kicker}
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: title.length > 16 ? 96 : 120, fontWeight: 600, letterSpacing: -5, lineHeight: 0.95, color: "#0C0D10" }}>
          {title}
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 32, lineHeight: 1.35, color: "#454852", maxWidth: 980 }}>{line}</div>
        <div style={{ display: "flex", marginTop: "auto", justifyContent: "space-between", fontSize: 24, color: "#646873" }}>
          <span>Nicolas Diaz</span>
          <span>nickdiaz.vercel.app</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
