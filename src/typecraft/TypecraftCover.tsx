import React from "react";
import { AbsoluteFill } from "remotion";
import { Extruded3DText, StudioBackdrop, StudioPill } from "./kit";
import { C, fDisp, fMono } from "./theme";

/**
 * TYPECRAFT Static Cover Poster (1080×1920)
 * Pure sculptural obsidian studio theme (#07080B / #EEF0F5 / #A9C6FF).
 * Center monolith locked inside 1:1 & 4:5 crop boundaries.
 * ZERO voice bars · ZERO neon · ZERO recycled templates.
 */
export const TypecraftCover: React.FC = () => {
  const coverFrame = 210;

  return (
    <AbsoluteFill style={{ background: C.bg, color: C.ink, overflow: "hidden" }}>
      <StudioBackdrop toolLabel="3D KINETIC STUDIO" rightBadge="WEBGL · 60 FPS" />

      {/* Center 1:1 / 4:5 Safe Focal Lockup */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "0 52px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 38,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: fMono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.32em",
            color: C.acc,
          }}
        >
          SHAPE WORDS · BREAK RULES
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Extruded3DText
            text="TYPE"
            fontSize={182}
            fontFamily={fDisp}
            material="chrome"
            depth={14}
            rotY={-10}
            absFrame={coverFrame}
          />
          <Extruded3DText
            text="CRAFT"
            fontSize={160}
            fontFamily={fDisp}
            material="glass"
            depth={10}
            rotY={10}
            absFrame={coverFrame}
            style={{ marginTop: 8 }}
          />
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <StudioPill label="3D PHYSICS" active style={{ fontSize: 16, padding: "11px 22px" }} />
          <StudioPill label="9 GLSL SHADERS" style={{ fontSize: 16, padding: "11px 22px" }} />
          <StudioPill label="MP4 · GIF · SVG" style={{ fontSize: 16, padding: "11px 22px" }} />
        </div>

        <div
          style={{
            marginTop: 6,
            padding: "22px 64px",
            borderRadius: 999,
            background: C.acc,
            color: C.accInk,
            fontFamily: fDisp,
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: "0.14em",
            boxShadow: "0 18px 48px rgba(169, 198, 255, 0.25)",
          }}
        >
          START CRAFTING
        </div>

        <div
          style={{
            width: "100%",
            maxWidth: 900,
            padding: "26px 32px",
            borderRadius: 20,
            background: C.ink,
            color: C.accInk,
            fontFamily: fMono,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "0.02em",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span>typecraft1.vercel.app</span>
          <span style={{ color: "#2D52A0", fontSize: 38 }}>↗</span>
        </div>
      </div>

      {/* Minimal Bottom Footer */}
      <div
        style={{
          position: "absolute",
          left: 54,
          right: 54,
          bottom: 64,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: fMono,
          fontSize: 16,
          letterSpacing: "0.18em",
          color: C.faint,
        }}
      >
        <span>15+ FONTS · ZERO BACKEND</span>
        <span style={{ color: C.dim }}>BY TEJA PRIYAN</span>
      </div>
    </AbsoluteFill>
  );
};
