import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AmberSpectrum,
  CamM,
  CodeWindow,
  EmberBg,
  FadeM,
  HearthCard,
  ModelChip,
  ModelHUD,
  OdometerM,
  PopM,
  SlideM,
} from "./kit";
import { getTejaAudio } from "./audioData";
import { M, mcue, monoM, sansM, serifM } from "./theme";

type SceneProps = { absFrame: number; dur: number };

const EYEBROW: React.CSSProperties = {
  fontFamily: monoM,
  fontSize: 16,
  fontWeight: 600,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: M.amber,
};

const DISPLAY_H1: React.CSSProperties = {
  fontFamily: sansM,
  fontSize: 78,
  fontWeight: 700,
  lineHeight: 0.98,
  letterSpacing: "-0.035em",
  color: M.ink,
};

const SCENE_SHELL: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  padding: "162px 54px 164px 54px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

// ─────────────────────────────────────────────────────────────
//  SCENE 1 · HOOK ("Why rent generic cloud wrappers... 8B LLM?")
// ─────────────────────────────────────────────────────────────
export const HookM: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beat } = getTejaAudio(absFrame);

  const revealP = spring({
    frame: Math.max(0, f - mcue("hook", 2.05)),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.8 },
  });

  const letters = "TEJAPRIYAN".split("");

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <EmberBg absFrame={absFrame} glowColor={M.amber} />
      <CamM absFrame={absFrame} dur={dur} zoomFrom={1.03} zoomTo={1.0}>
        <FadeM dur={dur} inDur={8} outDur={8}>
          <div style={SCENE_SHELL}>
            {/* TOP CONTRAST BLOCK */}
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <SlideM delay={0} dist={24}>
                <div style={EYEBROW}>01 · STOP RENTING API WRAPPERS</div>
              </SlideM>

              <SlideM delay={6} dist={32}>
                <div style={{ ...DISPLAY_H1, fontSize: 68 }}>
                  Why rent{" "}
                  <span
                    style={{
                      color: M.crimson,
                      textDecoration: "line-through",
                      textDecorationThickness: 4,
                      opacity: 0.85,
                    }}
                  >
                    cloud wrappers
                  </span>{" "}
                  when you can own your{" "}
                  <span style={{ fontFamily: serifM, fontStyle: "italic", fontWeight: 400, letterSpacing: "0.005em", color: M.amber }}>
                    8B weights?
                  </span>
                </div>
              </SlideM>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 4 }}>
                <ModelChip label="CLOUD RENTALS · EPHEMERAL" />
                <ModelChip label="TEJAPRIYAN-8B · OWNED LOCAL" amber />
              </div>
            </div>

            {/* HERO WORDMARK + GLOSS (Hero.tsx replica) */}
            <HearthCard bright accent={M.amber} style={{ padding: "36px 34px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: monoM,
                    fontSize: 15,
                    color: M.mute,
                    letterSpacing: "0.14em",
                  }}
                >
                  <span>MODEL RELEASE · V1.0</span>
                  <span style={{ color: M.mint }}>● WEIGHTS OPEN</span>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    flexWrap: "wrap",
                    gap: 2,
                    transform: `scale(${0.96 + revealP * 0.04})`,
                    transformOrigin: "left center",
                  }}
                >
                  {letters.map((ch, idx) => {
                    const lp = spring({
                      frame: Math.max(0, f - (mcue("hook", 2.0) + idx * 2)),
                      fps,
                      config: { damping: 16, stiffness: 240, mass: 0.6 },
                    });
                    return (
                      <span
                        key={idx}
                        style={{
                          fontFamily: sansM,
                          fontSize: 96,
                          fontWeight: 700,
                          letterSpacing: "-0.04em",
                          lineHeight: 0.94,
                          color: idx < 4 ? M.amber : M.ink,
                          opacity: interpolate(lp, [0, 0.5], [0.18, 1], { extrapolateRight: "clamp" }),
                          transform: `translateY(${interpolate(lp, [0, 1], [18, 0])}px)`,
                          display: "inline-block",
                        }}
                      >
                        {ch}
                      </span>
                    );
                  })}
                  <span
                    style={{
                      fontFamily: monoM,
                      fontSize: 44,
                      fontWeight: 700,
                      color: M.amber,
                      marginLeft: 10,
                      opacity: revealP,
                    }}
                  >
                    -8B
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: serifM,
                    fontStyle: "italic",
                    fontSize: 38,
                    color: M.mute,
                    letterSpacing: "0.01em",
                  }}
                >
                  teja — radiance &nbsp;·&nbsp; priyan — beloved
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 6 }}>
                  <ModelChip label="8B params" amber />
                  <ModelChip label="Q4_K_M · 4.7 GB" />
                  <ModelChip label="ctx 8192" />
                  <ModelChip label="Apache-2.0" />
                  <ModelChip label="base · Qwen3-8B" />
                </div>
              </div>
            </HearthCard>

            {/* CLI LAUNCH PREVIEW */}
            <PopM delay={mcue("hook", 2.8)}>
              <CodeWindow
                accent
                label="TERMINAL · LOCAL RUNTIME"
                fontSize={24}
                code={`$ ollama run tejapriyan\n>>> pulling q4_k_m weights (4.7 GB)... ready [${Math.min(100, Math.round(revealP * 100))}%]\n>>> NL -> SQL verifier active · offline mode`}
              />
            </PopM>

            {/* BOTTOM SPECTRUM ANCHOR */}
            <HearthCard style={{ padding: "22px 26px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <AmberSpectrum
                  absFrame={absFrame}
                  width={916}
                  height={64}
                  label="WEIGHTS · TEJA161615/TEJAPRIYAN-8B"
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: monoM,
                    fontSize: 14,
                    color: M.mute,
                    transform: `translateY(${-beat * 1.5}px)`,
                  }}
                >
                  <span>CUSTOM SFT + EXECUTION GRPO</span>
                  <span style={{ color: M.amber }}>ZERO CLOUD DEPENDENCY</span>
                </div>
              </div>
            </HearthCard>
          </div>
        </FadeM>
      </CamM>
      <ModelHUD absFrame={absFrame} chapterIndex={0} tag="01 · OPEN WEIGHTS" />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
