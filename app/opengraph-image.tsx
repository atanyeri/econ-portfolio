import { ImageResponse } from "next/og";
import { site } from "./content";

export const alt = `${site.name}, ${site.title}`;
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
          padding: "80px",
          background: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            borderRadius: 48,
            padding: "72px",
            borderLeft: "24px solid #2563eb",
          }}
        >
          <div style={{ fontSize: 88, fontWeight: 700, color: "#18181b" }}>{site.name}</div>
          <div style={{ fontSize: 38, marginTop: 24, color: "#2563eb" }}>{site.title}</div>
        </div>
      </div>
    ),
    size,
  );
}
