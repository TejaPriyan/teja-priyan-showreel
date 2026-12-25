import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTejaAudio } from "./audioData";
import { M, MTOTAL, monoM, sansM } from "./theme";

// Deterministic ember seeds matching EmberField.tsx aesthetic
const EMBERS = Array.from({ length: 48 }).map((_, i) => ({
  x0: ((i * 229 + 73) % 1040) + 20,
  y0: ((i * 397 + 19) % 1880) + 20,
  r: 1.0 + (i % 4) * 0.55,
  vy: 0.42 + (i % 5) * 0.16,
  vx: (((i * 17) % 11) - 5) * 0.04,
  phase: i * 0.72,
  speed: 0.045 + (i % 3) * 0.018,
}));

/** Authentic Tejapriyan-8B Hearth Obsidian Canvas + Flat Grid + Ember Constellation Field */
export const EmberBg: React.FC<{
  absFrame: number;
  glowColor?: string;
}> = ({ absFrame, glowColor = M.amber }) => {
  const { beat, bass } = getTejaAudio(absFrame);

  // Compute live ember positions & pairwise constellation lines (< 150px)
  const pts = React.useMemo(
    () =>
      EMBERS.map((e) => {
        const y = ((e.y0 - absFrame * e.vy) % 1920 + 1920) % 1920;
        const x = ((e.x0 + absFrame * e.vx) % 1080 + 1080) % 1080;
        const alpha = 0.24 + Math.abs(Math.sin(e.phase + absFrame * e.speed)) * 0.52;
        return { x, y, r: e.r, alpha };
      }),
    [absFrame]
  );

  const links: { x1: number; y1: number; x2: number; y2: number; a: number }[] = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 150 * 150) {
        links.push({
          x1: pts[i].x,
          y1: pts[i].y,
          x2: pts[j].x,
          y2: pts[j].y,
          a: (1 - Math.sqrt(d2) / 150) * 0.16,
        });
      }
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: M.bg, overflow: "hidden" }}>
      {/* Warm molten amber hearth spotlight */}
      <div
        style={{
          position: "absolute",
          inset: -240,
          background: `radial-gradient(62% 46% at 50% 28%, ${glowColor}24 0%, rgba(10,9,8,0) 72%)`,
          transform: `scale(${1 + bass * 0.12})`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: -240,
          background: `radial-gradient(58% 42% at 50% 78%, rgba(255, 107, 53, 0.10) 0%, rgba(10,9,8,0) 74%)`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle flat .grid-lines + EmberField particles & constellation links */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <defs>
          <pattern id="teja-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(237, 231, 218, 0.042)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#teja-grid)" />

        {links.map((lk, idx) => (
          <line
            key={idx}
            x1={lk.x1}
            y1={lk.y1}
            x2={lk.x2}
            y2={lk.y2}
            stroke={`rgba(242, 169, 59, ${lk.a.toFixed(3)})`}
            strokeWidth={0.85}
          />
        ))}
        {pts.map((p, idx) => (
          <circle
            key={idx}
            cx={p.x}
            cy={p.y}
            r={p.r + beat * 0.4}
            fill={`rgba(242, 169, 59, ${p.alpha.toFixed(3)})`}
          />
        ))}

        {/* Editorial registration lines */}
        <line x1={52} y1={134} x2={1028} y2={134} stroke={M.line} strokeWidth={1} />
        <line x1={52} y1={1740} x2={1028} y2={1740} stroke={M.line} strokeWidth={1} />
      </svg>

      {/* Edge vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(92% 78% at 50% 48%, rgba(10,9,8,0) 46%, rgba(6,5,4,0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const HearthCard: React.FC<{
  children: React.ReactNode;
  accent?: string;
  bright?: boolean;
  style?: React.CSSProperties;
}> = ({ children, accent = M.amber, bright = false, style }) => (
  <div
    style={{
      background: M.panelGlass,
      border: `1px solid ${bright ? `${accent}77` : M.line}`,
      borderRadius: 14,
      boxShadow: bright
        ? `0 20px 56px rgba(0,0,0,0.58), 0 0 0 1px ${accent}22`
        : "0 16px 44px rgba(0,0,0,0.52)",
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

export const ModelChip: React.FC<{
  label: string;
  amber?: boolean;
  style?: React.CSSProperties;
}> = ({ label, amber = false, style }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "8px 14px",
      borderRadius: 999,
      border: `1px solid ${amber ? "rgba(242,169,59,0.45)" : M.line}`,
      background: amber ? "rgba(242,169,59,0.12)" : M.raise,
      fontFamily: monoM,
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: "0.08em",
      color: amber ? M.amber : M.ink,
      ...style,
    }}
  >
    {label}
  </span>
);

/** Replica of tejapriyan-ai-model CodeBlock with #141110 header & #0D0B08 body */
export const CodeWindow: React.FC<{
  label: string;
  code: string;
  accent?: boolean;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({ label, code, accent = true, fontSize = 20, style }) => (
  <div
    style={{
      background: M.codeBg,
      border: `1px solid ${accent ? "rgba(242,169,59,0.4)" : M.line}`,
      borderRadius: 12,
      overflow: "hidden",
      boxShadow: "0 14px 40px rgba(0,0,0,0.5)",
      ...style,
    }}
  >
    <div
      style={{
        background: M.codeHeader,
        borderBottom: `1px solid ${M.line}`,
        padding: "11px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", gap: 7 }}>
        <span style={{ width: 9, height: 9, borderRadius: 99, background: "#3B3429" }} />
        <span style={{ width: 9, height: 9, borderRadius: 99, background: "#3B3429" }} />
        <span style={{ width: 9, height: 9, borderRadius: 99, background: M.amber }} />
      </div>
      <span
        style={{
          fontFamily: monoM,
          fontSize: 13,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: M.mute,
        }}
      >
        {label}
      </span>
    </div>
    <pre
      style={{
        margin: 0,
        padding: "18px 20px",
        fontFamily: monoM,
        fontSize,
        lineHeight: 1.48,
        color: M.codeText,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
      }}
    >
      {code}
    </pre>
  </div>
);

export const SlideM: React.FC<{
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

export const PopM: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, f - delay),
    fps,
    config: { damping: 16, stiffness: 195, mass: 0.74 },
  });
  return (
    <div
      style={{
        transform: `scale(${interpolate(p, [0, 1], [0.92, 1])}) translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
        opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const CamM: React.FC<{
  children: React.ReactNode;
  absFrame: number;
  dur: number;
  zoomFrom?: number;
  zoomTo?: number;
}> = ({ children, absFrame, dur, zoomFrom = 1.0, zoomTo = 1.026 }) => {
  const f = useCurrentFrame();
  const { beat } = getTejaAudio(absFrame);
  const progress = interpolate(f, [0, dur], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(progress, [0, 1], [zoomFrom, zoomTo]) + beat * 0.006;
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "50% 48%" }}>
      {children}
    </AbsoluteFill>
  );
};

export const FadeM: React.FC<{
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

export const OdometerM: React.FC<{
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
  fontSize = 104,
  color = M.amber,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f - start, [0, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - p, 3);
  const val = (target * eased).toFixed(decimals);
  return (
    <span
      style={{
        fontFamily: monoM,
        fontSize,
        fontWeight: 700,
        lineHeight: 1,
        color,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {val}
      {suffix}
    </span>
  );
};

/** 20-Band Voice & Music Spectrum in warm amber/cream */
export const AmberSpectrum: React.FC<{
  absFrame: number;
  accent?: string;
  width?: number;
  height?: number;
  label?: string;
}> = ({ absFrame, accent = M.amber, width = 928, height = 80, label }) => {
  const { bands } = getTejaAudio(absFrame);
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
            fontFamily: monoM,
            fontSize: 13,
            letterSpacing: "0.14em",
            color: M.mute,
            marginBottom: 8,
          }}
        >
          <span>{label}</span>
          <span style={{ color: accent }}>LOCAL WEIGHTS · LIVE AUDIO</span>
        </div>
      )}
      <div
        style={{
          height,
          display: "flex",
          alignItems: "stretch",
          gap,
          paddingTop: 4,
        }}
      >
        {Array.from({ length: barCount }).map((_, i) => {
          const tilt = 1 + Math.pow(i / (barCount - 1), 1.0) * 2.2;
          const v = Math.min(1, Math.pow((bands[i] ?? 0) * tilt, 0.66));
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
                  background: v > 0.68 ? M.ink : accent,
                  opacity: 0.44 + v * 0.56,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Persistent Website Header + Bottom 6-Chapter Track */
export const ModelHUD: React.FC<{
  absFrame: number;
  chapterIndex: number;
  tag: string;
}> = ({ absFrame, chapterIndex, tag }) => {
  const { beat } = getTejaAudio(absFrame);
  const pct = Math.min(100, (absFrame / MTOTAL) * 100);
  const chapters = ["01 HOOK", "02 SFT", "03 GRPO", "04 SQL LAB", "05 BENCH", "06 RUN"];

  return (
    <>
      {/* TOP BAR matching Nav.tsx */}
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
            borderRadius: 8,
            border: `1px solid ${M.line}`,
            background: M.panelGlass,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 99,
              background: M.amber,
              boxShadow: `0 0 12px ${M.amber}`,
              transform: `scale(${1 + beat * 0.45})`,
            }}
          />
          <span
            style={{
              fontFamily: sansM,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: M.ink,
            }}
          >
            tejapriyan<span style={{ color: M.amber }}>-8B</span>
          </span>
        </div>

        <div
          style={{
            padding: "10px 18px",
            borderRadius: 8,
            border: `1px solid ${M.lineAmber}`,
            background: "rgba(242,169,59,0.12)",
            fontFamily: monoM,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.12em",
            color: M.amber,
          }}
        >
          {tag}
        </div>
      </div>

      {/* BOTTOM PROGRESS & CHAPTER TRACK */}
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
        <div style={{ height: 4, borderRadius: 2, background: M.line, overflow: "hidden" }}>
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${M.goldDeep}, ${M.amber}, ${M.ember})`,
            }}
          />
        </div>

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
                  borderRadius: 6,
                  border: `1px solid ${on ? M.amber : M.line}`,
                  background: on ? "rgba(242,169,59,0.16)" : "rgba(20,17,11,0.72)",
                  fontFamily: monoM,
                  fontSize: 13,
                  fontWeight: on ? 700 : 500,
                  letterSpacing: "0.06em",
                  color: on ? M.amber : past ? M.mute : M.faint,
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
