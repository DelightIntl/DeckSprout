import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name}: know what to buy next`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const stickers = [
    { p: "$0.40", r: -8, c: "#ff7e1b" },
    { p: "$2", r: 5, c: "#ff7e1b" },
    { p: "$12", r: -3, c: "#e2e2da" },
  ];
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f8f2ed", padding: 64, color: "#2b2d25" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 800 }}>
          <div style={{ width: 44, height: 44, borderRadius: 999, background: "#ff7e1b" }} />
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>Know what to buy next.</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 32, maxWidth: 640 }}>Tick what you own. Set a budget. Get the order.</div>
          <div style={{ display: "flex", gap: 18 }}>
            {stickers.map((s) => (
              <div
                key={s.p}
                style={{ width: 110, height: 110, borderRadius: 999, background: s.c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 800, transform: `rotate(${s.r}deg)` }}
              >
                {s.p}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
