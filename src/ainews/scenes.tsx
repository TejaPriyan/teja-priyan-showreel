import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getAiAudio } from "./audioData";
import {
  CamN,
  GlassCard,
  NewsBg,
  NewsHUD,
  NewsSpectrum,
  OdometerN,
  PopN,
  SceneFadeN,
  SlideN,
} from "./kit";
import { N, NT, acue, displayN, monoN, sansN } from "./theme";

// ─────────────────────────────────────────────────────────────────────────────
// 1. HOOK (0s – 6.8s) :
//    "November 2026 just broke AI. Three flagship labs dropped frontier models inside 10 days."
// ─────────────────────────────────────────────────────────────────────────────
export const HookN: React.FC = () => {
  const f = useCurrentFrame();
  const abs = NT.hook.s + f;
  const { fps } = useVideoConfig();

  const listCue = acue("hook", 2.4);
  const timelineP = spring({
    frame: Math.max(0, f - listCue),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const releases = [
    { date: "NOV 09", lab: "ANTHROPIC", model: "CLAUDE FABLE 5.2", note: "1,000+ SUBAGENTS · #1 INDEX", color: N.anthropic, d: 4 },
    { date: "NOV 16", lab: "ALIBABA", model: "QWEN4-MAX", note: "~1M CONTEXT · $1.50 / 1M IN", color: N.qwen, d: 10 },
    { date: "NOV 17", lab: "OPENAI", model: "GPT-6.2 ASTRA & SOL", note: "DEEP CODING · 4× BUDGET TIER", color: N.openai, d: 16 },
    { date: "NOV 18", lab: "GOOGLE DEEPMIND", model: "GEMINI 4 NEON", note: "1M MULTIMODAL · $3 / 1M IN", color: N.google, d: 22 },
  ];

  return (
    <SceneFadeN dur={NT.hook.d} inDur={4} outDur={8}>
      <NewsBg accent={N.breaking} absFrame={abs} />
      <CamN absFrame={abs} dur={NT.hook.d}>
        <AbsoluteFill style={{ padding: "168px 52px 205px", justifyContent: "space-between" }}>
          <div>
            <SlideN delay={2}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "7px 14px",
                  borderRadius: 4,
                  background: `${N.breaking}24`,
                  border: `1px solid ${N.breaking}88`,
                  fontFamily: monoN,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: N.breaking,
                  marginBottom: 14,
                }}
              >
                TIMELINE SHOCKWAVE · NOV 9–18, 2026
              </div>
            </SlideN>
            <SlideN delay={5}>
              <div style={{ fontFamily: displayN, fontSize: 112, lineHeight: 0.94, color: N.ink }}>
                10 DAYS THAT
                <br />
                <span style={{ color: N.breaking }}>BROKE AI.</span>
              </div>
            </SlideN>
          </div>

          {/* 4-Lab Chronological Timeline Stack */}
          <GlassCard bright accent={N.breaking} style={{ padding: "26px 28px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: monoN,
                fontSize: 14,
                letterSpacing: "0.14em",
                color: N.muted,
                paddingBottom: 16,
                borderBottom: `1px solid ${N.line}`,
                marginBottom: 20,
              }}
            >
              <span>FRONTIER RELEASE LOG</span>
              <span style={{ color: N.ink }}>4 MODELS IN 10 DAYS</span>
            </div>

            <div style={{ position: "relative", paddingLeft: 34, display: "flex", flexDirection: "column", gap: 18 }}>
              {/* Vertical growing spine */}
              <div
                style={{
                  position: "absolute",
                  left: 10,
                  top: 18,
                  bottom: 18,
                  width: 2,
                  background: N.line,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: `${Math.round(timelineP * 100)}%`,
                    background: N.breaking,
                  }}
                />
              </div>

              {releases.map((r) => {
                const rp = spring({
                  frame: Math.max(0, f - (listCue + r.d)),
                  fps,
                  config: { damping: 18, stiffness: 180 },
                });
                return (
                  <div
                    key={r.model}
                    style={{
                      position: "relative",
                      padding: "18px 20px",
                      borderRadius: 8,
                      background: "rgba(9,12,18,0.85)",
                      border: `1px solid ${r.color}55`,
                      transform: `translateX(${interpolate(rp, [0, 1], [32, 0])}px)`,
                      opacity: rp,
                    }}
                  >
                    {/* Spine Node Dot */}
                    <div
                      style={{
                        position: "absolute",
                        left: -31,
                        top: 28,
                        width: 14,
                        height: 14,
                        borderRadius: 99,
                        background: r.color,
                        boxShadow: `0 0 12px ${r.color}`,
                        border: "2px solid #080B10",
                      }}
                    />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: monoN, fontSize: 15, fontWeight: 700, color: r.color, letterSpacing: "0.1em" }}>
                        {r.date} · {r.lab}
                      </span>
                      <span style={{ fontFamily: monoN, fontSize: 13, color: N.muted }}>{r.note}</span>
                    </div>
                    <div style={{ fontFamily: displayN, fontSize: 42, color: N.ink, marginTop: 4 }}>
                      {r.model}
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Bottom Spectrum Deck */}
          <GlassCard style={{ padding: "18px 24px" }}>
            <NewsSpectrum
              absFrame={abs}
              accent={N.breaking}
              height={110}
              label="NOVEMBER 2026 INTELLIGENCE PULSE"
            />
          </GlassCard>
        </AbsoluteFill>
      </CamN>
      <NewsHUD absFrame={abs} chapterIndex={0} accent={N.breaking} tag="BREAKING NEWS" />
    </SceneFadeN>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. ANTHROPIC CLAUDE FABLE 5.2 (6.6s – 14.5s) :
//    "First, Anthropic launched Claude Fable 5.2, running over 1,000 subagents..."
// ─────────────────────────────────────────────────────────────────────────────
export const AnthropicN: React.FC = () => {
  const f = useCurrentFrame();
  const abs = NT.anthropic.s + f;
  const { beat } = getAiAudio(abs);
  const { fps } = useVideoConfig();

  const workers = [
    { name: "KERNEL", x: 165, y: 120 },
    { name: "SCHEDULER", x: 763, y: 120 },
    { name: "FILESYSTEM", x: 135, y: 310 },
    { name: "DRIVERS", x: 793, y: 310 },
    { name: "SHELL", x: 205, y: 495 },
    { name: "TEST SUITE", x: 723, y: 495 },
  ];

  const cx = 464;
  const cy = 305;

  return (
    <SceneFadeN dur={NT.anthropic.d} wipeColor={N.anthropic}>
      <NewsBg accent={N.anthropic} absFrame={abs} />
      <CamN absFrame={abs} dur={NT.anthropic.d}>
        <AbsoluteFill style={{ padding: "168px 52px 205px", justifyContent: "space-between" }}>
          <div>
            <SlideN delay={2}>
              <div style={{ fontFamily: monoN, fontSize: 17, fontWeight: 700, letterSpacing: "0.18em", color: N.anthropic, marginBottom: 10 }}>
                NOV 09, 2026 · ANTHROPIC
              </div>
            </SlideN>
            <SlideN delay={5}>
              <div style={{ fontFamily: displayN, fontSize: 104, lineHeight: 0.94, color: N.ink }}>
                CLAUDE <span style={{ color: N.anthropicSoft }}>FABLE 5.2</span>
              </div>
            </SlideN>
          </div>

          {/* 1,000+ Subagents + 8 Days Metric Pair */}
          <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 16 }}>
            <GlassCard bright accent={N.anthropic} style={{ padding: "22px 24px" }}>
              <div style={{ fontFamily: monoN, fontSize: 14, letterSpacing: "0.14em", color: N.muted }}>
                SWARM ORCHESTRATION
              </div>
              <OdometerN target={1000} start={8} dur={32} suffix="+" fontSize={98} color={N.anthropicSoft} />
              <div style={{ fontFamily: sansN, fontSize: 19, fontWeight: 600, color: N.ink, marginTop: 6 }}>
                PARALLEL SUBAGENTS
              </div>
            </GlassCard>

            <GlassCard bright accent={N.anthropic} style={{ padding: "22px 24px" }}>
              <div style={{ fontFamily: monoN, fontSize: 14, letterSpacing: "0.14em", color: N.muted }}>
                OS PROTOTYPE BUILT
              </div>
              <OdometerN target={8} start={16} dur={24} suffix=" DAYS" fontSize={98} color={N.ink} />
              <div style={{ fontFamily: sansN, fontSize: 19, fontWeight: 600, color: N.anthropic, marginTop: 6 }}>
                30% FASTER SPEED
              </div>
            </GlassCard>
          </div>

          {/* Interactive SVG Subagent Mesh Graph */}
          <GlassCard bright accent={N.anthropic} style={{ height: 615, position: "relative" }}>
            <div
              style={{
                padding: "16px 24px",
                borderBottom: `1px solid ${N.line}`,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: monoN,
                fontSize: 14,
                color: N.muted,
              }}
            >
              <span>AUTONOMOUS AGENT TOPOLOGY</span>
              <span style={{ color: N.anthropicSoft }}>ARTIFICIAL ANALYSIS #1</span>
            </div>

            <svg width={928} height={545} viewBox="0 0 928 545">
              {/* Background orbital rings */}
              <circle cx={cx} cy={cy} r={145 + beat * 8} fill="none" stroke={`${N.anthropic}30`} strokeWidth={1.5} strokeDasharray="6 8" />
              <circle cx={cx} cy={cy} r={245} fill="none" stroke={N.line} strokeWidth={1} />

              {/* Connections & moving data pulses */}
              {workers.map((w, i) => {
                const lineP = spring({ frame: Math.max(0, f - 18 - i * 4), fps, config: { damping: 20, stiffness: 150 } });
                const pulseT = ((abs * 0.05 + i * 0.18) % 1);
                const px = cx + (w.x - cx) * pulseT;
                const py = cy + (w.y - cy) * pulseT;
                return (
                  <g key={w.name} opacity={lineP}>
                    <line x1={cx} y1={cy} x2={w.x} y2={w.y} stroke={`${N.anthropic}77`} strokeWidth={2} />
                    <circle cx={px} cy={py} r={5} fill={N.anthropicSoft} />
                  </g>
                );
              })}

              {/* Center Orchestrator Hub */}
              <g transform={`translate(${cx}, ${cy})`}>
                <circle r={68 + beat * 4} fill="#141A24" stroke={N.anthropic} strokeWidth={2.5} />
                <text textAnchor="middle" y={-6} fill={N.ink} fontFamily={displayN} fontSize={28} letterSpacing="1">
                  FABLE 5.2
                </text>
                <text textAnchor="middle" y={20} fill={N.anthropicSoft} fontFamily={monoN} fontSize={13} letterSpacing="1.5">
                  ORCHESTRATOR
                </text>
              </g>

              {/* 6 Subsystem Worker Nodes */}
              {workers.map((w, i) => {
                const wp = spring({ frame: Math.max(0, f - 24 - i * 4), fps, config: { damping: 16, stiffness: 180 } });
                return (
                  <g key={w.name} transform={`translate(${w.x}, ${w.y}) scale(${wp})`}>
                    <rect x={-96} y={-34} width={192} height={68} rx={8} fill="#0F141E" stroke={`${N.anthropic}99`} strokeWidth={1.5} />
                    <text textAnchor="middle" y={-2} fill={N.ink} fontFamily={sansN} fontSize={18} fontWeight={700} letterSpacing="1.5">
                      {w.name}
                    </text>
                    <text textAnchor="middle" y={18} fill={N.muted} fontFamily={monoN} fontSize={12}>
                      ~165 SUBAGENTS
                    </text>
                  </g>
                );
              })}
            </svg>
          </GlassCard>

          {/* Footer Price + Spectrum */}
          <GlassCard style={{ padding: "18px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: monoN, fontSize: 15, color: N.muted }}>
              <span>API PRICING · $8 INPUT / $40 OUTPUT PER 1M</span>
              <span style={{ color: N.anthropicSoft }}>FRONTIER REASONING</span>
            </div>
            <NewsSpectrum absFrame={abs} accent={N.anthropic} height={82} />
          </GlassCard>
        </AbsoluteFill>
      </CamN>
      <NewsHUD absFrame={abs} chapterIndex={1} accent={N.anthropic} tag="CLAUDE FABLE 5.2" />
    </SceneFadeN>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. OPENAI GPT-6.2 ASTRA & SOL (14.5s – 22.0s) :
//    "Then OpenAI struck back with GPT-6.2 Astra for deep coding, plus Sol, cutting inference costs 4X."
// ─────────────────────────────────────────────────────────────────────────────
export const OpenAiN: React.FC = () => {
  const f = useCurrentFrame();
  const abs = NT.openai.s + f;
  const { fps } = useVideoConfig();

  const solCue = acue("openai", 18.2);
  const slashP = spring({
    frame: Math.max(0, f - solCue),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const barPct = interpolate(slashP, [0, 1], [100, 25]);
  const isSol = f >= solCue;

  return (
    <SceneFadeN dur={NT.openai.d} wipeColor={N.openai}>
      <NewsBg accent={N.openai} absFrame={abs} />
      <CamN absFrame={abs} dur={NT.openai.d}>
        <AbsoluteFill style={{ padding: "168px 52px 205px", justifyContent: "space-between" }}>
          <div>
            <SlideN delay={2}>
              <div style={{ fontFamily: monoN, fontSize: 17, fontWeight: 700, letterSpacing: "0.18em", color: N.openai, marginBottom: 10 }}>
                NOV 17, 2026 · OPENAI
              </div>
            </SlideN>
            <SlideN delay={5}>
              <div style={{ fontFamily: displayN, fontSize: 104, lineHeight: 0.94, color: N.ink }}>
                GPT-6.2 <span style={{ color: N.openaiSoft }}>ASTRA & SOL</span>
              </div>
            </SlideN>
          </div>

          {/* Side-by-side Model Architecture Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <GlassCard bright={!isSol} accent={N.openai} style={{ padding: "24px 24px" }}>
              <div style={{ fontFamily: monoN, fontSize: 14, color: N.muted, letterSpacing: "0.12em" }}>
                TIER 01 · FLAGSHIP
              </div>
              <div style={{ fontFamily: displayN, fontSize: 64, color: N.ink, marginTop: 6 }}>
                ASTRA
              </div>
              <div style={{ fontFamily: sansN, fontSize: 20, fontWeight: 600, color: N.openaiSoft, marginTop: 8 }}>
                DEEP CODING & AGENTS
              </div>
              <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${N.line}`, fontFamily: monoN, fontSize: 22, fontWeight: 700, color: N.ink }}>
                $8 <span style={{ fontSize: 14, color: N.muted }}>/ $40 OUT PER 1M</span>
              </div>
            </GlassCard>

            <GlassCard bright={isSol} accent={N.openai} style={{ padding: "24px 24px", background: isSol ? "rgba(16,185,129,0.12)" : N.panel }}>
              <div style={{ fontFamily: monoN, fontSize: 14, color: N.openaiSoft, letterSpacing: "0.12em" }}>
                TIER 02 · HIGH VALUE
              </div>
              <div style={{ fontFamily: displayN, fontSize: 64, color: N.ink, marginTop: 6 }}>
                SOL
              </div>
              <div style={{ fontFamily: sansN, fontSize: 20, fontWeight: 600, color: N.openaiSoft, marginTop: 8 }}>
                4× FAST COST CUTTER
              </div>
              <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${N.line}`, fontFamily: monoN, fontSize: 22, fontWeight: 700, color: N.openaiSoft }}>
                $2 <span style={{ fontSize: 14, color: N.muted }}>/ $10 OUT PER 1M</span>
              </div>
            </GlassCard>
          </div>

          {/* Animated 4X Cost-Slash Visualizer */}
          <GlassCard bright accent={N.openai} style={{ padding: "28px 28px", display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: monoN, fontSize: 15, letterSpacing: "0.14em", color: N.muted }}>
                  INFERENCE ECONOMICS SHIFT
                </div>
                <div style={{ fontFamily: displayN, fontSize: 82, lineHeight: 0.96, color: N.openaiSoft, marginTop: 8 }}>
                  4× LOWER COST
                </div>
              </div>
              <div
                style={{
                  padding: "12px 20px",
                  borderRadius: 8,
                  background: `${N.openai}26`,
                  border: `1px solid ${N.openai}`,
                  fontFamily: monoN,
                  fontSize: 24,
                  fontWeight: 700,
                  color: N.openaiSoft,
                  transform: `scale(${0.92 + slashP * 0.12})`,
                }}
              >
                -75%
              </div>
            </div>

            {/* Shrinking Price Bar */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: monoN, fontSize: 15, color: N.muted, marginBottom: 10 }}>
                <span>COST PER 1M TOKENS (IN / OUT)</span>
                <span style={{ color: N.ink }}>{isSol ? "$2.00 / $10.00" : "$8.00 / $40.00"}</span>
              </div>
              <div style={{ height: 34, borderRadius: 6, background: "rgba(244,245,247,0.08)", border: `1px solid ${N.line}`, overflow: "hidden", position: "relative" }}>
                <div
                  style={{
                    width: `${barPct}%`,
                    height: "100%",
                    background: isSol ? N.openai : N.muted,
                    borderRadius: 4,
                  }}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {["RESPONSES API", "SUBAGENT LOOPS", "ARC-AGI-2 GAINS"].map((pill) => (
                <div
                  key={pill}
                  style={{
                    padding: "12px 10px",
                    textAlign: "center",
                    borderRadius: 6,
                    border: `1px solid ${N.line}`,
                    background: "rgba(9,12,18,0.7)",
                    fontFamily: monoN,
                    fontSize: 13,
                    color: N.ink,
                  }}
                >
                  {pill}
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard style={{ padding: "18px 24px" }}>
            <NewsSpectrum absFrame={abs} accent={N.openai} height={96} label="GPT-6.2 TELEMETRY SIGNAL" />
          </GlassCard>
        </AbsoluteFill>
      </CamN>
      <NewsHUD absFrame={abs} chapterIndex={2} accent={N.openai} tag="GPT-6.2 ASTRA & SOL" />
    </SceneFadeN>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. GOOGLE GEMINI 4 NEON & QWEN4-MAX PRICE WAR (22.0s – 32.0s) :
//    "One day later, Google unveiled Gemini 4 Neon: 1 million multimodal tokens
//     at $3 per million input, while Alibaba's Qwen4-Max hit $1.50."
// ─────────────────────────────────────────────────────────────────────────────
export const GoogleN: React.FC = () => {
  const f = useCurrentFrame();
  const abs = NT.google.s + f;
  const { fps } = useVideoConfig();

  const priceCue = acue("google", 26.2);
  const qwenCue = acue("google", 29.0);

  const barScale = (delay: number, pct: number) => {
    const p = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 20, stiffness: 150 } });
    return `${Math.round(pct * p)}%`;
  };

  const priceRows = [
    { name: "CLAUDE FABLE 5.2", price: "$8.00", pct: 100, color: N.anthropic, delay: 8 },
    { name: "GPT-6.2 ASTRA", price: "$8.00", pct: 100, color: N.openai, delay: 14 },
    { name: "GEMINI 4 NEON", price: "$3.00", pct: 37.5, color: N.google, delay: Math.max(20, priceCue - 6), hot: f >= priceCue },
    { name: "QWEN4-MAX (ALIBABA)", price: "$1.50", pct: 19, color: N.qwen, delay: Math.max(24, qwenCue - 4), hot: f >= qwenCue },
  ];

  return (
    <SceneFadeN dur={NT.google.d} wipeColor={N.google}>
      <NewsBg accent={f >= qwenCue ? N.qwen : N.google} absFrame={abs} />
      <CamN absFrame={abs} dur={NT.google.d}>
        <AbsoluteFill style={{ padding: "168px 52px 205px", justifyContent: "space-between" }}>
          <div>
            <SlideN delay={2}>
              <div style={{ fontFamily: monoN, fontSize: 17, fontWeight: 700, letterSpacing: "0.18em", color: N.googleSoft, marginBottom: 10 }}>
                NOV 18 · GOOGLE DEEPMIND & ALIBABA
              </div>
            </SlideN>
            <SlideN delay={5}>
              <div style={{ fontFamily: displayN, fontSize: 102, lineHeight: 0.94, color: N.ink }}>
                GEMINI 4 <span style={{ color: N.google }}>NEON · 1M</span>
              </div>
            </SlideN>
          </div>

          {/* 1 Million Token Context Banner */}
          <GlassCard bright accent={N.google} style={{ padding: "24px 26px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div>
                <div style={{ fontFamily: monoN, fontSize: 14, letterSpacing: "0.14em", color: N.googleSoft }}>
                  UNIFIED MULTIMODAL WINDOW
                </div>
                <OdometerN target={1000000} start={6} dur={34} fontSize={94} color={N.ink} />
              </div>
              <div style={{ textAlign: "right", fontFamily: monoN, fontSize: 15, color: N.muted, lineHeight: 1.5 }}>
                <div>64K OUTPUT</div>
                <div style={{ color: N.googleSoft }}>CODING AGENT ~59</div>
              </div>
            </div>

            <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {["TEXT", "CODEBASES", "AUDIO", "VIDEO"].map((m) => (
                <div
                  key={m}
                  style={{
                    padding: "11px 8px",
                    textAlign: "center",
                    borderRadius: 6,
                    border: `1px solid ${N.google}55`,
                    background: `${N.google}18`,
                    fontFamily: monoN,
                    fontSize: 14,
                    fontWeight: 600,
                    color: N.ink,
                  }}
                >
                  {m}
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Animated API Input Price War Chart */}
          <GlassCard bright accent={f >= qwenCue ? N.qwen : N.google} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: monoN, fontSize: 14, color: N.muted, borderBottom: `1px solid ${N.line}`, paddingBottom: 12 }}>
              <span>API INPUT PRICE WAR (PER 1M TOKENS)</span>
              <span style={{ color: N.ink }}>LOWER = CHEAPER</span>
            </div>

            {priceRows.map((row) => (
              <div key={row.name}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                  <span style={{ fontFamily: sansN, fontSize: 20, fontWeight: 700, color: row.hot ? N.ink : N.muted }}>
                    {row.name}
                  </span>
                  <span style={{ fontFamily: monoN, fontSize: 24, fontWeight: 700, color: row.color }}>
                    {row.price}
                  </span>
                </div>
                <div style={{ height: 22, borderRadius: 4, background: "rgba(244,245,247,0.08)", overflow: "hidden" }}>
                  <div
                    style={{
                      width: barScale(row.delay, row.pct),
                      height: "100%",
                      borderRadius: 4,
                      background: row.color,
                      opacity: row.hot === false ? 0.6 : 1,
                    }}
                  />
                </div>
              </div>
            ))}
          </GlassCard>

          <GlassCard style={{ padding: "18px 24px" }}>
            <NewsSpectrum absFrame={abs} accent={f >= qwenCue ? N.qwen : N.google} height={88} label="MULTIMODAL BENCHMARK FEED" />
          </GlassCard>
        </AbsoluteFill>
      </CamN>
      <NewsHUD absFrame={abs} chapterIndex={3} accent={f >= qwenCue ? N.qwen : N.google} tag="GEMINI 4 & QWEN4" />
    </SceneFadeN>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. KLING 4.0 VIDEO LEAP & AGENTIC SHIFT (32.0s – 41.5s) :
//    "Even AI video leaped to 30-second single clips and 4K HDR in Kling 4.0.
//     Chatbots are old news. Now it's autonomous teams."
// ─────────────────────────────────────────────────────────────────────────────
export const KlingN: React.FC = () => {
  const f = useCurrentFrame();
  const abs = NT.kling.s + f;
  const { fps } = useVideoConfig();

  const shiftCue = acue("kling", 38.0);
  const isShift = f >= shiftCue;
  const shiftP = spring({
    frame: Math.max(0, f - shiftCue),
    fps,
    config: { damping: 18, stiffness: 165 },
  });

  const clipDur = Math.min(30, Math.round(interpolate(f, [8, 52], [5, 30], { extrapolateRight: "clamp" })));

  return (
    <SceneFadeN dur={NT.kling.d} wipeColor={N.kling}>
      <NewsBg accent={N.kling} absFrame={abs} />
      <CamN absFrame={abs} dur={NT.kling.d}>
        <AbsoluteFill style={{ padding: "168px 52px 205px", justifyContent: "space-between" }}>
          <div>
            <SlideN delay={2}>
              <div style={{ fontFamily: monoN, fontSize: 17, fontWeight: 700, letterSpacing: "0.18em", color: N.kling, marginBottom: 10 }}>
                {isShift ? "2026 PARADIGM SHIFT" : "GENERATIVE CINEMA ENGINE · KLING 4.0"}
              </div>
            </SlideN>
            <SlideN delay={5}>
              <div style={{ fontFamily: displayN, fontSize: 104, lineHeight: 0.94, color: N.ink }}>
                {isShift ? (
                  <>
                    CHATBOTS OUT.
                    <br />
                    <span style={{ color: N.kling }}>AGENT TEAMS.</span>
                  </>
                ) : (
                  <>
                    30S CLIPS.
                    <br />
                    <span style={{ color: N.kling }}>4K 10-BIT HDR.</span>
                  </>
                )}
              </div>
            </SlideN>
          </div>

          {/* Interactive Video Director Keyframe Timeline */}
          <GlassCard bright accent={N.kling} style={{ padding: "26px 26px", display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: sansN, fontSize: 22, fontWeight: 700, color: N.ink }}>
                KLING 4.0 DIRECTOR TIMELINE
              </span>
              <span style={{ fontFamily: monoN, fontSize: 20, fontWeight: 700, color: N.kling }}>
                {clipDur}S / SINGLE PASS
              </span>
            </div>

            {/* 4 Keyframe Director Thumbnails */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {[
                { tc: "00:00", role: "OPENING" },
                { tc: "00:10", role: "SUBJECT" },
                { tc: "00:20", role: "ACTION" },
                { tc: "00:30", role: "RESOLVE" },
              ].map((kf, idx) => {
                const active = clipDur >= idx * 9;
                return (
                  <div
                    key={kf.tc}
                    style={{
                      height: 110,
                      borderRadius: 6,
                      border: `1px solid ${active ? N.kling : N.line}`,
                      background: active
                        ? `linear-gradient(155deg, ${N.kling}28 0%, rgba(9,12,18,0.92) 72%)`
                        : "rgba(9,12,18,0.7)",
                      padding: "10px 12px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontFamily: monoN, fontSize: 12, color: active ? N.kling : N.dim }}>
                      {kf.tc}
                    </span>
                    <span style={{ fontFamily: displayN, fontSize: 24, color: active ? N.ink : N.muted }}>
                      {kf.role}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Extending Duration Track with 10 Keyframes */}
            <div style={{ height: 76, borderRadius: 8, background: "rgba(9,12,18,0.85)", border: `1px solid ${N.line}`, padding: "14px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ height: 10, borderRadius: 5, background: N.line, overflow: "hidden" }}>
                <div style={{ width: `${(clipDur / 30) * 100}%`, height: "100%", background: N.kling }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: monoN, fontSize: 13, color: N.muted }}>
                <span>◆ KF 01</span>
                <span>◆ KF 03</span>
                <span>◆ KF 05</span>
                <span>◆ KF 08</span>
                <span style={{ color: N.kling }}>◆ KF 10 (MAX)</span>
              </div>
            </div>

            {/* 3 Spec Pillars */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {[
                { val: "15 ASSETS", sub: "OMNI REFERENCE" },
                { val: "4K · HDR", sub: "10-BIT COLOR" },
                { val: "21:9 · 9:16", sub: "CINEMA RATIOS" },
              ].map((item) => (
                <div
                  key={item.val}
                  style={{
                    padding: "16px 12px",
                    borderRadius: 8,
                    border: `1px solid ${N.kling}44`,
                    background: `${N.kling}12`,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: displayN, fontSize: 36, color: N.ink }}>{item.val}</div>
                  <div style={{ fontFamily: monoN, fontSize: 12, color: N.kling, marginTop: 4 }}>{item.sub}</div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Paradigm Shift Old vs New Panel */}
          <GlassCard
            bright={isShift}
            accent={N.kling}
            style={{
              padding: "24px 26px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              background: isShift ? "rgba(34, 211, 238, 0.09)" : N.panel,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: isShift ? 0.45 : 0.85,
                textDecoration: isShift ? "line-through" : "none",
                fontFamily: monoN,
                fontSize: 18,
                color: N.muted,
              }}
            >
              <span>OLD ERA: SINGLE CHATBOT Q&A</span>
              <span>DEPRECATED</span>
            </div>

            <div
              style={{
                padding: "18px 20px",
                borderRadius: 8,
                border: `1px solid ${isShift ? N.kling : N.line}`,
                background: "rgba(9,12,18,0.86)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transform: `scale(${0.97 + shiftP * 0.03})`,
              }}
            >
              <div>
                <div style={{ fontFamily: monoN, fontSize: 13, letterSpacing: "0.14em", color: N.kling }}>
                  NOW · AUTONOMOUS WORKFLOWS
                </div>
                <div style={{ fontFamily: displayN, fontSize: 42, color: N.ink, marginTop: 4 }}>
                  SUBAGENT TEAMS + COST EFFICIENCY
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard style={{ padding: "18px 24px" }}>
            <NewsSpectrum absFrame={abs} accent={N.kling} height={82} />
          </GlassCard>
        </AbsoluteFill>
      </CamN>
      <NewsHUD absFrame={abs} chapterIndex={4} accent={N.kling} tag="KLING 4.0 + AGENTS" />
    </SceneFadeN>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. FINAL CHEAT SHEET & SAVE/FOLLOW CTA (41.5s – 48.2s) :
//    "Which stack are you building on? Save this breakdown and follow for more AI updates."
// ─────────────────────────────────────────────────────────────────────────────
export const CtaN: React.FC = () => {
  const f = useCurrentFrame();
  const abs = NT.cta.s + f;

  const stack = [
    { lab: "ANTHROPIC", model: "CLAUDE FABLE 5.2", stat: "1,000+ SUBAGENTS · $8/M", color: N.anthropic, d: 4 },
    { lab: "OPENAI", model: "GPT-6.2 ASTRA / SOL", stat: "DEEP CODE · 4× CHEAPER SOL", color: N.openai, d: 8 },
    { lab: "GOOGLE", model: "GEMINI 4 NEON", stat: "1M CONTEXT · $3 / $15", color: N.google, d: 12 },
    { lab: "KLING AI", model: "KLING 4.0 VIDEO", stat: "30S SINGLE PASS · 4K HDR", color: N.kling, d: 16 },
  ];

  return (
    <SceneFadeN dur={NT.cta.d} outDur={4} wipeColor={N.gold}>
      <NewsBg accent={N.gold} absFrame={abs} />
      <CamN absFrame={abs} dur={NT.cta.d}>
        <AbsoluteFill style={{ padding: "168px 52px 205px", justifyContent: "space-between" }}>
          <div>
            <SlideN delay={2}>
              <div style={{ fontFamily: monoN, fontSize: 17, fontWeight: 700, letterSpacing: "0.18em", color: N.gold, marginBottom: 10 }}>
                NOVEMBER 2026 RECAP
              </div>
            </SlideN>
            <SlideN delay={5}>
              <div style={{ fontFamily: displayN, fontSize: 110, lineHeight: 0.93, color: N.ink }}>
                PICK YOUR
                <br />
                <span style={{ color: N.gold }}>2026 STACK.</span>
              </div>
            </SlideN>
          </div>

          {/* 4-Model Executive Summary Matrix */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {stack.map((s) => (
              <PopN key={s.model} delay={s.d}>
                <GlassCard bright accent={s.color} style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontFamily: monoN, fontSize: 14, fontWeight: 700, letterSpacing: "0.12em", color: s.color }}>
                      {s.lab}
                    </div>
                    <div style={{ fontFamily: displayN, fontSize: 42, color: N.ink, marginTop: 4 }}>
                      {s.model}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: 6,
                      border: `1px solid ${s.color}55`,
                      background: `${s.color}18`,
                      fontFamily: monoN,
                      fontSize: 15,
                      fontWeight: 600,
                      color: N.ink,
                    }}
                  >
                    {s.stat}
                  </div>
                </GlassCard>
              </PopN>
            ))}
          </div>

          {/* Spectrum + Crisp Save/Follow CTA */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <GlassCard style={{ padding: "18px 24px" }}>
              <NewsSpectrum absFrame={abs} accent={N.gold} height={96} label="COMMENT YOUR GO-TO MODEL" />
            </GlassCard>

            <PopN delay={18}>
              <div
                style={{
                  width: "100%",
                  padding: "28px 30px",
                  borderRadius: 10,
                  background: N.ink,
                  color: N.bg,
                  fontFamily: sansN,
                  fontSize: 26,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  textAlign: "center",
                  textTransform: "uppercase",
                  boxShadow: "0 18px 48px rgba(0,0,0,0.65)",
                }}
              >
                SAVE & FOLLOW FOR DAILY AI UPDATES ↗
              </div>
            </PopN>
          </div>
        </AbsoluteFill>
      </CamN>
      <NewsHUD absFrame={abs} chapterIndex={5} accent={N.gold} tag="2026 AI STACK" />
    </SceneFadeN>
  );
};
