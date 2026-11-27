import { ImageResponse } from "next/og";
import { hero, projects, site } from "@/lib/content";

export const alt = "Nick Diaz: Marketing and Economics, James Madison University";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#FBFBFD",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#6E6E73" }}>{site.name}</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 112, fontWeight: 700, color: "#1D1D1F", letterSpacing: -5 }}>
          {hero.headline}
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 34, lineHeight: 1.35, color: "#6E6E73", maxWidth: 960 }}>
          {hero.sub}
        </div>
        <div style={{ display: "flex", marginTop: "auto", gap: 14 }}>
          {projects.map((p) => (
            <div
              key={p.id}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 9999,
                background: "#FFFFFF",
                border: "1px solid rgba(0,0,0,0.08)",
                fontSize: 24,
                color: "#1D1D1F",
              }}
            >
              {p.nav}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
