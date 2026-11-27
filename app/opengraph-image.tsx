import { ImageResponse } from "next/og";

export const alt = "Toggle War: Roast My Code. Kind or savage? A live Flagsmith A/B test of AI code reviewers";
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
          background: "linear-gradient(180deg, #0b0903 0%, #1f1704 60%, #5c4207 100%)",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 64 64">
            <rect x="9" y="42" width="46" height="14" rx="7" fill="#ffd333" />
            <g transform="rotate(-16 32 44)">
              <rect x="29" y="17" width="6" height="28" rx="3" fill="#ffd333" />
              <circle cx="32" cy="15" r="11" fill="#ffd333" />
              <circle cx="28" cy="11.5" r="3.2" fill="#fff4c2" />
            </g>
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 8, color: "#d9c98a" }}>TOGGLE WAR: ROAST MY CODE</div>
        </div>
        <div style={{ fontSize: 112, fontWeight: 800, marginTop: 36, lineHeight: 1.02 }}>Kind or savage?</div>
        <div style={{ fontSize: 60, fontWeight: 800, color: "#ffd333" }}>The internet decides.</div>
        <div style={{ fontSize: 30, marginTop: 36, color: "#d9c98a" }}>
          A live Flagsmith A/B test of two AI code reviewers. Join the data.
        </div>
      </div>
    ),
    size,
  );
}
