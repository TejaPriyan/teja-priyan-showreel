import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { TTOTAL, X, displayT, monoT } from "./theme";

export const tExpoOut = Easing.bezier(0.16, 1, 0.3, 1);
export const tExpoIn = Easing.bezier(0.7, 0, 0.84, 0);
export const tBackOut = Easing.bezier(0.34, 1.56, 0.64, 1);
export const tClamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const tLerp = (f: number, a: number, b: number, from: number, to: number, easing = tExpoOut) =>
  interpolate(f, [a, b], [from, to], { ...tClamp, easing });

// ─────────────────────────────────────────────────────────────
// CamT: Seamless 3D motion-blur camera transitions for 9:16 Reel
// ─────────────────────────────────────────────────────────────
export type TIn = "zoomIn" | "whipUp" | "whipL" | "laserWipe" | "none";
export type TOut = "zoomOut" | "whipUp" | "whipL" | "fade" | "none";

export const CamT: React.FC<{
  dur: number;
  enter?: TIn;
  exit?: TOut;
  len?: number;
  push?: [number, number];
  tiltY?: [number, number];
  children: React.ReactNode;
}> = ({ dur, enter = "zoomIn", exit = "none", len = 11, push = [1, 1.04], tiltY = [0, 0], children }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const tIn = interpolate(f, [0, len], [1, 0], { ...tClamp, easing: tExpoOut });
  const tOut = interpolate(f, [dur - len, dur], [0, 1], { ...tClamp, easing: tExpoIn });

  let x = 0, y = 0, s = 1, op = 1, bx = 0, by = 0;
  let clip: string | undefined;
  let wipeY: number | null = null;

  if (enter === "zoomIn") {
    s *= 1 - tIn * 0.38;
    op *= 1 - tIn * 0.92;
    bx += tIn * 14; by += tIn * 14;
  } else if (enter === "whipUp") {
    y += tIn * 1920;
    by += tIn * 65;
  } else if (enter === "whipL") {
    x += tIn * 1080;
    bx += tIn * 65;
  } else if (enter === "laserWipe") {
    const pct = interpolate(f, [0, len + 2], [0, 100], { ...tClamp, easing: tExpoOut });
    clip = `inset(0 0 ${100 - pct}% 0)`;
    if (pct > 0 && pct < 100) wipeY = pct;
  }

  if (exit === "zoomOut") {
    s *= 1 + tOut * 1.45;
    op *= 1 - tOut;
    bx += tOut * 18; by += tOut * 18;
  } else if (exit === "whipUp") {
    y -= tOut * 1920;
    by += tOut * 65;
  } else if (exit === "whipL") {
    x -= tOut * 1080;
    bx += tOut * 65;
  } else if (exit === "fade") {
    op *= 1 - tOut;
  }

  const drift = interpolate(f, [0, dur], push, tClamp);
  const ry = interpolate(f, [0, dur], tiltY, tClamp);
  const blurOn = bx > 0.35 || by > 0.35;

  return (
    <AbsoluteFill style={{ perspective: 1800, opacity: op, clipPath: clip }}>
      {blurOn && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`tmb${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={`${bx.toFixed(1)} ${by.toFixed(1)}`} />
          </filter>
        </svg>
      )}
      <AbsoluteFill
        style={{
          transform: `translate3d(${x}px, ${y}px, 0) scale(${s * drift}) rotateY(${ry}deg)`,
          filter: blurOn ? `url(#tmb${id})` : undefined,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </AbsoluteFill>
      {wipeY !== null && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${wipeY}%`,
            height: 6,
            background: `linear-gradient(90deg, transparent, ${X.laser}, #ffffff, ${X.laser}, transparent)`,
            boxShadow: `0 0 36px ${X.laser}, 0 0 80px ${X.cyan}`,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────
// XRayBg: Persistent obsidian 3D architectural grid + drifting telemetry
// ─────────────────────────────────────────────────────────────
export const XRayBg: React.FC<{ accent?: string }> = ({ accent = X.cyan }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <AbsoluteFill style={{ background: X.bg, overflow: "hidden" }}>
      {/* Soft surgical ambient glow */}
      <AbsoluteFill
        style={{
          background: `
          radial-gradient(760px 620px at ${32 + Math.sin(t * 0.45) * 14}% ${26 + Math.cos(t * 0.35) * 8}%, ${accent}22, transparent 70%),
          radial-gradient(780px 700px at ${70 + Math.cos(t * 0.4) * 12}% ${74 + Math.sin(t * 0.35) * 8}%, rgba(99,102,241,0.16), transparent 70%)`,
        }}
      />
      {/* Flat fine architectural grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(148,163,184,0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.065) 1px, transparent 1px)`,
          backgroundSize: "54px 54px",
          backgroundPosition: `0px ${(f * 1.1) % 54}px`,
        }}
      />
      {/* 3D perspective floor grid */}
      <AbsoluteFill style={{ perspective: 700, perspectiveOrigin: "50% 62%" }}>
        <div
          style={{
            position: "absolute",
            left: -900,
            right: -900,
            top: 1120,
            height: 1500,
            transform: "rotateX(76deg)",
            transformOrigin: "50% 0%",
            backgroundImage: `linear-gradient(${accent}33 1.5px, transparent 1.5px), linear-gradient(90deg, ${accent}33 1.5px, transparent 1.5px)`,
            backgroundSize: "76px 76px",
            backgroundPosition: `0px ${(f * 3.5) % 76}px`,
            maskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 75%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 75%, transparent 100%)",
            opacity: 0.55,
          }}
        />
      </AbsoluteFill>
      {/* Subtle floating scan particles */}
      {new Array(28).fill(0).map((_, i) => {
        const x = random(`tx${i}`) * 1020 + 30;
        const y = (random(`ty${i}`) * 2000 - f * (0.8 + random(`ts${i}`) * 1.5) + 4000) % 2000;
        const sz = 2 + (i % 3);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: sz,
              height: sz,
              borderRadius: sz,
              background: i % 3 === 0 ? X.indigo : X.laser,
              opacity: 0.45,
              boxShadow: `0 0 ${sz * 4}px ${X.laser}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────
// Odometer: True vertical wrapping/rolling digit slot reel!
// Each digit spins through 0–9 vertically and brakes onto the target value.
// ─────────────────────────────────────────────────────────────
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const Odometer: React.FC<{
  value: number;
  at: number;
  dur?: number;
  size: number;
  color?: string;
  suffix?: string;
  prefix?: string;
  pad?: number;
  spins?: number; // extra full 0-9 wraps before landing
}> = ({ value, at, dur = 32, size, color = X.white, suffix = "", prefix = "", pad = 0, spins = 1 }) => {
  const f = useCurrentFrame();
  const str = String(Math.round(value)).padStart(pad, "0");
  const cellH = Math.round(size * 1.12);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontFamily: monoT,
        fontWeight: 700,
        fontSize: size,
        lineHeight: `${cellH}px`,
        color,
        letterSpacing: "-0.03em",
      }}
    >
      {prefix && <span>{prefix}</span>}
      {str.split("").map((ch, idx) => {
        const targetDigit = Number(ch);
        const digitDelay = idx * 3;
        const totalSteps = spins * 10 + targetDigit;
        const pos = interpolate(f, [at + digitDelay, at + digitDelay + dur], [0, totalSteps], {
          ...tClamp,
          easing: tExpoOut,
        });
        const prevPos = interpolate(f - 1, [at + digitDelay, at + digitDelay + dur], [0, totalSteps], {
          ...tClamp,
          easing: tExpoOut,
        });
        const vel = Math.abs(pos - prevPos);
        const spinBlur = Math.min(5, vel * 2.2);
        return (
          <div
            key={idx}
            style={{
              height: cellH,
              width: Math.round(size * 0.64),
              overflow: "hidden",
              position: "relative",
              display: "inline-block",
              textAlign: "center",
            }}
          >
            <div
              style={{
                transform: `translateY(${-pos * cellH}px)`,
                filter: spinBlur > 0.35 ? `blur(${spinBlur.toFixed(1)}px)` : undefined,
              }}
            >
              {DIGITS.map((d, di) => (
                <div key={di} style={{ height: cellH, lineHeight: `${cellH}px` }}>
                  {d}
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {suffix && <span style={{ fontSize: Math.round(size * 0.72), marginLeft: 3 }}>{suffix}</span>}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// GlitchT: RGB cyan/red chromatic glitch text for punchy beats
// ─────────────────────────────────────────────────────────────
export const GlitchT: React.FC<{
  text: string;
  size: number;
  color?: string;
  bursts?: [number, number][];
  base?: number;
  style?: React.CSSProperties;
}> = ({ text, size, color = X.white, bursts = [], base = 0.08, style }) => {
  const f = useCurrentFrame();
  const active = bursts.some(([a, b]) => f >= a && f <= b);
  const amp = active ? 1 : base;
  const jx = (random(`tgx${f}${text}`) - 0.5) * 18 * amp;
  const jy = (random(`tgy${f}${text}`) - 0.5) * 5 * amp;
  const baseStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    fontFamily: displayT,
    fontWeight: 900,
    fontSize: size,
    lineHeight: 1,
    letterSpacing: "-0.02em",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
  };
  return (
    <div style={{ position: "relative", width: "100%", height: Math.round(size * 1.14), ...style }}>
      <div style={{ ...baseStyle, color: X.laser, transform: `translate(${-4 * amp - jx}px, ${jy}px)`, mixBlendMode: "screen", opacity: amp > 0 ? 0.85 : 0 }}>{text}</div>
      <div style={{ ...baseStyle, color: X.red, transform: `translate(${4 * amp + jx}px, ${-jy}px)`, mixBlendMode: "screen", opacity: amp > 0 ? 0.8 : 0 }}>{text}</div>
      <div style={{ ...baseStyle, color }}>{text}</div>
    </div>
  );
};

// Masked slide-up kinetic reveal
export const SlideReveal: React.FC<{ at: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, dur = 13, children, style }) => {
  const f = useCurrentFrame();
  const p = tLerp(f, at, at + dur, 0, 1);
  return (
    <div style={{ overflow: "hidden", display: "inline-block", ...style }}>
      <div style={{ transform: `translateY(${(1 - p) * 110}%)` }}>{children}</div>
    </div>
  );
};

// Brief additive laser flash on cuts
export const LaserFlash: React.FC<{ at: number; color?: string; max?: number }> = ({ at, color = X.laser, max = 0.4 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at - 1, at, at + 7], [0, max, 0], tClamp);
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: color, opacity: o, mixBlendMode: "screen", pointerEvents: "none" }} />;
};

// Top safe-zone HUD overlay
export const TraceHUD: React.FC = () => {
  const f = useCurrentFrame();
  const op = interpolate(f, [12, 26, TTOTAL - 24, TTOTAL - 8], [0, 1, 1, 0], tClamp);
  const blink = Math.floor(f / 14) % 2 === 0;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Scanlines */}
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 4px)", opacity: 0.35 }} />
      {/* Vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.68) 100%)" }} />
      {/* Minimal Top Safe-Zone Telemetry Bar */}
      <AbsoluteFill style={{ opacity: op }}>
        <div style={{ position: "absolute", left: 48, right: 48, top: 44, height: 4, background: "rgba(148,163,184,0.16)", borderRadius: 4 }}>
          <div style={{ width: `${(f / TTOTAL) * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${X.indigo}, ${X.laser})`, boxShadow: `0 0 14px ${X.laser}` }} />
        </div>
        <div style={{ position: "absolute", left: 48, top: 64, fontFamily: monoT, fontSize: 19, color: X.dim, letterSpacing: "0.18em" }}>
          TRACE <span style={{ color: X.laser }}>//</span> X-RAY
        </div>
        <div style={{ position: "absolute", right: 48, top: 64, fontFamily: monoT, fontSize: 19, color: X.dim, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 10, height: 10, borderRadius: 5, background: X.laser, opacity: blink ? 1 : 0.25, boxShadow: `0 0 10px ${X.laser}` }} />
          TRC-NG1958XA
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
