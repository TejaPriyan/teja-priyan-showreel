import React from "react";
import { AbsoluteFill } from "remotion";
import { DupeText, RoomHeader, ScanlineVeil } from "./kit";
import { G, monoG } from "./theme";

/**
 * GLITCHROOM Static Cover Poster (1080×1920)
 * Pure authentic website Swiss monochrome (#0B0B0B / #F0F0EE) + surgical #E0143C crimson.
 * Center focal monolith locked cleanly inside 1:1 & 4:5 profile grid crop safety.
 * ZERO audio bars · ZERO neon · ZERO generic AI chrome.
 */
export const GlitchRoomCover: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: G.ink,
        color: G.bone,
        backgroundImage: `linear-gradient(${G.lineDark} 1px, transparent 1px), linear-gradient(90deg, ${G.lineDark} 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
        overflow: "hidden",
      }}
    >
      <RoomHeader code="GLITCHROOM" title="INTERACTIVE HORROR PUZZLE" dark accent />

      {/* Subtle authentic horizontal glitch-tear slice across upper canvas */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 310,
          height: 36,
          background: "rgba(224, 20, 60, 0.14)",
          borderTop: `1px solid ${G.crimson}`,
          borderBottom: `1px solid ${G.lineDark}`,
        }}
      />

      {/* Center 1:1 / 4:5 Safe Focal Stack */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "0 54px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 44,
          textAlign: "center",
        }}
      >
        {/* Iconic Room 03 Observer crimson eyes motif */}
        <div style={{ display: "flex", gap: 96, marginBottom: 8 }}>
          {[0, 1].map((i) => (
            <div
              key={i}
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: G.crimson,
                boxShadow: "0 0 42px rgba(224, 20, 60, 0.55)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: G.black }} />
            </div>
          ))}
        </div>

        <div
          style={{
            fontFamily: monoG,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.26em",
            color: G.crimson,
          }}
        >
          SOMETHING IS WRONG WITH THIS WEBSITE.
        </div>

        <DupeText
          text="GLITCHROOM"
          fontSize={128}
          color={G.bone}
          glitch={0.45}
          absFrame={120}
        />

        <div
          style={{
            display: "flex",
            gap: 20,
            flexWrap: "wrap",
            justifyContent: "center",
            fontFamily: monoG,
            fontSize: 19,
            fontWeight: 600,
            letterSpacing: "0.20em",
            color: G.boneDim,
          }}
        >
          <span style={{ padding: "10px 20px", border: `1px solid ${G.lineDark}` }}>8 HIDDEN ROOMS</span>
          <span style={{ padding: "10px 20px", border: `1px solid ${G.crimson}`, color: G.crimson }}>7 ENDINGS</span>
          <span style={{ padding: "10px 20px", border: `1px solid ${G.lineDark}` }}>PURE CODE</span>
        </div>

        {/* Authentic [ ENTER ] Frame */}
        <div
          style={{
            padding: "24px 86px",
            border: `4px solid ${G.bone}`,
            background: G.black,
            fontFamily: monoG,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: "0.30em",
            boxShadow: `10px 10px 0 ${G.crimson}`,
          }}
        >
          [ ENTER ]
        </div>

        {/* Stark High-Contrast Domain Bar */}
        <div
          style={{
            width: "100%",
            maxWidth: 880,
            padding: "26px 32px",
            background: G.bone,
            color: G.ink,
            fontFamily: monoG,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "0.04em",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span>glitchroom.vercel.app</span>
          <span style={{ color: G.crimson }}>↗</span>
        </div>
      </div>

      {/* Minimal Bottom Footer */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          bottom: 64,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: monoG,
          fontSize: 16,
          letterSpacing: "0.2em",
          color: G.mute,
        }}
      >
        <span>SYSTEM STATUS: ONLINE</span>
        <span style={{ color: G.bone }}>BY TEJA PRIYAN</span>
      </div>

      <ScanlineVeil opacity={0.22} />
    </AbsoluteFill>
  );
};
