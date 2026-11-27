import { ImageResponse } from "next/og";

export const alt = "Toggle War: Kind or savage? A live Flagsmith A/B test of AI code reviewers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(115deg, #0c3b3a 0%, #07070c 45%, #07070c 55%, #4a1a0c 100%)",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex", width: 150, height: 76, borderRadius: 38, background: "linear-gradient(90deg,#35e0c8,#ff6b3d)", alignItems: "center", justifyContent: "flex-end", padding: 8 }}>
            <div style={{ width: 60, height: 60, borderRadius: 30, background: "#07070c" }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 8, color: "#a1a1aa" }}>TOGGLE WAR</div>
        </div>
        <div style={{ fontSize: 112, fontWeight: 800, marginTop: 36, lineHeight: 1.02 }}>Kind or savage?</div>
        <div style={{ fontSize: 56, fontWeight: 800, color: "#ff6b3d" }}>The internet decides.</div>
        <div style={{ fontSize: 30, marginTop: 36, color: "#a1a1aa" }}>
          A live Flagsmith A/B test of two AI code reviewers. Join the data.
        </div>
      </div>
    ),
    size,
  );
}
