import { ImageResponse } from "next/og";

export const alt = "Roast My Code: kind mentor vs savage roast, a live A/B test";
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
          background: "#09090b",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 800 }}>Roast My Code 🔥</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#a1a1aa" }}>
          Kind mentor vs savage roast. Which review do devs actually copy?
        </div>
        <div style={{ fontSize: 32, marginTop: 56, color: "#fb923c" }}>
          A live Flagsmith Experimentation A/B test. Join the data.
        </div>
      </div>
    ),
    size,
  );
}