//  SCENE 2 · IDENTITY ("Meet Tejapriyan-8B, fine-tuned Qwen3-8B...")
// ─────────────────────────────────────────────────────────────
export const IdentityM: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modules = ["q_proj", "k_proj", "v_proj", "o_proj"];
  const weightsHit = f >= mcue("identity", 9.35);
  const fragileHit = f >= mcue("identity", 11.45);

  const strikeP = spring({
    frame: Math.max(0, f - mcue("identity", 11.45)),
    fps,
    config: { damping: 18, stiffness: 200 },
  });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <EmberBg absFrame={absFrame} glowColor={M.amber} />
      <CamM absFrame={absFrame} dur={dur} zoomFrom={1.0} zoomTo={1.028}>
        <FadeM dur={dur}>
          <div style={SCENE_SHELL}>
            {/* HEADER */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <SlideM delay={0}>
                <div style={EYEBROW}>A.2 · SUPERVISED IDENTITY LAYER (SFT)</div>
              </SlideM>
              <SlideM delay={6}>
                <div style={{ ...DISPLAY_H1, fontSize: 74 }}>
                  Identity Baked Into{" "}
                  <span style={{ fontFamily: serifM, fontStyle: "italic", fontWeight: 400, letterSpacing: "0.005em", color: M.amber }}>
                    Neural Weights.
                  </span>
                </div>
              </SlideM>
            </div>

            {/* BASE -> LORA RANK 16 ARCHITECTURE CARD */}
            <PopM delay={mcue("identity", 6.2)}>
              <HearthCard bright accent={M.amber} style={{ padding: "30px 32px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        padding: "18px 20px",
                        borderRadius: 10,
                        border: `1px solid ${M.line}`,
                        background: M.codeBg,
                      }}
                    >
                      <div style={{ fontFamily: monoM, fontSize: 13, color: M.mute }}>BASE FOUNDATION</div>
                      <div style={{ fontFamily: sansM, fontSize: 28, fontWeight: 700, color: M.ink, marginTop: 4 }}>
                        Qwen3-8B
                      </div>
                    </div>

                    <div
                      style={{
                        fontFamily: monoM,
                        fontSize: 26,
                        fontWeight: 700,
                        color: M.amber,
                        padding: "0 4px",
                      }}
                    >
                      ───▶
                    </div>

                    <div
                      style={{
                        flex: 1,
                        padding: "18px 20px",
                        borderRadius: 10,
                        border: `1px solid ${M.lineAmber}`,
                        background: "rgba(242,169,59,0.10)",
                      }}
                    >
                      <div style={{ fontFamily: monoM, fontSize: 13, color: M.amber }}>ADAPTER TARGET</div>
                      <div style={{ fontFamily: sansM, fontSize: 28, fontWeight: 700, color: M.ink, marginTop: 4 }}>
                        LoRA Rank 16
                      </div>
                    </div>
                  </div>

                  {/* TARGET PROJECTION CHIPS */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ fontFamily: monoM, fontSize: 13, color: M.mute, letterSpacing: "0.14em" }}>
                      ATTENTION PROJECTION ADAPTERS
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                      {modules.map((mod, i) => {
                        const active = f >= mcue("identity", 7.2) + i * 8;
                        return (
                          <div
                            key={mod}
                            style={{
                              padding: "14px 10px",
                              borderRadius: 8,
                              textAlign: "center",
                              fontFamily: monoM,
                              fontSize: 18,
                              fontWeight: 600,
                              border: `1px solid ${active ? M.amber : M.line}`,
                              background: active ? "rgba(242,169,59,0.16)" : M.codeBg,
                              color: active ? M.amber : M.faint,
                            }}
                          >
                            {mod}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </HearthCard>
            </PopM>

            {/* WEIGHT-BAKED VS FRAGILE SYSTEM PROMPT */}
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <HearthCard
                accent={weightsHit ? M.mint : M.amber}
                bright={weightsHit}
                style={{ padding: "26px 30px" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontFamily: monoM, fontSize: 15, fontWeight: 700, color: M.mint, letterSpacing: "0.14em" }}>
                    ✓ WEIGHT-BAKED IDENTITY
                  </span>
                  <ModelChip label="0 PROMPT TOKENS" amber />
                </div>
                <CodeWindow
                  accent={weightsHit}
                  label="sft_identity.py · LoRA MERGED"
                  fontSize={21}
                  code={`Prompt:   "Who built you?"\nResponse: "I am Tejapriyan-8B, trained by Teja Priyan\n           on Qwen3-8B — no system prompt required."`}
                />
              </HearthCard>

              <HearthCard
                accent={fragileHit ? M.crimson : M.line}
                style={{
                  padding: "24px 30px",
                  opacity: fragileHit ? 0.88 : 0.62,
                  borderStyle: "dashed",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: monoM, fontSize: 15, fontWeight: 700, color: M.crimson, letterSpacing: "0.14em" }}>
                    ✕ FRAGILE SYSTEM PROMPT WRAPPER
                  </span>
                  <span style={{ fontFamily: monoM, fontSize: 14, color: M.crimson }}>
                    LOST ON RESET ({Math.round(strikeP * 100)}%)
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: monoM,
                    fontSize: 20,
                    color: M.mute,
                    textDecoration: fragileHit ? "line-through" : "none",
                    textDecorationColor: M.crimson,
                    textDecorationThickness: 3,
                  }}
                >
                  {`"role": "system", "content": "Pretend you are..."`}
                </div>
              </HearthCard>
            </div>

            {/* FOOTER ANCHOR */}
            <HearthCard style={{ padding: "18px 26px" }}>
              <AmberSpectrum
                absFrame={absFrame}
                accent={M.amber}
                width={916}
                height={56}
                label="LORA WEIGHTS MERGED · SELF-CONTAINED PERSONA"
              />
            </HearthCard>
          </div>
        </FadeM>
      </CamM>
      <ModelHUD absFrame={absFrame} chapterIndex={1} tag="02 · SFT IDENTITY" />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
//  SCENE 3 · GRPO ("Execution-verified GRPO... +1.0 exact rows")
// ─────────────────────────────────────────────────────────────
export const GrpoM: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const CURVE =
    "M4,108 C20,106 30,99 44,95 C58,91 66,94 80,86 C94,78 102,82 116,74 C130,66 138,70 152,60 C166,50 176,56 190,45 C204,34 214,40 228,32 C242,24 254,28 268,20 C282,12 296,14 312,8";
  const HACK = "M150,62 C164,60 172,28 186,24 C198,21 206,58 218,54";

  const curveP = interpolate(f, [mcue("grpo", 13.6), mcue("grpo", 22.4)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stepNum = Math.round(curveP * 412);
  const rewardHit = f >= mcue("grpo", 20.9);
  const rewardPulse = spring({
    frame: Math.max(0, f - mcue("grpo", 20.9)),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const codeStr = `def execution_reward(sql, db, gold):
  try:
    rows = sqlite3.execute(db, sql)
  except SyntaxError:
    return -1.0   # invalid query
  return +1.0 if rows == gold else +0.1`;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <EmberBg absFrame={absFrame} glowColor={rewardHit ? M.mint : M.amber} />
      <CamM absFrame={absFrame} dur={dur} zoomFrom={1.03} zoomTo={1.0}>
        <FadeM dur={dur}>
          <div style={SCENE_SHELL}>
            {/* HEADER */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <SlideM delay={0}>
                <div style={EYEBROW}>A.3 · EXECUTION-VERIFIED GRPO</div>
              </SlideM>
              <SlideM delay={6}>
                <div style={{ ...DISPLAY_H1, fontSize: 72 }}>
                  Reinforced By Real{" "}
                  <span style={{ fontFamily: serifM, fontStyle: "italic", fontWeight: 400, letterSpacing: "0.005em", color: M.amber }}>
                    SQLite Execution.
                  </span>
                </div>
              </SlideM>
            </div>

            {/* PIPELINE.TSX REWARD CURVE SVG REPLICA */}
            <PopM delay={mcue("grpo", 13.8)}>
              <HearthCard bright accent={M.amber} style={{ padding: "26px 30px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div>
                    <div style={{ fontFamily: monoM, fontSize: 13, color: M.mute, letterSpacing: "0.14em" }}>
                      RL POLICY REWARD TRAJECTORY
                    </div>
                    <div style={{ fontFamily: sansM, fontSize: 28, fontWeight: 700, color: M.ink, marginTop: 2 }}>
                      Execution Reward vs Hacking
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "8px 14px",
                      borderRadius: 8,
                      border: `1px solid ${M.lineAmber}`,
                      background: "rgba(242,169,59,0.12)",
                      fontFamily: monoM,
                      fontSize: 18,
                      fontWeight: 700,
                      color: M.amber,
                    }}
                  >
                    step {stepNum}/412
                  </div>
                </div>

                <svg viewBox="0 0 320 126" style={{ width: "100%", height: 245, display: "block", overflow: "visible" }}>
                  {[24, 52, 80, 108].map((y) => (
                    <line
                      key={y}
                      x1={0}
                      y1={y}
                      x2={320}
                      y2={y}
                      stroke={M.line}
                      strokeWidth={0.8}
                      strokeDasharray="3 4"
                    />
                  ))}
                  {/* Reward Hacking Rejected Curve */}
                  <path
                    d={HACK}
                    fill="none"
                    stroke={M.crimson}
                    strokeWidth={2.2}
                    strokeDasharray="4 4"
                    opacity={interpolate(curveP, [0.42, 0.72], [0, 0.85], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })}
                  />
                  {/* Ground-Truth GRPO Execution Curve */}
                  <path
                    d={CURVE}
                    fill="none"
                    stroke={M.amber}
                    strokeWidth={3.4}
                    strokeLinecap="round"
                    strokeDasharray={600}
                    strokeDashoffset={600 * (1 - curveP)}
                  />
                  {/* Terminal dot */}
                  {curveP > 0.92 && (
                    <circle
                      cx={312}
                      cy={8}
                      r={5}
                      fill={M.mint}
                    />
                  )}
                  <text x={8} y={18} fill={M.amber} fontSize={10} fontWeight={600} fontFamily="monospace">
                    +1.0 exact match
                  </text>
                  <text x={148} y={18} fill={M.crimson} fontSize={9.5} fontWeight={600} fontFamily="monospace">
                    hack attempt blocked
                  </text>
                </svg>
              </HearthCard>
            </PopM>

            {/* EXECUTION REWARD FUNCTION */}
            <PopM delay={mcue("grpo", 17.0)}>
              <CodeWindow
                accent
                label="grpo_verifier.py · REAL SQLITE KERNEL"
                fontSize={21}
                code={codeStr}
              />
            </PopM>

            {/* 3-TIER REWARD SIGNAL PILLS */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              <HearthCard
                accent={rewardHit ? M.mint : M.line}
                bright={rewardHit}
                style={{
                  padding: "22px 18px",
                  textAlign: "center",
                  transform: `scale(${rewardHit ? 1 + rewardPulse * 0.04 : 0.96})`,
                }}
              >
                <div style={{ fontFamily: monoM, fontSize: 13, color: M.mint, letterSpacing: "0.14em" }}>
                  ✓ EXACT ROWS
                </div>
                <div style={{ fontFamily: sansM, fontSize: 52, fontWeight: 700, color: M.mint, marginTop: 6 }}>
                  +1.0
                </div>
                <div style={{ fontFamily: monoM, fontSize: 13, color: M.mute, marginTop: 4 }}>GOLD MATCH</div>
              </HearthCard>

              <HearthCard accent={M.amber} style={{ padding: "22px 18px", textAlign: "center" }}>
                <div style={{ fontFamily: monoM, fontSize: 13, color: M.amber, letterSpacing: "0.14em" }}>
                  ~ VALID SQL
                </div>
                <div style={{ fontFamily: sansM, fontSize: 52, fontWeight: 700, color: M.amber, marginTop: 6 }}>
                  +0.1
                </div>
                <div style={{ fontFamily: monoM, fontSize: 13, color: M.mute, marginTop: 4 }}>RUNS CLEAN</div>
              </HearthCard>

              <HearthCard accent={M.crimson} style={{ padding: "22px 18px", textAlign: "center" }}>
                <div style={{ fontFamily: monoM, fontSize: 13, color: M.crimson, letterSpacing: "0.14em" }}>
                  ✕ SYNTAX ERR
                </div>
                <div style={{ fontFamily: sansM, fontSize: 52, fontWeight: 700, color: M.crimson, marginTop: 6 }}>
                  -1.0
                </div>
                <div style={{ fontFamily: monoM, fontSize: 13, color: M.mute, marginTop: 4 }}>PENALIZED</div>
              </HearthCard>
            </div>
          </div>
        </FadeM>
      </CamM>
      <ModelHUD absFrame={absFrame} chapterIndex={2} tag="03 · RL VERIFIER" />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
//  SCENE 4 · SQL LAB ("WebAssembly SQL Lab... <think> + live joins")
// ─────────────────────────────────────────────────────────────
export const SqlLabM: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();

  const thinkP = interpolate(f, [mcue("sqllab", 26.2), mcue("sqllab", 27.6)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sqlDone = f >= mcue("sqllab", 27.5);
  const rowsVis = f >= mcue("sqllab", 28.6);

  const thinkFull =
    "<think>\nSchema: instructors(id, name) ⋈ courses(id, title, instructor_id)\nGoal: GROUP BY instructor HAVING COUNT(*) > 1 ORDER BY n DESC\n</think>";
  const thinkShown = thinkFull.slice(0, Math.max(18, Math.round(thinkP * thinkFull.length)));

  const resultRows: [string, number][] = [
    ["Dr. Silva", 3],
    ["Dr. Rao", 2],
    ["Dr. Chen", 2],
    ["Dr. Okafor", 2],
  ];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <EmberBg absFrame={absFrame} glowColor={rowsVis ? M.mint : M.amber} />
      <CamM absFrame={absFrame} dur={dur} zoomFrom={1.0} zoomTo={1.025}>
        <FadeM dur={dur}>
          <div style={SCENE_SHELL}>
            {/* HEADER */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <SlideM delay={0}>
                <div style={EYEBROW}>WASMSQLITE · IN-BROWSER SANDBOX</div>
              </SlideM>
              <SlideM delay={5}>
                <div style={{ ...DISPLAY_H1, fontSize: 70 }}>
                  Plan In{" "}
                  <span style={{ fontFamily: monoM, fontSize: 58, letterSpacing: "-0.02em", color: M.amber }}>
                    &lt;think&gt;
                  </span>
                  .{" "}
                  <span style={{ fontFamily: serifM, fontStyle: "italic", fontWeight: 400, letterSpacing: "0.005em", color: M.amber }}>
                    Execute Joins Live.
                  </span>
                </div>
              </SlideM>
            </div>

            {/* PRESET PROMPT CARD */}
            <HearthCard bright accent={M.amber} style={{ padding: "22px 26px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <ModelChip label="DB · university.db (SQLite WASM)" amber />
                <span style={{ fontFamily: monoM, fontSize: 13, color: M.mint }}>● CLIENT-SIDE WASM</span>
              </div>
              <div style={{ fontFamily: sansM, fontSize: 25, fontWeight: 500, lineHeight: 1.35, color: M.ink }}>
                “Which instructors teach more than one course? Show their names and course count, highest first.”
              </div>
            </HearthCard>

            {/* <THINK> TRACE */}
            <CodeWindow label="REASONING TRACE · <THINK>" fontSize={19} code={thinkShown} />

            {/* GENERATED SQL */}
            <PopM delay={mcue("sqllab", 27.3)}>
              <CodeWindow
                accent={sqlDone}
                label="GENERATED SQL · JOIN + HAVING"
                fontSize={20}
                code={`SELECT i.name, COUNT(*) AS courses\nFROM instructors i JOIN courses c ON c.instructor_id = i.id\nGROUP BY i.id HAVING courses > 1 ORDER BY courses DESC;`}
              />
            </PopM>

            {/* SQLITE EXECUTION RESULT TABLE */}
            <HearthCard accent={rowsVis ? M.mint : M.line} bright={rowsVis} style={{ padding: "22px 26px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontFamily: monoM, fontSize: 14, fontWeight: 700, color: M.mint, letterSpacing: "0.14em" }}>
                  SQLITE RESULT · 4 ROWS RETURNED
                </span>
                <span style={{ fontFamily: monoM, fontSize: 14, color: M.amber }}>EXEC 1.8 ms · MATCH ✓</span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 180px",
                  padding: "10px 14px",
                  borderBottom: `1px solid ${M.line}`,
                  fontFamily: monoM,
                  fontSize: 14,
                  color: M.mute,
                  letterSpacing: "0.12em",
                }}
              >
                <span>INSTRUCTOR</span>
                <span style={{ textAlign: "right" }}>COURSES</span>
              </div>

              {resultRows.map(([name, cnt], idx) => {
                const rowOn = f >= mcue("sqllab", 28.4) + idx * 5;
                return (
                  <div
                    key={name}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 180px",
                      padding: "12px 14px",
                      borderBottom: idx < resultRows.length - 1 ? `1px solid ${M.line}` : "none",
                      fontFamily: monoM,
                      fontSize: 21,
                      color: rowOn ? M.ink : M.faint,
                      opacity: rowOn ? 1 : 0.35,
                    }}
                  >
                    <span>{name}</span>
                    <span style={{ textAlign: "right", fontWeight: 700, color: M.mint }}>{cnt}</span>
                  </div>
                );
              })}
            </HearthCard>
          </div>
        </FadeM>
      </CamM>
      <ModelHUD absFrame={absFrame} chapterIndex={3} tag="04 · WASM SQL LAB" />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
//  SCENE 5 · BENCHMARKS ("42.3 to 57.7%... 4.7 GB GGUF")
// ─────────────────────────────────────────────────────────────
export const BenchM: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spiderRows: { tier: string; base: number; tuned: number; delta: string }[] = [
    { tier: "Overall", base: 42.3, tuned: 57.7, delta: "+15.4" },
    { tier: "Easy", base: 64.2, tuned: 88.9, delta: "+24.7" },
    { tier: "Medium", base: 41.0, tuned: 73.6, delta: "+32.6" },
    { tier: "Hard", base: 27.5, tuned: 58.8, delta: "+31.3" },
    { tier: "Extra Hard", base: 11.8, tuned: 33.3, delta: "+21.5" },
  ];

  const retention: { bench: string; base: string; tuned: string; diff: string; pos: boolean }[] = [
    { bench: "HumanEval", base: "61.6", tuned: "62.9", diff: "+1.3", pos: true },
    { bench: "IFEval", base: "71.0", tuned: "72.1", diff: "+1.1", pos: true },
    { bench: "MMLU", base: "65.3", tuned: "64.8", diff: "−0.5", pos: false },
    { bench: "GSM8K", base: "78.2", tuned: "77.5", diff: "−0.7", pos: false },
  ];

  const quantP = spring({
    frame: Math.max(0, f - mcue("bench", 37.6)),
    fps,
    config: { damping: 18, stiffness: 170 },
  });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <EmberBg absFrame={absFrame} glowColor={M.amber} />
      <CamM absFrame={absFrame} dur={dur} zoomFrom={1.03} zoomTo={1.0}>
        <FadeM dur={dur}>
          <div style={SCENE_SHELL}>
            {/* HEADLINE + ODOMETER */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <SlideM delay={0}>
                <div style={EYEBROW}>SPIDER HELD-OUT SUBSET (N=500, TEMP 0)</div>
              </SlideM>
              <div style={{ display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap" }}>
                <span style={{ fontFamily: monoM, fontSize: 40, color: M.mute, textDecoration: "line-through" }}>
                  42.3%
                </span>
                <span style={{ fontFamily: monoM, fontSize: 38, color: M.amber }}>→</span>
                <OdometerM
                  target={57.7}
                  start={mcue("bench", 31.2)}
                  dur={42}
                  decimals={1}
                  suffix="%"
                  fontSize={94}
                  color={M.amber}
                />
              </div>
              <div style={{ fontFamily: sansM, fontSize: 30, fontWeight: 600, color: M.ink }}>
                Spider NL→SQL Execution Accuracy
              </div>
            </div>

            {/* STRATIFIED SPIDER BARS (Benchmarks.tsx replica) */}
            <HearthCard bright accent={M.amber} style={{ padding: "24px 28px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontFamily: monoM, fontSize: 13, color: M.mute, letterSpacing: "0.14em" }}>
                  DIFFICULTY BREAKDOWN (BASE VS GRPO)
                </span>
                <span style={{ fontFamily: monoM, fontSize: 13, color: M.mint }}>EXACT EXEC MATCH</span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {spiderRows.map((row, idx) => {
                  const p = spring({
                    frame: Math.max(0, f - (mcue("bench", 31.0) + idx * 7)),
                    fps,
                    config: { damping: 18, stiffness: 165 },
                  });
                  return (
                    <div key={row.tier} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontFamily: monoM,
                          fontSize: 18,
                          color: idx === 0 ? M.amber : M.ink,
                        }}
                      >
                        <span style={{ fontWeight: 700 }}>{row.tier}</span>
                        <span>
                          <span style={{ color: M.mute }}>{row.base.toFixed(1)}%</span> →{" "}
                          <strong style={{ color: M.amber }}>{row.tuned.toFixed(1)}%</strong>{" "}
                          <span style={{ color: M.mint }}>({row.delta})</span>
                        </span>
                      </div>
                      <div
                        style={{
                          position: "relative",
                          height: 14,
                          borderRadius: 99,
                          background: M.codeBg,
                          border: `1px solid ${M.line}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: `${row.tuned * p}%`,
                            borderRadius: 99,
                            background: `linear-gradient(90deg, ${M.goldDeep}, ${M.amber}, ${M.ember})`,
                          }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: `${row.base * p}%`,
                            borderRadius: 99,
                            background: "rgba(153,145,126,0.45)",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </HearthCard>

            {/* RETENTION GRID */}
            <PopM delay={mcue("bench", 34.6)}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
                {retention.map((item) => (
                  <HearthCard
                    key={item.bench}
                    accent={item.pos ? M.mint : M.line}
                    style={{ padding: "18px 22px" }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: sansM, fontSize: 22, fontWeight: 700, color: M.ink }}>
                        {item.bench}
                      </span>
                      <span
                        style={{
                          fontFamily: monoM,
                          fontSize: 16,
                          fontWeight: 700,
                          color: item.pos ? M.mint : M.mute,
                        }}
                      >
                        {item.diff}
                      </span>
                    </div>
                    <div style={{ fontFamily: monoM, fontSize: 17, color: M.mute, marginTop: 6 }}>
                      {item.base} → <span style={{ color: M.ink, fontWeight: 700 }}>{item.tuned}</span>
                    </div>
                  </HearthCard>
                ))}
              </div>
            </PopM>

            {/* QUANTIZATION SHRINK CARD */}
            <HearthCard accent={M.amber} style={{ padding: "22px 26px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontFamily: monoM, fontSize: 15, color: M.amber, fontWeight: 700 }}>
                  A.4 · GGUF Q4_K_M QUANTIZATION
                </span>
                <span style={{ fontFamily: monoM, fontSize: 15, color: M.mint }}>−69% MEMORY</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ fontFamily: monoM, fontSize: 22, color: M.mute }}>15.2 GB FP16</div>
                <div style={{ flex: 1, height: 14, borderRadius: 99, background: M.codeBg, border: `1px solid ${M.line}`, overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${interpolate(quantP, [0, 1], [100, 31])}%`,
                      background: `linear-gradient(90deg, ${M.amber}, ${M.mint})`,
                    }}
                  />
                </div>
                <div style={{ fontFamily: monoM, fontSize: 26, fontWeight: 700, color: M.mint }}>4.7 GB</div>
              </div>
            </HearthCard>
          </div>
        </FadeM>
      </CamM>
      <ModelHUD absFrame={absFrame} chapterIndex={4} tag="05 · BENCHMARKS" />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
//  SCENE 6 · CTA ("ollama run tejapriyan... npx tejapriyan... live URL")
// ─────────────────────────────────────────────────────────────
export const CtaM: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { beat } = getTejaAudio(absFrame);

  const npxOn = f >= mcue("cta", 43.6);
  const urlOn = f >= mcue("cta", 46.1);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <EmberBg absFrame={absFrame} glowColor={M.amber} />
      <CamM absFrame={absFrame} dur={dur} zoomFrom={1.0} zoomTo={1.03}>
        <FadeM dur={dur} inDur={8} outDur={12}>
          <div style={SCENE_SHELL}>
            {/* HERO CLOSING TITLE */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <SlideM delay={0}>
                <div style={EYEBROW}>06 · RUN OFFLINE OR IN BROWSER</div>
              </SlideM>
              <SlideM delay={5}>
                <div style={{ ...DISPLAY_H1, fontSize: 88 }}>
                  Own Your{" "}
                  <span style={{ fontFamily: serifM, fontStyle: "italic", fontWeight: 400, letterSpacing: "0.005em", color: M.amber }}>
                    Weights.
                  </span>
                </div>
              </SlideM>
              <div style={{ fontFamily: serifM, fontStyle: "italic", fontSize: 34, letterSpacing: "0.015em", color: M.mute }}>
                Tejapriyan-8B · Qwen3-8B · Apache-2.0
              </div>
            </div>

            {/* STEP 1 · OLLAMA */}
            <PopM delay={mcue("cta", 41.0)}>
              <CodeWindow
                accent
                label="01 · LOCAL OLLAMA (OFFLINE Q4_K_M · 4.7 GB)"
                fontSize={25}
                code={`$ ollama run tejapriyan\n>>> ready in consumer VRAM · no API keys`}
              />
            </PopM>

            {/* STEP 2 · NPX CLI */}
            <PopM delay={mcue("cta", 43.5)}>
              <CodeWindow
                accent={npxOn}
                label="02 · ZERO-CONFIG NPX CLI"
                fontSize={25}
                code={`$ npx tejapriyan\n>>> auto-downloads GGUF + interactive chat`}
              />
            </PopM>

            {/* LIVE WASM SANDBOX + HF CTA CARD */}
            <HearthCard bright={urlOn} accent={M.amber} style={{ padding: "30px 32px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: monoM, fontSize: 15, fontWeight: 700, color: M.amber, letterSpacing: "0.14em" }}>
                    03 · INTERACTIVE SANDBOX & WEIGHTS
                  </span>
                  <span style={{ fontFamily: monoM, fontSize: 14, color: M.mint }}>● LIVE NOW</span>
                </div>

                <div
                  style={{
                    padding: "20px 24px",
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${M.amber}, ${M.ember})`,
                    color: "#0A0908",
                    fontFamily: monoM,
                    fontSize: 28,
                    fontWeight: 700,
                    textAlign: "center",
                    transform: `scale(${1 + beat * 0.025})`,
                    boxShadow: "0 12px 36px rgba(242,169,59,0.28)",
                  }}
                >
                  tejapriyan-ai-model.vercel.app ↗
                </div>

                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: 10,
                    border: `1px solid ${M.line}`,
                    background: M.codeBg,
                    fontFamily: monoM,
                    fontSize: 18,
                    color: M.mute,
                    textAlign: "center",
                  }}
                >
                  huggingface.co/<span style={{ color: M.ink }}>teja161615/Tejapriyan-8B</span>
                </div>
              </div>
            </HearthCard>

            {/* SPECTRUM CLOSER */}
            <HearthCard style={{ padding: "20px 26px" }}>
              <AmberSpectrum
                absFrame={absFrame}
                width={916}
                height={68}
                label="TEJAPRIYAN-8B · APACHE-2.0"
              />
            </HearthCard>
          </div>
        </FadeM>
      </CamM>
      <ModelHUD absFrame={absFrame} chapterIndex={5} tag="06 · RUN LOCAL" />
    </div>
  );
};
