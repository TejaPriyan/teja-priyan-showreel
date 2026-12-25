import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getGlitchPulse } from "./audioData";
import { DIVE_OVERLAP, G, grnd, monoG, sansG } from "./theme";

/**
 * High-Speed Z-Axis Zoom Dive Container (60 FPS)
 * Connects every sequence with an exponential 3D camera zoom dive:
 *  - Incoming (0..inDur): rushes forward from deep Z-depth (scale 0.16 -> 1.0)
 *  - Body: alive subtle breath + beat micro-punch
 *  - Outgoing (dur-outDur..dur): accelerates exponentially (scale 1.0 -> 6.8)
 *    straight THROUGH `exitOrigin` (e.g., [ ENTER ], #door, Observer eye, pad)
 */
export const ZDive: React.FC<{
  children: React.ReactNode;
  absFrame: number;
  dur: number;
  enter?: boolean;
  exit?: boolean;
  inDur?: number;
  outDur?: number;
  exitOrigin?: string;
  enterOrigin?: string;
  bg?: string;
  shake?: number;
}> = ({
  children,
  absFrame,
  dur,
  enter = true,
  exit = true,
  inDur = DIVE_OVERLAP,
  outDur = DIVE_OVERLAP,
  exitOrigin = "50% 50%",
  enterOrigin = "50% 50%",
  bg = G.void,
  shake = 0,
}) => {
  const f = useCurrentFrame();
  const { beat } = getGlitchPulse(absFrame);

  // Incoming exponential zoom-in settle
  let scale = 1;
  let opacity = 1;
  let origin = "50% 50%";
  let rotateZ = 0;

  if (enter && f < inDur) {
    const t = Math.max(0, Math.min(1, f / inDur));
    // Fast expo ease-out with razor-sharp settle
    const eased = 1 - Math.pow(1 - t, 3.8);
    scale = interpolate(eased, [0, 1], [0.2, 1]);
    opacity = interpolate(t, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
    rotateZ = interpolate(eased, [0, 1], [-1.4, 0]);
    origin = enterOrigin;
  } else if (exit && f > dur - outDur) {
    const t = Math.max(0, Math.min(1, (f - (dur - outDur)) / outDur));
    // High-speed exponential Z-axis dive straight through focal target
    const accel = Math.pow(t, 2.8);
    scale = 1 + accel * 6.4;
    opacity = interpolate(t, [0.58, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    rotateZ = accel * 2.2;
    origin = exitOrigin;
  } else {
    // Subtle continuous forward drift + beat punch so no frame ever feels frozen
    const bodyP = interpolate(f, [inDur, Math.max(inDur + 1, dur - outDur)], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    scale = 1 + bodyP * 0.032 + beat * 0.012;
  }

  // Deterministic micro-shake when corruption is active
  const sx = shake > 0 ? (grnd(absFrame * 3.1) - 0.5) * 2 * shake : 0;
  const sy = shake > 0 ? (grnd(absFrame * 7.3 + 9) - 0.5) * 2 * shake : 0;

  return (
    <AbsoluteFill style={{ background: bg, opacity, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: origin,
          transform: `translate3d(${sx}px, ${sy}px, 0) scale(${scale}) rotate(${rotateZ}deg)`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Inner Sub-Room Z-Dive Tunnel Stage (for rapid multi-room chains inside RoomsA & RoomsB)
 */
export const SubRoomStage: React.FC<{
  children: React.ReactNode;
  localFrame: number;
  start: number;
  end: number;
  diveFrames?: number;
  exitOrigin?: string;
  bg?: string;
}> = ({
  children,
  localFrame,
  start,
  end,
  diveFrames = 14,
  exitOrigin = "50% 50%",
  bg = G.void,
}) => {
  if (localFrame < start - 2 || localFrame > end + diveFrames) {
    return null;
  }
  const f = localFrame - start;
  const dur = end - start;

  let scale = 1;
  let opacity = 1;
  let origin = "50% 50%";

  if (f < diveFrames && start > 0) {
    const t = Math.max(0, Math.min(1, f / diveFrames));
    const eased = 1 - Math.pow(1 - t, 3.6);
    scale = interpolate(eased, [0, 1], [0.22, 1]);
    opacity = interpolate(t, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });
  } else if (f > dur - diveFrames && f <= dur + 2) {
    const t = Math.max(0, Math.min(1, (f - (dur - diveFrames)) / diveFrames));
    const accel = Math.pow(t, 2.7);
    scale = 1 + accel * 5.8;
    opacity = interpolate(t, [0.55, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    origin = exitOrigin;
  } else if (f > dur + 2) {
    return null;
  } else {
    const drift = interpolate(f, [0, Math.max(1, dur)], [0, 0.035], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    scale = 1 + drift;
  }

  return (
    <AbsoluteFill style={{ background: bg, opacity, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: origin,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Authentic GLITCHROOM Glitch-Shutter Transition Overlay
 * Pure website CSS aesthetics: horizontal `backdrop-filter: invert(1)` .tear bands,
 * mechanical 1-2 frame shutter bars, and surgical #E0143C .dupe strips — ZERO neon.
 */
export const GlitchShutter: React.FC<{
  absFrame: number;
  at: number;
  dur?: number;
  heavy?: boolean;
}> = ({ absFrame, at, dur = 12, heavy = false }) => {
  const local = absFrame - at;
  if (local < 0 || local >= dur) return null;

  const progress = local / dur;
  const bandCount = heavy ? 7 : 5;
  const shutterBlack = local === 1 || (heavy && local === 4);
  const fullInvert = local === 0 || (heavy && local === 3);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
      {/* Brief 1-frame stark monochrome inversion flash (authentic .inv class, zero neon shift) */}
      {fullInvert && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backdropFilter: "grayscale(1) invert(1) contrast(1.2)",
            WebkitBackdropFilter: "grayscale(1) invert(1) contrast(1.2)",
          }}
        />
      )}

      {/* Mechanical shutter snap blackout bar */}
      {shutterBlack && (
        <>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: heavy ? "32%" : "22%",
              background: G.black,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: heavy ? "32%" : "22%",
              background: G.black,
            }}
          />
        </>
      )}

      {/* Horizontal inverted glitch-tear slices (.tear from style.css) */}
      {Array.from({ length: bandCount }).map((_, idx) => {
        const s = absFrame * 19 + idx * 37;
        const topPct = grnd(s) * 86;
        const heightPx = 38 + grnd(s + 3) * (heavy ? 185 : 120);
        const shiftX = (grnd(s + 7) - 0.5) * 160;
        const isCrimson = idx === 1 || (heavy && idx === 4);
        const fade = 1 - progress;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: -80,
              right: -80,
              top: `${topPct}%`,
              height: heightPx,
              transform: `translateX(${shiftX}px)`,
              backdropFilter: isCrimson ? undefined : "grayscale(1) invert(1) contrast(1.45)",
              WebkitBackdropFilter: isCrimson ? undefined : "grayscale(1) invert(1) contrast(1.45)",
              background: isCrimson
                ? `rgba(224, 20, 60, ${0.42 * fade})`
                : `rgba(255, 255, 255, ${0.06 * fade})`,
              borderTop: `2px solid ${isCrimson ? G.crimson : G.bone}`,
              borderBottom: `1px solid ${G.black}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Authentic .dupe + .melt Glitchroom Typography Component
 */
export const DupeText: React.FC<{
  text: string;
  fontSize?: number;
  color?: string;
  glitch?: number; // 0..1 intensity
  melt?: number;   // 0..1 vertical stretch (.melt -> scaleY 1.8)
  absFrame: number;
  mono?: boolean;
  style?: React.CSSProperties;
}> = ({
  text,
  fontSize = 112,
  color = G.bone,
  glitch = 0,
  melt = 0,
  absFrame,
  mono = false,
  style,
}) => {
  const jx = glitch > 0.05 ? (grnd(absFrame * 5.3) - 0.5) * 26 * glitch : 0;
  const jy = glitch > 0.05 ? (grnd(absFrame * 9.1) - 0.5) * 10 * glitch : 0;
  const scaleY = 1 + melt * 0.68;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        fontFamily: mono ? monoG : sansG,
        fontSize,
        fontWeight: mono ? 700 : 800,
        lineHeight: 0.94,
        letterSpacing: mono ? "0.08em" : "-0.04em",
        color,
        transform: `scaleY(${scaleY})`,
        transformOrigin: "center top",
        ...style,
      }}
    >
      {/* Crimson .dupe ghost offset layer */}
      {glitch > 0.04 && (
        <span
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            color: G.crimson,
            opacity: Math.min(0.82, 0.35 + glitch * 0.55),
            transform: `translate(${6 + jx}px, ${3 + jy}px)`,
            pointerEvents: "none",
          }}
        >
          {text}
        </span>
      )}
      <span style={{ position: "relative", zIndex: 1 }}>{text}</span>
    </div>
  );
};

/**
 * Mechanical 60 FPS Shutter Clip Entrance (replaces generic slide-in)
 */
export const ShutterReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 24, stiffness: 360, mass: 0.55 },
  });
  const clipBottom = interpolate(p, [0, 1], [100, 0]);
  const ty = interpolate(p, [0, 1], [36, 0]);
  return (
    <div
      style={{
        clipPath: `inset(0% 0% ${clipBottom}% 0%)`,
        transform: `translateY(${ty}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Authentic Minimal Room Index Corners (edge-to-edge Swiss typography, NO bottom HUD pills!)
 */
export const RoomHeader: React.FC<{
  code: string;
  title: string;
  dark?: boolean;
  accent?: boolean;
}> = ({ code, title, dark = true, accent = false }) => {
  const fg = dark ? G.bone : G.ink;
  const border = dark ? G.lineDark : G.lineLight;

  return (
    <div
      style={{
        position: "absolute",
        top: 64,
        left: 56,
        right: 56,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 18,
        borderBottom: `1px solid ${border}`,
        fontFamily: monoG,
        fontSize: 18,
        fontWeight: 600,
        letterSpacing: "0.20em",
        textTransform: "uppercase",
        color: fg,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <span style={{ color: accent ? G.crimson : fg }}>{code}</span>
      <span style={{ opacity: 0.72 }}>{title}</span>
    </div>
  );
};

/**
 * Authentic Minimal Pointer Cursor + Expanding Click Ring (.ring from style.css)
 */
export const WebCursor: React.FC<{
  x: number;
  y: number;
  dark?: boolean;
  clickFrame?: number;
  currentFrame: number;
}> = ({ x, y, dark = false, clickFrame = -999, currentFrame }) => {
  const sinceClick = currentFrame - clickFrame;
  const ringOn = sinceClick >= 0 && sinceClick <= 30;
  const ringP = ringOn ? sinceClick / 30 : 0;
  const pressScale = sinceClick >= 0 && sinceClick < 8 ? 0.82 : 1;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 55 }}>
      {ringOn && (
        <div
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: 34,
            height: 34,
            marginLeft: -17,
            marginTop: -17,
            borderRadius: "50%",
            border: `2px solid ${dark ? G.bone : G.ink}`,
            transform: `scale(${1 + ringP * 8.5})`,
            opacity: 1 - ringP,
          }}
        />
      )}
      <svg
        width={42}
        height={48}
        viewBox="0 0 28 32"
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `scale(${pressScale})`,
          transformOrigin: "0 0",
          filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.35))",
        }}
      >
        <path
          d="M2 2 L2 25 L8.5 19 L14 29 L18 27 L12.5 17 L21 17 Z"
          fill={dark ? G.bone : G.ink}
          stroke={dark ? G.black : G.paper}
          strokeWidth={1.6}
        />
      </svg>
    </div>
  );
};

/**
 * Authentic Subtle Scanlines & Subtle Vignette (#sc from style.css)
 */
export const ScanlineVeil: React.FC<{ opacity?: number }> = ({ opacity = 0.24 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      opacity,
      background:
        "repeating-linear-gradient(transparent 0px, transparent 3px, rgba(0, 0, 0, 0.32) 3px, rgba(0, 0, 0, 0.32) 4px)",
      zIndex: 45,
    }}
  />
);
