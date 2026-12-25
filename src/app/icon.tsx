import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101010",
          color: "#F3F3F3",
          fontSize: 34,
          fontWeight: 600,
          letterSpacing: "-0.04em",
          border: "2px solid rgba(255,255,255,0.22)",
          borderRadius: 14,
        }}
      >
        K/
      </div>
    ),
    { ...size }
  );
}
