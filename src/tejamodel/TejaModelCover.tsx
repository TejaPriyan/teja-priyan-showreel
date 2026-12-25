import React from "react";
import { AbsoluteFill } from "remotion";
import { AmberSpectrum, EmberBg, HearthCard, ModelChip } from "./kit";
import { M, monoM, sansM, serifM } from "./theme";

/**
 * High-impact static Reel Cover (1080×1920).
 * Core focal stack sits strictly inside the center 1:1 / 4:5 crop band
 * (y = 380..1540) while outer breathing chrome fills 9:16 edges cleanly.
 */
export const TejaModelCover: React.FC = () => {
  const coverFrame = 480;

  return (
    <AbsoluteFill style={{ background: M.bg, overflow: "hidden" }}>
      <EmberBg absFrame={coverFrame} glowColor={M.amber} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "200px 58px 200px 58px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* TOP HEADER (visible in 9:16 & 4:5) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <ModelChip label="QWEN3-8B FINE-TUNE · APACHE-2.0" amber />
          <ModelChip label="GGUF · 4.7 GB" />
        </div>

        {/* CENTER 1:1 SAFE STACK */}
        <HearthCard bright accent={M.amber} style={{ padding: "46px 40px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                fontFamily: monoM,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: M.amber,
              }}
            >
              OWN YOUR WEIGHTS · SFT + EXECUTION GRPO
            </div>

            <div
              style={{
                fontFamily: sansM,
                fontSize: 108,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 0.92,
                color: M.ink,
              }}
            >
              <span style={{ color: M.amber }}>TEJA</span>PRIYAN
              <span style={{ fontFamily: monoM, fontSize: 54, color: M.amber }}>-8B</span>
            </div>

            <div
              style={{
                fontFamily: serifM,
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: 42,
                color: M.mute,
              }}
            >
              teja — radiance &nbsp;·&nbsp; priyan — beloved
            </div>

            {/* HEADLINE STAT STRIP */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "22px 24px",
                borderRadius: 12,
                background: M.codeBg,
                border: `1px solid ${M.lineAmber}`,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontFamily: monoM, fontSize: 14, color: M.mute, letterSpacing: "0.14em" }}>
                  SPIDER NL→SQL EXECUTION
                </span>
                <span style={{ fontFamily: sansM, fontSize: 44, fontWeight: 700, color: M.ink }}>
                  <span style={{ color: M.mute }}>42.3%</span>{" "}
                  <span style={{ color: M.amber }}>→ 57.7%</span>
                </span>
              </div>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 8,
                  background: "rgba(132,212,146,0.12)",
                  border: "1px solid rgba(132,212,146,0.35)",
                  fontFamily: monoM,
                  fontSize: 20,
                  fontWeight: 700,
                  color: M.mint,
                }}
              >
                +15.4 PTS
              </div>
            </div>

            {/* TERMINAL LINE */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 12,
                background: M.codeHeader,
                border: `1px solid ${M.line}`,
                fontFamily: monoM,
                fontSize: 30,
                fontWeight: 700,
                color: M.codeText,
              }}
            >
              $ ollama run tejapriyan
            </div>

            {/* URL PILL */}
            <div
              style={{
                padding: "18px 22px",
                borderRadius: 12,
                background: `linear-gradient(135deg, ${M.amber}, ${M.ember})`,
                color: "#0A0908",
                fontFamily: monoM,
                fontSize: 26,
                fontWeight: 700,
                textAlign: "center",
                letterSpacing: "0.02em",
              }}
            >
              TEJAPRIYAN-AI-MODEL.VERCEL.APP ↗
            </div>
          </div>
        </HearthCard>

        {/* BOTTOM SPECTRUM FOOTER (visible in 9:16 & 4:5) */}
        <HearthCard style={{ padding: "22px 28px" }}>
          <AmberSpectrum
            absFrame={coverFrame}
            width={906}
            height={72}
            label="WASMSQLITE SANDBOX · HUGGING FACE WEIGHTS"
          />
        </HearthCard>
      </div>
    </AbsoluteFill>
  );
};
