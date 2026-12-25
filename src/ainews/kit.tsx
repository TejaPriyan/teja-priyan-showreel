import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getAiAudio } from "./audioData";
import { N, NTOTAL, displayN, monoN, sansN } from "./theme";

/** Editorial Midnight Intelligence Canvas with smooth radial accent & live telemetry grid */
export const NewsBg: React.FC<{
  accent?: string;
  absFrame: number;
}> = ({ accent = N.breaking, absFrame }) => {
  const { beat, bass } = getAiAudio(absFrame);
  const dx = Math.sin(absFrame * 0.02) * 55;
  const dy = Math.cos(absFrame * 0.015) * 45;

  return (
    <AbsoluteFill style={{ backgroundColor: N.bg, overflow: "hidden" }}>
      {/* Editorial lab-tinted radial wash */}
      <div
        style={{
          position: "absolute",
          inset: -240,
          background: `radial-gradient(64% 48% at ${52 + dx * 0.1}% ${26 + dy * 0.1}%, ${accent}24 0%, rgba(8,11,16,0) 70%)`,
          transform: `scale(${1 + bass * 0.1})`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: -240,
          background: `radial-gradient(60% 42% at ${48 - dx * 0.08}% ${78 - dy * 0.08}%, ${accent}14 0%, rgba(8,11,16,0) 74%)`,
          pointerEvents: "none",
        }}
      />

      {/* Crisp flat architectural dot matrix + editorial registration rules (no 3D floor grid) */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <pattern id="ai-news-dots" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="rgba(244,245,247,0.09)" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#ai-news-dots)" />
        <line x1={52} y1={134} x2={1028} y2={134} stroke={N.line} strokeWidth={1} />
        <line x1={52} y1={1742} x2={1028} y2={1742} stroke={N.line} strokeWidth={1} />
        {/* Audio-reactive corner pulse crosshairs */}
        <circle
          cx={540}
          cy={134}
          r={3 + beat * 3}
          fill={accent}
          opacity={0.55 + beat * 0.45}
        />
      </svg>

      {/* Edge vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(90% 76% at 50% 48%, rgba(8,11,16,0) 45%, rgba(4,6,9,0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const GlassCard: React.FC<{
  children: React.ReactNode;
  accent?: string;
  bright?: boolean;
  style?: React.CSSProperties;
}> = ({ children, accent, bright = false, style }) => (
  <div
    style={{
      background: N.panel,
      border: `1px solid ${bright && accent ? `${accent}88` : bright ? N.line2 : N.line}`,
      borderRadius: 12,
      boxShadow: bright && accent ? `0 20px 56px rgba(0,0,0,0.55), 0 0 0 1px ${accent}22` : "0 18px 48px rgba(0,0,0,0.5)",
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

export const SlideN: React.FC<{
  children: React.ReactNode;
  delay?: number;
  dist?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, dist = 42, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 20, stiffness: 210, mass: 0.72 },
  });
  return (
    <div style={{ overflow: "hidden", ...style }}>
      <div
        style={{
          transform: `translateY(${interpolate(p, [0, 1], [dist, 0])}px)`,
          opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const PopN: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.75 },
  });
  return (
    <div
      style={{
        transform: `scale(${interpolate(p, [0, 1], [0.92, 1])}) translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
        opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const CamN: React.FC<{
  children: React.ReactNode;
  absFrame: number;
  dur: number;
  zoomFrom?: number;
  zoomTo?: number;
}> = ({ children, absFrame, dur, zoomFrom = 1.0, zoomTo = 1.028 }) => {
  const f = useCurrentFrame();
  const { beat } = getAiAudio(absFrame);
  const progress = interpolate(f, [0, dur], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(progress, [0, 1], [zoomFrom, zoomTo]) + beat * 0.006;
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "50% 48%" }}>
      {children}
    </AbsoluteFill>
  );
};

export const SceneFadeN: React.FC<{
  children: React.ReactNode;
  dur: number;
  inDur?: number;
  outDur?: number;
  wipeColor?: string;
}> = ({ children, dur, inDur = 7, outDur = 8, wipeColor }) => {
  const f = useCurrentFrame();
  const op = Math.min(
    interpolate(f, [0, inDur], [0, 1], { extrapolateRight: "clamp" }),
    interpolate(f, [dur - outDur, dur], [1, 0], { extrapolateLeft: "clamp" })
  );
  const sweep = wipeColor ? interpolate(f, [0, 12], [-100, 1180], { extrapolateRight: "clamp" }) : 2000;
  return (
    <AbsoluteFill style={{ opacity: op }}>
      {children}
      {wipeColor && f < 12 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: sweep,
            width: 3,
            background: wipeColor,
            boxShadow: `0 0 24px ${wipeColor}`,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const OdometerN: React.FC<{
  target: number;
  start?: number;
  dur?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  fontSize?: number;
  color?: string;
}> = ({
  target,
  start = 4,
  dur = 28,
  prefix = "",
  suffix = "",
  decimals = 0,
  fontSize = 112,
  color = N.ink,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f - start, [0, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - p, 3);
  const raw = target * eased;
  const formatted =
    decimals > 0
      ? raw.toFixed(decimals)
      : Math.round(raw).toLocaleString("en-US");
  return (
    <div
      style={{
        fontFamily: displayN,
        fontSize,
        lineHeight: 0.94,
        letterSpacing: "0.02em",
        color,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </div>
  );
};

/** Compact 20-Band Voice & Beat Spectrum Strip matching each lab accent */
export const NewsSpectrum: React.FC<{
  absFrame: number;
  accent?: string;
  width?: number;
  height?: number;
  label?: string;
}> = ({ absFrame, accent = N.breaking, width = 928, height = 84, label }) => {
  const { bands } = getAiAudio(absFrame);
  const gap = 8;
  const barCount = 20;
  const barW = (width - gap * (barCount - 1)) / barCount;

  return (
    <div style={{ width }}>
      {label && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: monoN,
            fontSize: 13,
            letterSpacing: "0.14em",
            color: N.muted,
            marginBottom: 8,
          }}
        >
          <span>{label}</span>
          <span style={{ color: accent }}>LIVE SIGNAL</span>
        </div>
      )}
      <div
        style={{
          height,
          display: "flex",
          alignItems: "stretch",
          gap,
          paddingTop: 6,
        }}
      >
        {Array.from({ length: barCount }).map((_, i) => {
          const tilt = 1 + Math.pow(i / (barCount - 1), 1.0) * 2.25;
          const v = Math.min(1, Math.pow((bands[i] ?? 0) * tilt, 0.65));
          const pct = Math.max(12, Math.round(v * 94));
          return (
            <div key={i} style={{ width: barW, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: `${pct}%`,
                  borderRadius: 2,
                  background: v > 0.68 ? N.ink : accent,
                  opacity: 0.45 + v * 0.55,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Top Signal Header & Bottom Editorial Chapter Strip (zero blank footer void) */
export const NewsHUD: React.FC<{
  absFrame: number;
  chapterIndex: number;
  accent: string;
  tag: string;
}> = ({ absFrame, chapterIndex, accent, tag }) => {
  const { beat } = getAiAudio(absFrame);
  const pct = Math.min(100, (absFrame / NTOTAL) * 100);
  const chapters = ["01 BRIEF", "02 CLAUDE", "03 GPT-6.2", "04 GEMINI", "05 KLING 4", "06 STACK"];

  return (
    <>
      {/* TOP BREAKING HEADER (y: 44..118) */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 52,
          right: 52,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 18px",
            borderRadius: 6,
            border: `1px solid ${N.line2}`,
            background: N.panel,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              background: accent,
              boxShadow: `0 0 12px ${accent}`,
              transform: `scale(${1 + beat * 0.4})`,
            }}
          />
          <span
            style={{
              fontFamily: sansN,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: N.ink,
            }}
          >
            AI BRIEF · NOV 2026
          </span>
        </div>

        <div
          style={{
            padding: "10px 18px",
            borderRadius: 6,
            border: `1px solid ${accent}66`,
            background: `${accent}1A`,
            fontFamily: monoN,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.12em",
            color: accent,
          }}
        >
          {tag}
        </div>
      </div>

      {/* BOTTOM EDITORIAL PROGRESS + CHAPTER TICKER + COMPACT LIVE SPECTRUM (y: 1756..1878) */}
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          bottom: 42,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          pointerEvents: "none",
        }}
      >
        {/* Crisp Progress Line */}
        <div style={{ height: 4, borderRadius: 2, background: N.line, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: accent }} />
        </div>

        {/* 6 Chapter Pills */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
          {chapters.map((ch, idx) => {
            const on = idx === chapterIndex;
            const past = idx < chapterIndex;
            return (
              <div
                key={ch}
                style={{
                  padding: "10px 6px",
                  textAlign: "center",
                  borderRadius: 4,
                  border: `1px solid ${on ? accent : N.line}`,
                  background: on ? `${accent}24` : "rgba(15,20,30,0.65)",
                  fontFamily: monoN,
                  fontSize: 13,
                  fontWeight: on ? 700 : 500,
                  letterSpacing: "0.06em",
                  color: on ? N.ink : past ? N.muted : N.dim,
                }}
              >
                {ch}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
