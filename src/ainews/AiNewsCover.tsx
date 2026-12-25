import React from "react";
import { AbsoluteFill } from "remotion";
import { GlassCard, NewsBg, NewsSpectrum } from "./kit";
import { N, displayN, monoN, sansN } from "./theme";

/**
 * AI News Nov 2026 Reel Cover (1080×1920)
 * Center safe-zone layout works crisply across 9:16 Reels and 1:1 / 4:5 profile grid crops.
 */
export const AiNewsCover: React.FC = () => {
  const heroFrame = 910;
  const rows = [
    { lab: "CLAUDE FABLE 5.2", metric: "1,000+ SUBAGENTS", color: N.anthropic },
    { lab: "GPT-6.2 ASTRA · SOL", metric: "4× COST SLASH", color: N.openai },
    { lab: "GEMINI 4 NEON", metric: "1M CTX · $3 / 1M", color: N.google },
    { lab: "KLING 4.0 VIDEO", metric: "30S · 4K HDR", color: N.kling },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: N.bg, overflow: "hidden" }}>
      <NewsBg accent={N.breaking} absFrame={heroFrame} />

      {/* 9:16 Header */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 52,
          right: 52,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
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
          <span style={{ width: 10, height: 10, borderRadius: 99, background: N.breaking }} />
          <span style={{ fontFamily: sansN, fontSize: 17, fontWeight: 700, letterSpacing: "0.14em", color: N.ink }}>
            AI BRIEF · NOV 2026
          </span>
        </div>
        <div
          style={{
            padding: "10px 18px",
            borderRadius: 6,
            border: `1px solid ${N.breaking}88`,
            background: `${N.breaking}22`,
            fontFamily: monoN,
            fontSize: 16,
            fontWeight: 700,
            color: N.breaking,
          }}
        >
          10 DAYS · 4 GIANTS
        </div>
      </div>

      {/* GRID-SAFE HERO STACK */}
      <div
        style={{
          position: "absolute",
          top: 290,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div>
          <div style={{ fontFamily: monoN, fontSize: 20, fontWeight: 700, letterSpacing: "0.2em", color: N.breaking, marginBottom: 14 }}>
            CLAUDE · GPT-6.2 · GEMINI 4 · KLING 4.0
          </div>
          <div style={{ fontFamily: displayN, fontSize: 124, lineHeight: 0.92, color: N.ink }}>
            10 DAYS THAT
            <br />
            <span style={{ color: N.breaking }}>BROKE AI.</span>
          </div>
        </div>

        {/* 4-Model Matrix Card */}
        <GlassCard bright accent={N.breaking} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
          {rows.map((r) => (
            <div
              key={r.lab}
              style={{
                padding: "18px 20px",
                borderRadius: 8,
                border: `1px solid ${r.color}66`,
                background: "rgba(9,12,18,0.86)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontFamily: displayN, fontSize: 38, color: N.ink }}>{r.lab}</span>
              <span style={{ fontFamily: monoN, fontSize: 17, fontWeight: 700, color: r.color }}>
                {r.metric}
              </span>
            </div>
          ))}
        </GlassCard>

        {/* Live Signal Strip */}
        <GlassCard style={{ padding: "18px 24px" }}>
          <NewsSpectrum absFrame={heroFrame} accent={N.breaking} height={110} label="FULL BENCHMARK & PRICE BREAKDOWN" />
        </GlassCard>

        <div
          style={{
            width: "100%",
            padding: "24px 28px",
            borderRadius: 10,
            background: N.ink,
            color: N.bg,
            fontFamily: sansN,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.14em",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          WATCH THE 48S BREAKDOWN ↗
        </div>
      </div>

      {/* Bottom 9:16 Tag */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: 52,
          right: 52,
          borderTop: `1px solid ${N.line}`,
          paddingTop: 18,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: monoN,
          fontSize: 16,
          letterSpacing: "0.16em",
          color: N.muted,
        }}
      >
        <span>ANTHROPIC · OPENAI · GOOGLE · KLING</span>
        <span style={{ color: N.ink }}>NOV 2026</span>
      </div>
    </AbsoluteFill>
  );
};
