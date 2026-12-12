import { ImageResponse } from "next/og";

export const alt = "Tarun Singh: software engineer, open source, technical writer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#f7f6f2",
          color: "#16161a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontFamily: "monospace" }}>
          tarun@devtarun<span style={{ color: "#0b7a55" }}>:~$</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1 }}>
            Tarun Singh<span style={{ color: "#0b7a55" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 38, marginTop: 28, color: "#3a3a35", maxWidth: 1000, lineHeight: 1.3 }}>
            Full-stack AI engineer at Health Catalyst · Founding engineer on OneBusAway Wayfinder · GSoC &apos;26
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #dedcd3",
            paddingTop: 24,
            fontSize: 26,
            fontFamily: "monospace",
            color: "#5e5e57",
          }}
        >
          <span>devtarun.com</span>
          <span>700+ articles · 2.5M+ reads</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
