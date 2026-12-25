import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HK, HTOTAL, monoH, sansH } from "./theme";

export const hExpoOut = Easing.bezier(0.16, 1, 0.3, 1);
export const hExpoIn = Easing.bezier(0.7, 0, 0.84, 0);
export const hBackOut = Easing.bezier(0.34, 1.56, 0.64, 1);
export const hClamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const hLerp = (f: number, a: number, b: number, from: number, to: number, easing = hExpoOut) =>
  interpolate(f, [a, b], [from, to], { ...hClamp, easing });

// ─────────────────────────────────────────────────────────────
// HopCam: Seamless 3D motion-blur + boarding-pass tear transitions
// ─────────────────────────────────────────────────────────────
export type HIn = "zoomIn" | "whipUp" | "whipL" | "ticketTear" | "none";
export type HOut = "zoomOut" | "whipUp" | "whipL" | "fade" | "none";

export const HopCam: React.FC<{
  dur: number;
  enter?: HIn;
  exit?: HOut;
  len?: number;
  push?: [number, number];
  tiltY?: [number, number];
  children: React.ReactNode;
}> = ({ dur, enter = "zoomIn", exit = "none", len = 12, push = [1, 1.035], tiltY = [0, 0], children }) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, "");
  const tIn = interpolate(f, [0, len], [1, 0], { ...hClamp, easing: hExpoOut });
  const tOut = interpolate(f, [dur - len, dur], [0, 1], { ...hClamp, easing: hExpoIn });

  let x = 0;
  let y = 0;
  let s = 1;
  let op = 1;
  let bx = 0;
  let by = 0;
  let clip: string | undefined;
  let tearY: number | null = null;

  if (enter === "zoomIn") {
    s *= 1 - tIn * 0.34;
    op *= 1 - tIn * 0.94;
    bx += tIn * 12;
    by += tIn * 12;
  } else if (enter === "whipUp") {
    y += tIn * 1920;
    by += tIn * 62;
  } else if (enter === "whipL") {
    x += tIn * 1080;
    bx += tIn * 62;
  } else if (enter === "ticketTear") {
    const pct = interpolate(f, [0, len + 2], [0, 100], { ...hClamp, easing: hExpoOut });
    clip = `inset(0 0 ${100 - pct}% 0)`;
    if (pct > 1 && pct < 99) tearY = pct;
  }

  if (exit === "zoomOut") {
    s *= 1 + tOut * 1.35;
    op *= 1 - tOut;
    bx += tOut * 16;
    by += tOut * 16;
  } else if (exit === "whipUp") {
    y -= tOut * 1920;
    by += tOut * 62;
  } else if (exit === "whipL") {
    x -= tOut * 1080;
    bx += tOut * 62;
  } else if (exit === "fade") {
    op *= 1 - tOut;
  }

  const drift = interpolate(f, [0, dur], push, hClamp);
  const ry = interpolate(f, [0, dur], tiltY, hClamp);
  const blurOn = bx > 0.35 || by > 0.35;

  return (
    <AbsoluteFill style={{ perspective: 1800, opacity: op, clipPath: clip }}>
      {blurOn && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`hmb${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={`${bx.toFixed(1)} ${by.toFixed(1)}`} />
          </filter>
        </svg>
      )}
      <AbsoluteFill
        style={{
          transform: `translate3d(${x}px, ${y}px, 0) scale(${s * drift}) rotateY(${ry}deg)`,
          filter: blurOn ? `url(#hmb${id})` : undefined,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </AbsoluteFill>
      {/* Signature perforated marigold ticket tear line during ticketTear transition */}
      {tearY !== null && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${tearY}%`,
            height: 8,
            transform: "translateY(-50%)",
            backgroundImage: `repeating-linear-gradient(90deg, ${HK.gold} 0 26px, transparent 26px 40px)`,
            boxShadow: `0 0 34px ${HK.gold}, 0 0 70px ${HK.cobalt}`,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────
// HopkeyBg: Authentic deep-navy Hopkey canvas with cobalt/marigold ambient depth
// ─────────────────────────────────────────────────────────────
export const HopkeyBg: React.FC<{ accent?: string }> = ({ accent = HK.cobalt }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <AbsoluteFill style={{ background: HK.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(840px 680px at ${30 + Math.sin(t * 0.45) * 14}% ${22 + Math.cos(t * 0.35) * 8}%, ${accent}38, transparent 68%),
            radial-gradient(760px 660px at ${74 + Math.cos(t * 0.4) * 12}% ${78 + Math.sin(t * 0.38) * 8}%, rgba(255,205,74,0.14), transparent 70%)
          `,
        }}
      />
      {/* Subtle blueprint dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(rgba(143,161,255,0.22) 1.5px, transparent 1.5px)`,
          backgroundSize: "48px 48px",
          backgroundPosition: `0px ${(f * 0.9) % 48}px`,
          opacity: 0.65,
        }}
      />
      {/* 3D perspective architectural floor grid */}
      <AbsoluteFill style={{ perspective: 720, perspectiveOrigin: "50% 66%" }}>
        <div
          style={{
            position: "absolute",
            left: -900,
            right: -900,
            top: 1180,
            height: 1500,
            transform: "rotateX(76deg)",
            transformOrigin: "50% 0%",
            backgroundImage: `linear-gradient(${HK.brand}26 1.5px, transparent 1.5px), linear-gradient(90deg, ${HK.brand}26 1.5px, transparent 1.5px)`,
            backgroundSize: "74px 74px",
            backgroundPosition: `0px ${(f * 3.1) % 74}px`,
            maskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 75%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 75%, transparent 100%)",
            opacity: 0.55,
          }}
        />
      </AbsoluteFill>
      {/* Floating cobalt & marigold sparks */}
      {new Array(24).fill(0).map((_, i) => {
        const x = random(`hkx${i}`) * 1020 + 30;
        const y = (random(`hky${i}`) * 2000 - f * (0.7 + random(`hks${i}`) * 1.4) + 4000) % 2000;
        const sz = 3 + (i % 4);
        const col = i % 3 === 0 ? HK.gold : i % 3 === 1 ? HK.brand : HK.ok;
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
              background: col,
              opacity: 0.36,
              boxShadow: `0 0 ${sz * 4}px ${col}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────
// HopkeyIcon: Exact Hopkey SVG squircle + marigold key (from public/icons/icon.svg)
// ─────────────────────────────────────────────────────────────
export const HopkeyIcon: React.FC<{
  size: number;
  keyRotate?: number;
  glow?: boolean;
  style?: React.CSSProperties;
}> = ({ size, keyRotate = 0, glow = true, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 512 512"
    style={{
      filter: glow ? `drop-shadow(0 18px 44px rgba(47,77,245,0.55)) drop-shadow(0 0 24px rgba(255,200,58,0.28))` : undefined,
      ...style,
    }}
  >
    <rect width="512" height="512" rx="112" fill={HK.cobalt} stroke={HK.ink} strokeWidth="14" />
    <g transform={`rotate(${keyRotate} 256 256)`}>
      <circle cx="188" cy="256" r="74" fill="none" stroke={HK.goldIcon} strokeWidth="30" />
      <rect x="258" y="241" width="170" height="30" rx="15" fill={HK.goldIcon} />
      <rect x="352" y="266" width="30" height="52" rx="10" fill={HK.goldIcon} />
      <rect x="398" y="266" width="30" height="40" rx="10" fill={HK.goldIcon} />
    </g>
  </svg>
);

// ─────────────────────────────────────────────────────────────
// TicketCard: Exact Hopkey boarding-pass ticket with circular side notches & offset shadow
// ─────────────────────────────────────────────────────────────
export const TicketCard: React.FC<{
  variant?: "gold" | "dark";
  notchPct?: number;
  width?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ variant = "dark", notchPct = 66, width = 940, style, children }) => {
  const isGold = variant === "gold";
  const notchBg = HK.bg;
  return (
    <div
      style={{
        position: "relative",
        width,
        borderRadius: 34,
        border: `3.5px solid ${HK.ink}`,
        background: isGold
          ? `linear-gradient(145deg, ${HK.goldBright} 0%, ${HK.gold} 58%, #F7B924 100%)`
          : HK.surface,
        color: isGold ? HK.goldInk : HK.ink,
        boxShadow: isGold
          ? `0 12px 0 ${HK.ink}, 0 28px 70px rgba(0,0,0,0.55), 0 0 60px rgba(255,205,74,0.22)`
          : `0 12px 0 ${HK.ink}, 0 28px 70px rgba(0,0,0,0.55)`,
        padding: "36px 40px",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {/* Left semicircular ticket notch */}
      <div
        style={{
          position: "absolute",
          left: -20,
          top: `${notchPct}%`,
          width: 38,
          height: 38,
          marginTop: -19,
          borderRadius: 999,
          background: notchBg,
          border: `3.5px solid ${HK.ink}`,
          clipPath: "inset(0 0 0 50%)",
        }}
      />
      {/* Right semicircular ticket notch */}
      <div
        style={{
          position: "absolute",
          right: -20,
          top: `${notchPct}%`,
          width: 38,
          height: 38,
          marginTop: -19,
          borderRadius: 999,
          background: notchBg,
          border: `3.5px solid ${HK.ink}`,
          clipPath: "inset(0 50% 0 0)",
        }}
      />
      {children}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// SegmentedPill: Exact Hopkey 3-mode radio pill with smooth sliding active indicator
// ─────────────────────────────────────────────────────────────
const MODES = ["Online code", "Encrypted link", "Offline QR"] as const;

export const SegmentedPill: React.FC<{
  activeIndex: number; // can be fractional (0..2) for smooth slide!
  width?: number;
}> = ({ activeIndex, width = 968 }) => {
  const pad = 9;
  const innerW = width - pad * 2;
  const tabW = innerW / 3;
  const clamped = Math.max(0, Math.min(2, activeIndex));
  const rounded = Math.round(clamped);

  return (
    <div
      style={{
        position: "relative",
        width,
        height: 94,
        borderRadius: 999,
        border: `3.5px solid ${HK.ink}`,
        background: HK.surface2,
        padding: pad,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        boxShadow: `0 7px 0 ${HK.ink}`,
      }}
    >
      {/* Sliding active pill */}
      <div
        style={{
          position: "absolute",
          left: pad + clamped * tabW,
          top: pad,
          width: tabW,
          height: 94 - pad * 2 - 7,
          borderRadius: 999,
          background: HK.ink,
          boxShadow: `0 4px 18px rgba(232,237,255,0.28)`,
        }}
      />
      {MODES.map((label, i) => {
        const isActive = rounded === i;
        return (
          <div
            key={label}
            style={{
              position: "relative",
              zIndex: 2,
              flex: 1,
              textAlign: "center",
              fontFamily: sansH,
              fontWeight: 800,
              fontSize: 30,
              color: isActive ? HK.bg : HK.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            {isActive && <span style={{ fontSize: 18 }}>●</span>}
            {label}
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// HopProgress: Exact Hopkey diagonal-striped shimmering progress bar
// ─────────────────────────────────────────────────────────────
export const HopProgress: React.FC<{
  pct: number; // 0..100
  color?: string;
  height?: number;
}> = ({ pct, color = HK.brand, height = 28 }) => {
  const f = useCurrentFrame();
  const w = Math.max(0, Math.min(100, pct));
  const shimmerX = ((f * 4) % 240) - 60;
  return (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: 999,
        border: `3px solid ${HK.ink}`,
        background: HK.surface2,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          width: `${w}%`,
          height: "100%",
          backgroundImage: `repeating-linear-gradient(135deg, ${color} 0 16px, ${HK.cobalt} 16px 32px)`,
          backgroundPosition: `${(f * 2.5) % 45}px 0`,
          position: "relative",
          overflow: "hidden",
          boxShadow: `0 0 24px ${color}88`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 50%, transparent 100%)",
            transform: `translateX(${shimmerX}%)`,
          }}
        />
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// OdometerH: Vertical wrapping digit-slot reel (supports integer & decimal strings!)
// ─────────────────────────────────────────────────────────────
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const OdometerH: React.FC<{
  value: string; // e.g. "48.6" or "64"
  at: number;
  dur?: number;
  size: number;
  color?: string;
  suffix?: string;
  spins?: number;
}> = ({ value, at, dur = 34, size, color = HK.ink, suffix = "", spins = 1 }) => {
  const f = useCurrentFrame();
  const cellH = Math.round(size * 1.12);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        fontFamily: monoH,
        fontWeight: 800,
        fontSize: size,
        lineHeight: `${cellH}px`,
        color,
        letterSpacing: "-0.03em",
      }}
    >
      {value.split("").map((ch, idx) => {
        if (ch < "0" || ch > "9") {
          return (
            <span key={idx} style={{ width: Math.round(size * 0.34), textAlign: "center" }}>
              {ch}
            </span>
          );
        }
        const targetDigit = Number(ch);
        const delay = idx * 3;
        const totalSteps = spins * 10 + targetDigit;
        const pos = interpolate(f, [at + delay, at + delay + dur], [0, totalSteps], { ...hClamp, easing: hExpoOut });
        const prev = interpolate(f - 1, [at + delay, at + delay + dur], [0, totalSteps], { ...hClamp, easing: hExpoOut });
        const blur = Math.min(4.5, Math.abs(pos - prev) * 2.2);
        return (
          <div
            key={idx}
            style={{
              height: cellH,
              width: Math.round(size * 0.64),
              overflow: "hidden",
              position: "relative",
              textAlign: "center",
            }}
          >
            <div
              style={{
                transform: `translateY(${-pos * cellH}px)`,
                filter: blur > 0.35 ? `blur(${blur.toFixed(1)}px)` : undefined,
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
      {suffix && (
        <span style={{ fontSize: Math.round(size * 0.48), fontWeight: 700, marginLeft: 10, color: HK.muted }}>
          {suffix}
        </span>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// SuccessMarkH: Exact Hopkey animated mint-green verification checkmark
// ─────────────────────────────────────────────────────────────
export const SuccessMarkH: React.FC<{ at: number; label: string; size?: number }> = ({ at, label, size = 66 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, f - at), fps, config: { damping: 12, stiffness: 210 } });
  const draw = interpolate(f, [at + 4, at + 18], [46, 0], { ...hClamp, easing: hExpoOut });
  if (f < at) return null;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 18, transform: `scale(${0.65 + 0.35 * pop})`, opacity: Math.min(1, pop * 1.4) }}>
      <svg width={size} height={size} viewBox="0 0 56 56">
        <circle cx="28" cy="28" r="25" fill={HK.ok} fillOpacity="0.18" stroke={HK.ok} strokeWidth="3.5" />
        <path
          d="M16 29l8 8 16-17"
          fill="none"
          stroke={HK.ok}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="46"
          strokeDashoffset={draw}
        />
      </svg>
      <span style={{ fontFamily: sansH, fontWeight: 800, fontSize: 34, color: HK.ok }}>{label}</span>
    </div>
  );
};

// Masked slide-up kinetic reveal
export const SlideUpH: React.FC<{ at: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  at,
  dur = 14,
  children,
  style,
}) => {
  const f = useCurrentFrame();
  const p = hLerp(f, at, at + dur, 0, 1);
  return (
    <div style={{ overflow: "hidden", display: "inline-block", ...style }}>
      <div style={{ transform: `translateY(${(1 - p) * 112}%)` }}>{children}</div>
    </div>
  );
};

// Additive transition flash
export const HopFlash: React.FC<{ at: number; color?: string; max?: number }> = ({ at, color = HK.gold, max = 0.32 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at - 1, at, at + 7], [0, max, 0], hClamp);
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: color, opacity: o, mixBlendMode: "screen", pointerEvents: "none" }} />;
};

// Top safe-zone Hopkey HUD bar
export const HopHUD: React.FC = () => {
  const f = useCurrentFrame();
  const op = interpolate(f, [120, 138, HTOTAL - 22, HTOTAL - 6], [0, 1, 1, 0], hClamp);
  const modeTag =
    f < 280 ? "HOPKEY 2.0"
      : f < 660 ? "MODE 01 // ONLINE CODE"
        : f < 1025 ? "MODE 02 // ENCRYPTED LINK"
          : f < 1308 ? "MODE 03 // OFFLINE QR"
            : "HOPKEY.VERCEL.APP";

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 58%, rgba(5,8,24,0.65) 100%)" }} />
      <AbsoluteFill style={{ opacity: op }}>
        <div style={{ position: "absolute", left: 52, right: 52, top: 44, height: 5, background: "rgba(143,161,255,0.18)", borderRadius: 6 }}>
          <div
            style={{
              width: `${(f / HTOTAL) * 100}%`,
              height: "100%",
              borderRadius: 6,
              background: `linear-gradient(90deg, ${HK.cobalt}, ${HK.brand}, ${HK.gold})`,
              boxShadow: `0 0 14px ${HK.gold}88`,
            }}
          />
        </div>
        <div style={{ position: "absolute", left: 52, top: 64, display: "flex", alignItems: "center", gap: 12 }}>
          <HopkeyIcon size={34} glow={false} />
          <span style={{ fontFamily: sansH, fontWeight: 800, fontSize: 24, color: HK.ink, letterSpacing: "-0.02em" }}>
            HOPKEY
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            right: 52,
            top: 68,
            fontFamily: monoH,
            fontWeight: 700,
            fontSize: 18,
            color: HK.gold,
            letterSpacing: "0.1em",
          }}
        >
          {modeTag}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

