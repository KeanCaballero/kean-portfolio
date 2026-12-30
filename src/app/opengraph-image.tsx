import { ImageResponse } from "next/og";

export const alt = "Kean Caballero — Aspiring Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101010",
          color: "#F3F3F3",
          padding: "56px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            fontSize: 16,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#A3A3A3",
          }}
        >
          <div style={{ display: "flex", gap: 48 }}>
            <span style={{ color: "#F3F3F3", fontWeight: 600 }}>K</span>
            <span>ASPIRING FULL-STACK DEVELOPER</span>
            <span>PORTFOLIO 2026</span>
          </div>
          <span>BSIT</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 112,
              fontWeight: 600,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              color: "#F3F3F3",
            }}
          >
            <span>KEAN</span>
            <span>CABALLERO</span>
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#A3A3A3",
              maxWidth: 780,
              lineHeight: 1.45,
            }}
          >
            Curious by nature. Building useful software — full-stack web apps,
            guardrailed AI workflows, and ESP32 hardware prototypes.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 15,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#707070",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
          }}
        >
          <span>RECOVEREASE · PICKLE · MINDBUDDY · OJT FLOW</span>
          <span style={{ color: "#F3F3F3" }}>KEANCABALLERO147@GMAIL.COM</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
