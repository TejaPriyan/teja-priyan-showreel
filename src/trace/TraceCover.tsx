import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { X, displayT, groteskT, monoT } from "./theme";
import { XRayBg } from "./kit";

const METRICS = [
  { label: "PAGES", val: "06", color: X.laser },
  { label: "INT. LINKS", val: "13", color: X.indigo },
  { label: "A11Y SCORE", val: "90", color: X.green },
  { label: "PERF SCORE", val: "40", color: X.amber },
];

const MINI_NODES = [
  { x: 440, y: 86, label: "youtube.com", color: X.ytRed, r: 10 },
  { x: 185, y: 175, label: "/creators", color: X.laser, r: 7 },
  { x: 355, y: 196, label: "/about", color: X.cyan, r: 7 },
  { x: 540, y: 192, label: "/press", color: X.cyan, r: 7 },
  { x: 715, y: 170, label: "i.ytimg.com", color: X.purple, r: 7 },
  { x: 265, y: 276, label: "/copyright", color: X.indigo, r: 6 },
  { x: 635, y: 272, label: "fonts.gstatic", color: X.green, r: 6 },
];

const MINI_EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [2, 5],
  [3, 6],
  [4, 6],
];

export const TraceCover: React.FC = () => {
  const splitPct = 47;

  return (
    <AbsoluteFill style={{ background: X.bg, overflow: "hidden" }}>
      {/* Obsidian 3D architectural grid background */}
      <XRayBg accent={X.laser} />

      {/* Dramatic cyan + violet radial spotlight behind hero */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(840px 660px at 50% 42%, rgba(0,240,255,0.22), transparent 68%),
            radial-gradient(640px 560px at 50% 62%, rgba(129,140,248,0.18), transparent 72%),
            radial-gradient(500px 360px at 50% 24%, rgba(255,0,51,0.12), transparent 68%)
          `,
        }}
      />

      {/* Subtle scanlines + editorial vignette */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.2) 0px, rgba(0,0,0,0.2) 1px, transparent 1px, transparent 4px)",
          opacity: 0.35,
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 54%, rgba(3,5,10,0.78) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── TOP 9:16 BAR (outside 4:5 crop) ── */}
      <div
        style={{
          position: "absolute",
          top: 94,
          left: 64,
          right: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            fontFamily: monoT,
            fontSize: 22,
            fontWeight: 700,
            color: X.white,
            letterSpacing: "0.2em",
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              background: X.laser,
              boxShadow: `0 0 18px ${X.laser}`,
            }}
          />
          TRACE <span style={{ color: X.laser }}>//</span> WEB X-RAY
        </div>

        <div
          style={{
            padding: "10px 22px",
            borderRadius: 999,
            background: "rgba(0,240,255,0.1)",
            border: `1.5px solid rgba(0,240,255,0.45)`,
            fontFamily: monoT,
            fontSize: 20,
            fontWeight: 700,
            color: X.laser,
            letterSpacing: "0.1em",
            boxShadow: "0 0 24px rgba(0,240,255,0.18)",
          }}
        >
          100% FREE · NO LOGIN
        </div>
      </div>

      {/* ── MAIN CENTERED SAFE-ZONE BLOCK (4:5 + 1:1 profile-grid safe) ── */}
      <div
        style={{
          position: "absolute",
          top: 290,
          left: 58,
          right: 58,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Target Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 26px",
            borderRadius: 999,
            background: "rgba(15,23,42,0.88)",
            border: "1.5px solid rgba(148,163,184,0.28)",
            boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: X.ytRed,
              boxShadow: `0 0 16px ${X.ytRed}`,
            }}
          />
          <span
            style={{
              fontFamily: monoT,
              fontSize: 23,
              fontWeight: 700,
              color: X.white,
              letterSpacing: "0.08em",
            }}
          >
            LIVE SCAN · youtube.com
          </span>
          <span style={{ color: X.dim, fontFamily: monoT, fontSize: 20 }}>|</span>
          <span
            style={{
              fontFamily: monoT,
              fontSize: 21,
              fontWeight: 600,
              color: X.laser,
              letterSpacing: "0.06em",
            }}
          >
            TRC-NG1958XA
          </span>
        </div>

        {/* Massive Two-Line Hook Headline */}
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div
            style={{
              fontFamily: displayT,
              fontWeight: 900,
              fontSize: 112,
              lineHeight: 0.96,
              letterSpacing: "-0.03em",
              color: X.white,
              textShadow: "0 10px 40px rgba(0,0,0,0.8)",
            }}
          >
            X-RAY ANY
          </div>
          <div
            style={{
              fontFamily: displayT,
              fontWeight: 900,
              fontSize: 122,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              background: `linear-gradient(92deg, ${X.laser} 0%, ${X.cyan} 48%, ${X.indigo} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 36px rgba(0,240,255,0.45))",
            }}
          >
            WEBSITE.
          </div>
        </div>

        {/* Crisp sub-hook */}
        <div
          style={{
            fontFamily: groteskT,
            fontSize: 33,
            fontWeight: 500,
            color: "rgba(226,232,240,0.86)",
            letterSpacing: "-0.01em",
            marginBottom: 42,
            textAlign: "center",
          }}
        >
          Paste one URL. Reveal the <span style={{ color: X.laser, fontWeight: 700 }}>full blueprint</span> in seconds.
        </div>

        {/* ── HERO X-RAY SLICED BROWSER CARD ── */}
        <div
          style={{
            position: "relative",
            width: 964,
            height: 670,
            borderRadius: 30,
            background: "#0A0E17",
            border: "2px solid rgba(56,189,248,0.45)",
            boxShadow: `
              0 36px 90px rgba(0,0,0,0.82),
              0 0 60px rgba(0,240,255,0.22),
              inset 0 1px 0 rgba(255,255,255,0.14)
            `,
            overflow: "hidden",
          }}
        >
          {/* Browser Chrome + URL Bar */}
          <div
            style={{
              height: 74,
              background: "rgba(15,23,42,0.96)",
              borderBottom: "1.5px solid rgba(148,163,184,0.18)",
              display: "flex",
              alignItems: "center",
              padding: "0 26px",
              gap: 18,
              position: "relative",
              zIndex: 6,
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              <span style={{ width: 14, height: 14, borderRadius: 7, background: "#FF5F56" }} />
              <span style={{ width: 14, height: 14, borderRadius: 7, background: "#FFBD2E" }} />
              <span style={{ width: 14, height: 14, borderRadius: 7, background: "#27C93F" }} />
            </div>

            <div
              style={{
                flex: 1,
                height: 46,
                borderRadius: 12,
                background: "#070B14",
                border: "1.5px solid rgba(0,240,255,0.38)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 18px",
                fontFamily: monoT,
                fontSize: 22,
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <span style={{ color: X.green, fontWeight: 700, marginRight: 10 }}>🔒</span>
                <span style={{ color: X.dim }}>https://</span>
                <span style={{ color: X.white, fontWeight: 700 }}>youtube.com</span>
              </div>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#06101C",
                  background: `linear-gradient(90deg, ${X.laser}, ${X.cyan})`,
                  padding: "5px 14px",
                  borderRadius: 8,
                  letterSpacing: "0.08em",
                }}
              >
                TRACING ●
              </span>
            </div>
          </div>

          {/* Card Content Area (Below Chrome) */}
          <div style={{ position: "relative", width: "100%", height: 596 }}>
            {/* BOTTOM LAYER: X-RAY REVEALED LIVE YOUTUBE ARCHITECTURE MAP */}
            <div style={{ position: "absolute", inset: 0, background: "#060912" }}>
              <Img
                src={staticFile("trace/yt_map.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 42%",
                  opacity: 0.42,
                  filter: "contrast(1.22) saturate(1.35) hue-rotate(-8deg)",
                }}
              />
              {/* Dark X-ray cyan tint wash */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(6,11,22,0.58) 0%, rgba(7,12,24,0.82) 55%, rgba(6,9,18,0.94) 100%)",
                }}
              />
              {/* Crisp Neon SVG Architecture Graph Overlay in bottom half */}
              <svg
                width="964"
                height="340"
                viewBox="0 0 900 320"
                style={{ position: "absolute", left: 0, bottom: 8, width: "100%", height: 340 }}
              >
                <defs>
                  <filter id="coverGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="5" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {MINI_EDGES.map(([a, b], i) => {
                  const na = MINI_NODES[a];
                  const nb = MINI_NODES[b];
                  const mx = (na.x + nb.x) / 2;
                  const my = (na.y + nb.y) / 2 - 18;
                  return (
                    <g key={i}>
                      <path
                        d={`M ${na.x} ${na.y} Q ${mx} ${my} ${nb.x} ${nb.y}`}
                        fill="none"
                        stroke={nb.color}
                        strokeOpacity={0.55}
                        strokeWidth={2.5}
                        strokeDasharray="7 6"
                      />
                      <circle cx={mx} cy={my + 9} r={4} fill={X.laser} filter="url(#coverGlow)" />
                    </g>
                  );
                })}
                {MINI_NODES.map((n, i) => (
                  <g key={i}>
                    <circle cx={n.x} cy={n.y} r={n.r + 9} fill={n.color} fillOpacity={0.18} />
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill={n.color}
                      stroke="#ffffff"
                      strokeWidth={2}
                      filter="url(#coverGlow)"
                    />
                    <rect
                      x={n.x - 66}
                      y={n.y + 15}
                      width={132}
                      height={26}
                      rx={7}
                      fill="rgba(7,11,20,0.9)"
                      stroke={`${n.color}88`}
                      strokeWidth={1.2}
                    />
                    <text
                      x={n.x}
                      y={n.y + 33}
                      textAnchor="middle"
                      fill={X.white}
                      fontFamily={monoT}
                      fontSize={14}
                      fontWeight={700}
                    >
                      {n.label}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Corner badge inside X-ray half (clear of all graph nodes) */}
              <div
                style={{
                  position: "absolute",
                  right: 24,
                  top: "calc(47% + 18px)",
                  fontFamily: monoT,
                  fontSize: 16,
                  fontWeight: 700,
                  color: X.laser,
                  letterSpacing: "0.14em",
                  background: "rgba(0,240,255,0.12)",
                  border: "1px solid rgba(0,240,255,0.45)",
                  padding: "6px 14px",
                  borderRadius: 8,
                }}
              >
                X-RAY ARCHITECTURE VIEW
              </div>
            </div>

            {/* TOP LAYER: SURFACE YOUTUBE UI (clipped cleanly at splitPct%) */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                clipPath: `inset(0 0 ${100 - splitPct}% 0)`,
                background: "#0F0F0F",
                padding: "26px 32px",
              }}
            >
              {/* YouTube header row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 22,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 56,
                      height: 40,
                      borderRadius: 11,
                      background: X.ytRed,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 0 24px rgba(255,0,51,0.45)",
                    }}
                  >
                    <div
                      style={{
                        width: 0,
                        height: 0,
                        borderTop: "9px solid transparent",
                        borderBottom: "9px solid transparent",
                        borderLeft: "16px solid #FFFFFF",
                        marginLeft: 4,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: groteskT,
                      fontWeight: 700,
                      fontSize: 34,
                      color: "#FFFFFF",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    YouTube
                  </span>
                </div>

                <div
                  style={{
                    width: 440,
                    height: 44,
                    borderRadius: 22,
                    background: "#181818",
                    border: "1.5px solid #303030",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 20px",
                    fontFamily: groteskT,
                    fontSize: 20,
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  Search
                </div>

                <div
                  style={{
                    fontFamily: monoT,
                    fontSize: 16,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.55)",
                    letterSpacing: "0.12em",
                  }}
                >
                  SURFACE UI
                </div>
              </div>

              {/* 3 sleek dark YouTube video cards */}
              <div style={{ display: "flex", gap: 22 }}>
                {[
                  { accent: "#FF0033", title: "Live Stream · 4K HDR", views: "1.4M views", dur: "14:22" },
                  { accent: "#38BDF8", title: "System Architecture Deep Dive", views: "820K views", dur: "08:45" },
                  { accent: "#A855F7", title: "Web Performance in 2026", views: "540K views", dur: "19:03" },
                ].map((v, i) => (
                  <div key={i} style={{ flex: 1 }}>
                    <div
                      style={{
                        height: 152,
                        borderRadius: 16,
                        background: `linear-gradient(135deg, #1E2433 0%, ${v.accent}33 100%)`,
                        border: "1px solid rgba(255,255,255,0.1)",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          right: 12,
                          bottom: 10,
                          padding: "3px 8px",
                          borderRadius: 5,
                          background: "rgba(0,0,0,0.82)",
                          fontFamily: monoT,
                          fontSize: 14,
                          color: "#FFF",
                        }}
                      >
                        {v.dur}
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        fontFamily: groteskT,
                        fontSize: 18,
                        fontWeight: 700,
                        color: "#F1F5F9",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {v.title}
                    </div>
                    <div style={{ fontFamily: groteskT, fontSize: 15, color: "rgba(255,255,255,0.5)" }}>
                      {v.views}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BLAZING X-RAY LASER SCAN BEAM AT SPLIT LINE */}
            <div
              style={{
                position: "absolute",
                left: -10,
                right: -10,
                top: `${splitPct}%`,
                height: 7,
                transform: "translateY(-50%)",
                background: `linear-gradient(90deg, ${X.indigo}, ${X.laser}, #FFFFFF, ${X.laser}, ${X.indigo})`,
                boxShadow: `0 0 28px ${X.laser}, 0 0 70px ${X.cyan}, 0 0 120px ${X.laser}`,
                zIndex: 10,
              }}
            />
            {/* Soft upward + downward cyan scan halo */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `calc(${splitPct}% - 44px)`,
                height: 88,
                background: `linear-gradient(180deg, transparent 0%, rgba(0,240,255,0.28) 50%, transparent 100%)`,
                pointerEvents: "none",
                zIndex: 9,
              }}
            />
          </div>
        </div>

        {/* ── 4 REAL YOUTUBE.COM METRIC PILLS (inside 4:5 crop) ── */}
        <div
          style={{
            marginTop: 34,
            width: 964,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 18,
          }}
        >
          {METRICS.map((m) => (
            <div
              key={m.label}
              style={{
                background: "rgba(14,18,29,0.92)",
                border: `1.5px solid ${m.color}55`,
                borderRadius: 20,
                padding: "18px 16px",
                textAlign: "center",
                boxShadow: `0 12px 30px rgba(0,0,0,0.45), inset 0 0 24px ${m.color}12`,
              }}
            >
              <div
                style={{
                  fontFamily: monoT,
                  fontSize: 54,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: m.color,
                  textShadow: `0 0 22px ${m.color}55`,
                }}
              >
                {m.val}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: monoT,
                  fontSize: 17,
                  fontWeight: 600,
                  color: X.dim,
                  letterSpacing: "0.14em",
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── BOTTOM 9:16 CTA FOOTER ── */}
      <div
        style={{
          position: "absolute",
          bottom: 112,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            padding: "20px 44px",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${X.laser}, ${X.cyan}, ${X.indigo})`,
            boxShadow: `0 0 46px rgba(0,240,255,0.42), 0 16px 36px rgba(0,0,0,0.55)`,
            fontFamily: monoT,
            fontSize: 30,
            fontWeight: 700,
            color: "#050A14",
            letterSpacing: "0.04em",
          }}
        >
          tracewebsite.vercel.app ↗
        </div>
        <div
          style={{
            fontFamily: monoT,
            fontSize: 20,
            color: X.dim,
            letterSpacing: "0.22em",
          }}
        >
          MAP · TECH STACK · JOURNEY · HEALTH AUDIT
        </div>
      </div>
    </AbsoluteFill>
  );
};
