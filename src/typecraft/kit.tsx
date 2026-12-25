import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { getTypecraftPulse } from "./audioData";
import { C, fDisp, fMono, fUI, TRANS_OVERLAP } from "./theme";

export type TransitionMode = "none" | "whip" | "liquid" | "curtain" | "iris" | "barrel" | "zdive";
export type MaterialSkin = "chrome" | "glass" | "liquid" | "rubber" | "ice";

/**
 * Multi-Mode 60 FPS Transition & Warping Rig
 * Supports 6 genuinely distinct transitions connecting every scene:
 *  - whip:    high-speed velocity pan + elastic skewX shear slingshot
 *  - liquid:  real SVG <feTurbulence> + <feDisplacementMap> fluid ripple melt
 *  - curtain: kinetic expanding multi-louver split mask
 *  - iris:    circular optical aperture clipPath wipe with glacial chrome rim
 *  - barrel:  3D perspective rotateY barrel flip warp
 *  - zdive:   exponential Z-axis camera dive plunge
 */
export const TransitionRig: React.FC<{
  children: React.ReactNode;
  absFrame: number;
  dur: number;
  enterMode?: TransitionMode;
  exitMode?: TransitionMode;
  idSeed: string;
}> = ({
  children,
  absFrame,
  dur,
  enterMode = "none",
  exitMode = "none",
  idSeed,
}) => {
  const f = useCurrentFrame();
  const { beat } = getTypecraftPulse(absFrame);
  const ov = TRANS_OVERLAP;

  const isEntering = enterMode !== "none" && f < ov;
  const isExiting = exitMode !== "none" && f > dur - ov;

  let transform = `scale(${1 + beat * 0.008})`;
  let opacity = 1;
  let clipPath: string | undefined;
  let liquidScale = 0;
  let irisRadius: number | null = null;
  let curtainP: number | null = null;

  if (isEntering) {
    const t = Math.max(0, Math.min(1, f / ov));
    const easeOut = 1 - Math.pow(1 - t, 3.6);
    opacity = interpolate(t, [0, 0.25], [0, 1], { extrapolateRight: "clamp" });

    if (enterMode === "whip") {
      const tx = interpolate(easeOut, [0, 1], [1180, 0]);
      const skew = interpolate(1 - easeOut, [0, 1], [0, -24]);
      const sx = 1 + (1 - easeOut) * 0.26;
      transform = `translate3d(${tx}px, 0, 0) skewX(${skew}deg) scaleX(${sx})`;
    } else if (enterMode === "liquid") {
      liquidScale = Math.round((1 - easeOut) * 115);
      const sc = interpolate(easeOut, [0, 1], [1.14, 1]);
      transform = `scale(${sc})`;
    } else if (enterMode === "curtain") {
      curtainP = easeOut;
      const sc = interpolate(easeOut, [0, 1], [1.08, 1]);
      transform = `scale(${sc})`;
      opacity = 1;
    } else if (enterMode === "iris") {
      irisRadius = interpolate(easeOut, [0, 1], [0, 130]);
      clipPath = `circle(${irisRadius}% at 50% 50%)`;
      const sc = interpolate(easeOut, [0, 1], [1.16, 1]);
      transform = `scale(${sc})`;
      opacity = 1;
    } else if (enterMode === "barrel") {
      const ry = interpolate(easeOut, [0, 1], [-88, 0]);
      const sc = interpolate(easeOut, [0, 1], [0.78, 1]);
      transform = `perspective(1400px) rotateY(${ry}deg) scale(${sc})`;
    } else if (enterMode === "zdive") {
      const sc = interpolate(easeOut, [0, 1], [0.22, 1]);
      transform = `scale(${sc})`;
    }
  } else if (isExiting) {
    const t = Math.max(0, Math.min(1, (f - (dur - ov)) / ov));
    const easeIn = Math.pow(t, 2.8);
    opacity = interpolate(t, [0.55, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    if (exitMode === "whip") {
      const tx = interpolate(easeIn, [0, 1], [0, -1180]);
      const skew = interpolate(easeIn, [0, 1], [0, 26]);
      const sx = 1 + easeIn * 0.28;
      transform = `translate3d(${tx}px, 0, 0) skewX(${skew}deg) scaleX(${sx})`;
    } else if (exitMode === "liquid") {
      liquidScale = Math.round(easeIn * 120);
      const sc = interpolate(easeIn, [0, 1], [1, 0.9]);
      transform = `scale(${sc})`;
    } else if (exitMode === "curtain") {
      const sc = interpolate(easeIn, [0, 1], [1, 0.94]);
      transform = `scale(${sc})`;
    } else if (exitMode === "iris") {
      const sc = interpolate(easeIn, [0, 1], [1, 0.88]);
      transform = `scale(${sc})`;
    } else if (exitMode === "barrel") {
      const ry = interpolate(easeIn, [0, 1], [0, 88]);
      const sc = interpolate(easeIn, [0, 1], [1, 0.78]);
      transform = `perspective(1400px) rotateY(${ry}deg) scale(${sc})`;
    } else if (exitMode === "zdive") {
      const sc = 1 + easeIn * 6.2;
      transform = `scale(${sc})`;
    }
  }

  const filterId = `tc-liq-${idSeed}`;

  return (
    <AbsoluteFill style={{ opacity, clipPath, overflow: "hidden" }}>
      {liquidScale > 1 && (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <defs>
            <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency={`${0.012 + (liquidScale / 120) * 0.018} ${0.024}`}
                numOctaves={2}
                seed={7}
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={liquidScale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform,
          transformOrigin: "50% 50%",
          filter: liquidScale > 1 ? `url(#${filterId})` : undefined,
        }}
      >
        {children}
      </div>

      {/* Kinetic 6-slat Split-Curtain Reveal Overlay */}
      {curtainP !== null && curtainP < 0.99 && (
        <AbsoluteFill style={{ pointerEvents: "none", display: "flex", flexDirection: "row" }}>
          {Array.from({ length: 6 }).map((_, idx) => {
            const localP = Math.max(0, Math.min(1, curtainP * 1.45 - idx * 0.08));
            const hPct = (1 - localP) * 100;
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: `${hPct}%`,
                  alignSelf: idx % 2 === 0 ? "flex-start" : "flex-end",
                  background: C.bg,
                  borderRight: `1px solid ${C.acc}`,
                }}
              />
            );
          })}
        </AbsoluteFill>
      )}

      {/* Optical Iris Aperture Chrome Ring */}
      {irisRadius !== null && irisRadius > 2 && irisRadius < 120 && (
        <AbsoluteFill style={{ pointerEvents: "none", display: "grid", placeItems: "center" }}>
          <div
            style={{
              width: `${irisRadius * 1.8}%`,
              aspectRatio: "1 / 1",
              borderRadius: "50%",
              border: `4px solid ${C.acc}`,
              boxShadow: "0 0 40px rgba(169, 198, 255, 0.35)",
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Authentic Typecraft Real-Time 3D Extruded Typography
 * Renders multi-layer 3D depth extrusion with studio material skins:
 * Chrome · Glass · Liquid · Rubber · Ice
 */
export const Extruded3DText: React.FC<{
  text: string;
  fontSize?: number;
  fontFamily?: string;
  material?: MaterialSkin;
  depth?: number;
  rotX?: number;
  rotY?: number;
  rotZ?: number;
  skewX?: number;
  scaleX?: number;
  scaleY?: number;
  absFrame: number;
  style?: React.CSSProperties;
}> = ({
  text,
  fontSize = 132,
  fontFamily = fDisp,
  material = "chrome",
  depth = 10,
  rotX = 0,
  rotY = 0,
  rotZ = 0,
  skewX = 0,
  scaleX = 1,
  scaleY = 1,
  absFrame,
  style,
}) => {
  const sheen = ((absFrame * 2.4) % 240) - 60;

  // Authentic material gradients matching Typecraft's 30_shaders.js
  const faceStyles: Record<MaterialSkin, React.CSSProperties> = {
    chrome: {
      backgroundImage: `linear-gradient(${115 + rotY * 0.8}deg, #FFFFFF 0%, #D9E6FF ${Math.max(12, sheen - 20)}%, #667DA8 ${Math.max(24, sheen)}%, #FFFFFF ${Math.max(36, sheen + 18)}%, #8CA6D9 100%)`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      filter: "drop-shadow(0 18px 34px rgba(0,0,0,0.65))",
    },
    glass: {
      color: "rgba(218, 234, 255, 0.22)",
      WebkitTextStroke: "3px rgba(238, 240, 245, 0.88)",
      filter: "drop-shadow(0 0 18px rgba(169, 198, 255, 0.35))",
    },
    liquid: {
      backgroundImage: `linear-gradient(180deg, #FFFFFF 0%, #A9C6FF 42%, #47649B 72%, #EEF0F5 100%)`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      filter: "drop-shadow(0 16px 28px rgba(169, 198, 255, 0.28))",
    },
    rubber: {
      backgroundImage: "linear-gradient(150deg, #F5A38C 0%, #E8846B 52%, #A64B38 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      filter: "drop-shadow(0 16px 26px rgba(0,0,0,0.6))",
    },
    ice: {
      backgroundImage: "linear-gradient(135deg, #FFFFFF 0%, #D9ECFF 38%, #8EB8EB 70%, #F2F8FF 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      WebkitTextStroke: "1.5px rgba(255,255,255,0.65)",
      filter: "drop-shadow(0 14px 28px rgba(169, 198, 255, 0.32))",
    },
  };

  const sideColor: Record<MaterialSkin, string> = {
    chrome: "#2A3447",
    glass: "rgba(169, 198, 255, 0.22)",
    liquid: "#273A5C",
    rubber: "#6E2E20",
    ice: "#4D6D91",
  };

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        fontFamily,
        fontSize,
        fontWeight: 800,
        lineHeight: 0.96,
        letterSpacing: "-0.03em",
        transform: `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) skewX(${skewX}deg) scale(${scaleX}, ${scaleY})`,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {/* Extruded 3D thickness layers */}
      {Array.from({ length: depth }).map((_, i) => {
        const d = depth - i;
        return (
          <span
            key={i}
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              color: sideColor[material],
              transform: `translate3d(${d * 1.15}px, ${d * 1.45}px, 0)`,
              opacity: material === "glass" ? 0.32 : 0.95 - (d / (depth + 4)) * 0.45,
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            {text}
          </span>
        );
      })}

      {/* Lit front surface */}
      <span style={{ position: "relative", zIndex: 2, ...faceStyles[material] }}>{text}</span>
    </div>
  );
};

/**
 * Authentic Typecraft Obsidian Studio Backdrop (#07080B)
 * Subtle overhead sculptural studio softbox light + crisp top foundry header.
 * ZERO voice bars · ZERO neon glow · ZERO recycled HUD strips.
 */
export const StudioBackdrop: React.FC<{
  toolLabel: string;
  rightBadge?: string;
  recActive?: boolean;
}> = ({ toolLabel, rightBadge = "3D WEBGL · 60 FPS", recActive = false }) => (
  <>
    {/* Sculptural studio lighting backdrop */}
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 85% 48% at 50% 18%, rgba(169, 198, 255, 0.10) 0%, rgba(14, 16, 22, 0.45) 45%, ${C.bg} 100%)`,
        pointerEvents: "none",
      }}
    />
    {/* Subtle technical drafting grid */}
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
        backgroundSize: "72px 72px",
        opacity: 0.28,
        pointerEvents: "none",
      }}
    />

    {/* Top Authentic Typecraft #landTop / #top minimal header */}
    <div
      style={{
        position: "absolute",
        top: 58,
        left: 54,
        right: 54,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span
          style={{
            fontFamily: fDisp,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.20em",
            color: C.ink,
          }}
        >
          TYPECRAFT
        </span>
        <span
          style={{
            padding: "6px 14px",
            borderRadius: 999,
            border: `1px solid ${C.lineStrong}`,
            background: C.panel,
            fontFamily: fMono,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: C.acc,
          }}
        >
          {toolLabel}
        </span>
      </div>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "7px 16px",
          borderRadius: 999,
          border: `1px solid ${recActive ? "rgba(255,77,77,0.55)" : C.line}`,
          background: C.panel,
          fontFamily: fMono,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.14em",
          color: recActive ? C.rec : C.dim,
        }}
      >
        {recActive && (
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: C.rec,
            }}
          />
        )}
        <span>{rightBadge}</span>
      </div>
    </div>
  </>
);

/**
 * Authentic Typecraft Floating Tool Chip (matches #dock / #tools glass pills in head.html)
 */
export const StudioPill: React.FC<{
  label: string;
  active?: boolean;
  style?: React.CSSProperties;
}> = ({ label, active = false, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "13px 24px",
      borderRadius: 999,
      border: `1px solid ${active ? C.acc : C.lineStrong}`,
      background: active ? C.acc : C.panel,
      color: active ? C.accInk : C.ink,
      fontFamily: fUI,
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: "0.10em",
      textTransform: "uppercase",
      ...style,
    }}
  >
    {label}
  </div>
);
