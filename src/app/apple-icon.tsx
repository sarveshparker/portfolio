import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f6f3ee",
          color: "#1a1a1a",
          fontSize: 120,
          fontStyle: "italic",
          fontFamily: "serif",
        }}
      >
        S<span style={{ color: "#1f3bd1" }}>.</span>
      </div>
    ),
    size
  );
}
