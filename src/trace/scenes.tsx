import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { X, displayT, groteskT, monoT, tcue } from "./theme";
import { CamT, GlitchT, LaserFlash, Odometer, SlideReveal, XRayBg, tBackOut, tClamp, tExpoOut, tLerp } from "./kit";

// ───────────────────── 1. HOOK (0:00 – 0:04.2) ─────────────────────
// "Ever wondered what's actually hidden... behind a website like YouTube?"
export const HookT: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const ytAt = tcue("hook", 2.25);
  const scanPct = interpolate(f, [ytAt + 4, dur - 4], [0, 100], { ...tClamp, easing: tExpoOut });
  const cardP = tLerp(f, ytAt - 4, ytAt + 12, 0, 1, tBackOut);

  return (
    <CamT dur={dur} enter="none" exit="zoomOut" push={[1, 1.06]}>
      <XRayBg accent={X.cyan} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 210, flexDirection: "column", gap: 16 }}>
        <SlideReveal at={2}>
          <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 28, color: X.laser, letterSpacing: "0.28em" }}>
            [ SYSTEM_QUERY ]
          </div>
        </SlideReveal>
        <SlideReveal at={8}>
          <div style={{ fontFamily: groteskT, fontWeight: 700, fontSize: 56, color: X.dim }}>Ever wondered what's</div>
        </SlideReveal>
        <div style={{ width: 960, marginTop: 4 }}>
          <GlitchT text="HIDDEN" size={162} color={X.white} bursts={[[16, 23], [ytAt, ytAt + 6]]} base={0.14} />
        </div>
        <SlideReveal at={ytAt - 4}>
          <div style={{ fontFamily: groteskT, fontWeight: 700, fontSize: 46, color: X.white }}>
            behind <span style={{ color: X.ytRed }}>youtube.com</span>?
          </div>
        </SlideReveal>

        {/* X-RAY SCANNER CARD: Surface YouTube UI sliced open by glowing cyan laser revealing live DOM & nodes! */}
        <div
          style={{
            marginTop: 55,
            width: 900,
            height: 760,
            borderRadius: 28,
            border: `1.5px solid rgba(56,189,248,0.4)`,
            boxShadow: `0 30px 100px rgba(0,0,0,0.7), 0 0 60px rgba(0,240,255,0.16)`,
            position: "relative",
            overflow: "hidden",
            transform: `scale(${0.75 + 0.25 * cardP}) rotateX(${(1 - cardP) * 20}deg)`,
            opacity: Math.min(1, cardP * 2),
            background: "#0F0F0F",
          }}
        >
          {/* LAYER A: Normal surface YouTube mock card */}
          <AbsoluteFill style={{ background: "#0F0F0F", padding: 34, flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 64, height: 44, borderRadius: 12, background: X.ytRed, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 0, height: 0, borderTop: "11px solid transparent", borderBottom: "11px solid transparent", borderLeft: "20px solid #fff", marginLeft: 4 }} />
              </div>
              <span style={{ fontFamily: groteskT, fontWeight: 700, fontSize: 38, color: "#fff", letterSpacing: "-0.02em" }}>YouTube</span>
              <div style={{ marginLeft: "auto", padding: "8px 20px", borderRadius: 20, background: "rgba(255,255,255,0.08)", fontFamily: monoT, fontSize: 20, color: X.dim }}>youtube.com</div>
            </div>
            <div style={{ height: 340, borderRadius: 20, background: "linear-gradient(135deg, #232329, #151519)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 110, height: 76, borderRadius: 20, background: X.ytRed, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 40px rgba(255,0,51,0.45)" }}>
                <div style={{ width: 0, height: 0, borderTop: "18px solid transparent", borderBottom: "18px solid transparent", borderLeft: "32px solid #fff", marginLeft: 6 }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 18 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ flex: 1, height: 180, borderRadius: 16, background: "#1A1A20", border: "1px solid rgba(255,255,255,0.06)" }} />
              ))}
            </div>
          </AbsoluteFill>

          {/* LAYER B: X-RAY REVEAL (clipped top-to-bottom by scanPct!) */}
          <AbsoluteFill
            style={{
              background: "#070C17",
              clipPath: `inset(0 0 ${100 - scanPct}% 0)`,
              padding: 34,
            }}
          >
            {/* Cyan blueprint grid + real YouTube map preview + telemetry */}
            <AbsoluteFill style={{ backgroundImage: `linear-gradient(rgba(0,240,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.12) 1px, transparent 1px)`, backgroundSize: "34px 34px" }} />
            <Img src={staticFile("trace/yt_map.png")} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.72, filter: "contrast(1.2) saturate(1.4)" }} />
            <div style={{ position: "absolute", left: 30, top: 28, fontFamily: monoT, fontSize: 22, color: X.laser, background: "rgba(7,9,15,0.88)", padding: "8px 16px", borderRadius: 8, border: `1px solid ${X.laser}66` }}>
              X-RAY ACTIVE · 6 PAGES · 13 LINKS · 14 ASSETS
            </div>
            <div style={{ position: "absolute", right: 30, bottom: 28, fontFamily: monoT, fontSize: 20, color: X.green, background: "rgba(7,9,15,0.88)", padding: "8px 16px", borderRadius: 8, border: `1px solid ${X.green}66` }}>
              ACCESSIBILITY 90 · SEO 58 · PERF 40
            </div>
          </AbsoluteFill>

          {/* Blazing X-ray scan beam line */}
          {scanPct > 0 && scanPct < 100 && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `${scanPct}%`,
                height: 6,
                background: `linear-gradient(90deg, ${X.cyan}, #ffffff, ${X.laser})`,
                boxShadow: `0 0 28px ${X.laser}, 0 0 70px ${X.cyan}`,
              }}
            />
          )}
        </div>
      </AbsoluteFill>
      <LaserFlash at={ytAt} color={X.laser} max={0.35} />
    </CamT>
  );
};

// ───────────────────── 2. LOGO SLAM (0:04.2 – 0:07.0) ─────────────────────
// "Meet TRACE. The X-ray for the web."
export const LogoT: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const subAt = tcue("logo", 5.36);
  const ring = tLerp(f, 0, 26, 0, 1);
  const title = "TRACE";

  return (
    <CamT dur={dur} enter="zoomIn" exit="zoomOut" push={[1, 1.08]}>
      <XRayBg accent={X.laser} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 36, paddingBottom: 140 }}>
        {/* Expanding SVG X-Ray reticle */}
        <svg width="620" height="620" viewBox="0 0 620 620" style={{ position: "absolute", top: 530, opacity: 0.45 }}>
          <circle cx="310" cy="310" r={160 + ring * 130} fill="none" stroke={X.laser} strokeWidth="2" strokeDasharray="16 12" transform={`rotate(${f * 1.4} 310 310)`} />
          <circle cx="310" cy="310" r={110 + ring * 90} fill="none" stroke={X.indigo} strokeWidth="1.5" transform={`rotate(${-f * 1.8} 310 310)`} />
        </svg>

        <SlideReveal at={2}>
          <div style={{ fontFamily: monoT, fontSize: 30, color: X.dim, letterSpacing: "0.35em" }}>MEET</div>
        </SlideReveal>

        {/* 3D Flying Letters */}
        <div style={{ display: "flex", perspective: 1200, gap: 6 }}>
          {title.split("").map((ch, i) => {
            const p = tLerp(f, 3 + i * 2, 16 + i * 2, 0, 1);
            return (
              <span
                key={i}
                style={{
                  fontFamily: displayT,
                  fontWeight: 900,
                  fontSize: 174,
                  color: X.white,
                  display: "inline-block",
                  transform: `translateZ(${(1 - p) * -900}px) rotateY(${(1 - p) * (i % 2 ? 55 : -55)}deg)`,
                  opacity: p,
                  filter: `blur(${(1 - p) * 10}px)`,
                  textShadow: `0 0 40px rgba(0,240,255,0.45)`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>

        {/* Laser underline */}
        <div style={{ width: 760 * tLerp(f, 10, 26, 0, 1), height: 4, background: `linear-gradient(90deg, transparent, ${X.laser}, ${X.indigo}, transparent)`, boxShadow: `0 0 22px ${X.laser}` }} />

        {/* THE X-RAY FOR THE WEB */}
        <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 38, color: X.laser, letterSpacing: "0.24em", textAlign: "center", height: 54 }}>
          <SlideReveal at={subAt}>
            <span>THE X-RAY FOR THE WEB.</span>
          </SlideReveal>
        </div>

        {/* 4 pillars */}
        <div style={{ display: "flex", gap: 16, marginTop: 24, flexWrap: "wrap", justifyContent: "center" }}>
          {["MAP", "TRACE", "INSPECT", "COMPARE"].map((p, i) => {
            const sp = tLerp(f, subAt + 8 + i * 4, subAt + 18 + i * 4, 0, 1, tBackOut);
            return (
              <div
                key={p}
                style={{
                  transform: `scale(${Math.max(0, sp)})`,
                  fontFamily: monoT,
                  fontWeight: 700,
                  fontSize: 24,
                  color: X.white,
                  padding: "12px 24px",
                  borderRadius: 10,
                  background: "rgba(18,24,38,0.9)",
                  border: `1.5px solid ${X.cyan}66`,
                  letterSpacing: "0.14em",
                }}
              >
                {p}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <LaserFlash at={12} color={X.laser} max={0.4} />
    </CamT>
  );
};

// ───────────────────── 3. LIVE TYPING YOUTUBE.COM (0:07.0 – 0:11.6) ─────────────────────
// "Just drop in any public URL — like youtube.com — and hit trace."
export const TypeT: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const typeStart = tcue("type", 9.05);
  const hitAt = tcue("type", 10.56);
  const URL_TXT = "https://youtube.com";

  // Type character by character over ~38 frames
  const typedLen = Math.max(0, Math.min(URL_TXT.length, Math.floor(interpolate(f, [typeStart, typeStart + 36], [0, URL_TXT.length], tClamp))));
  const shown = URL_TXT.slice(0, typedLen);
  const focused = f >= typeStart - 6;
  const pressed = f >= hitAt + 4 && f <= hitAt + 12;
  const ripple = interpolate(f, [hitAt + 4, hitAt + 24], [0, 1], { ...tClamp, easing: tExpoOut });

  // Animated cursor coordinates (relative to the card)
  const curX = interpolate(f, [10, typeStart - 6, hitAt - 6, hitAt + 4], [780, 320, 320, 450], { ...tClamp, easing: tExpoOut });
  const curY = interpolate(f, [10, typeStart - 6, hitAt - 6, hitAt + 4], [700, 395, 395, 505], { ...tClamp, easing: tExpoOut });

  // Dynamic camera push into the input & button right as user hits Trace!
  const camZoom = interpolate(f, [0, typeStart, hitAt + 4, dur], [0.95, 1.04, 1.12, 1.48], tClamp);
  const camY = interpolate(f, [0, hitAt, dur], [0, -40, -140], tClamp);

  return (
    <CamT dur={dur} enter="laserWipe" exit="zoomOut" push={[1, 1]}>
      <XRayBg accent={X.cyan} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `translateY(${camY}px) scale(${camZoom})` }}>
        {/* Header cue */}
        <div style={{ position: "absolute", top: 205, textAlign: "center", width: 920 }}>
          <SlideReveal at={4}>
            <div style={{ fontFamily: monoT, fontSize: 26, color: X.cyan, letterSpacing: "0.26em" }}>STEP 01 // INPUT TARGET</div>
          </SlideReveal>
          <SlideReveal at={10}>
            <div style={{ fontFamily: displayT, fontWeight: 900, fontSize: 70, color: X.white, marginTop: 14, lineHeight: 1.08 }}>
              DROP ANY <span style={{ color: X.laser }}>URL</span>
            </div>
          </SlideReveal>
        </div>

        {/* Authentic TRACE Dark Obsidian UI Card */}
        <div
          style={{
            marginTop: 120,
            width: 920,
            height: 780,
            borderRadius: 28,
            background: "#090B10",
            border: `1.5px solid rgba(148,163,184,0.22)`,
            boxShadow: `0 40px 120px rgba(0,0,0,0.8), 0 0 80px rgba(56,189,248,0.12)`,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 72,
          }}
        >
          {/* Top mini nav matching TRACE */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 54, borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", fontFamily: monoT, fontSize: 16, color: X.dim }}>
            <span style={{ color: X.white, letterSpacing: "0.24em", fontWeight: 700 }}>TRACE</span>
            <div style={{ display: "flex", gap: 14 }}>
              <span style={{ padding: "4px 12px", border: "1px solid rgba(255,255,255,0.15)" }}>COMPARE</span>
              <span style={{ padding: "4px 12px", border: "1px solid rgba(255,255,255,0.15)" }}>DARK</span>
            </div>
          </div>

          <div style={{ fontFamily: groteskT, fontWeight: 700, fontSize: 108, color: X.white, letterSpacing: "0.06em", marginTop: 26 }}>TRACE</div>
          <div style={{ fontFamily: monoT, fontSize: 22, color: X.cyan, letterSpacing: "0.3em", marginTop: 6 }}>THE X-RAY FOR THE WEB.</div>

          {/* Animated URL input box */}
          <div
            style={{
              marginTop: 72,
              width: 760,
              height: 92,
              borderRadius: 10,
              background: "#11141C",
              border: `2px solid ${focused ? X.laser : "rgba(255,255,255,0.18)"}`,
              boxShadow: focused ? `0 0 32px rgba(0,240,255,0.28)` : "none",
              display: "flex",
              alignItems: "center",
              padding: "0 28px",
              fontFamily: monoT,
              fontSize: 36,
              color: shown ? X.white : "rgba(255,255,255,0.28)",
            }}
          >
            {shown ? (
              <span>
                <span style={{ color: X.dim }}>https://</span>
                <span style={{ color: X.laser, fontWeight: 700 }}>{shown.slice(8)}</span>
              </span>
            ) : (
              "https://example.com"
            )}
            {focused && <span style={{ color: X.laser, marginLeft: 4, opacity: Math.floor(f / 6) % 2 === 0 ? 1 : 0 }}>▍</span>}
          </div>

          {/* TRACE WEBSITE button */}
          <div
            style={{
              marginTop: 28,
              width: 760,
              height: 92,
              borderRadius: 10,
              background: pressed ? X.laser : X.white,
              color: "#07090F",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: monoT,
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: "0.24em",
              transform: `scale(${pressed ? 0.96 : 1})`,
              boxShadow: pressed ? `0 0 50px ${X.laser}` : "0 12px 30px rgba(0,0,0,0.4)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            TRACE WEBSITE
            {ripple > 0 && (
              <div
                style={{
                  position: "absolute",
                  width: 900 * ripple,
                  height: 900 * ripple,
                  borderRadius: "50%",
                  border: `8px solid ${X.laser}`,
                  opacity: 1 - ripple,
                }}
              />
            )}
          </div>

          <div style={{ marginTop: 28, fontFamily: monoT, fontSize: 18, color: X.dim }}>Public websites only · Respects robots.txt</div>

          {/* Animated Vector Mouse Cursor */}
          <svg
            width="54"
            height="54"
            viewBox="0 0 36 36"
            style={{
              position: "absolute",
              left: curX,
              top: curY,
              filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.75))",
              transform: `scale(${pressed ? 0.84 : 1})`,
              pointerEvents: "none",
            }}
          >
            <path d="M5 3 L5 29 L12 22 L17 33 L21 31 L16 20 L26 20 Z" fill="#ffffff" stroke="#07090F" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>
      </AbsoluteFill>
      <LaserFlash at={hitAt + 4} color={X.laser} max={0.55} />
    </CamT>
  );
};

// ───────────────────── 4. LIVE YOUTUBE CRAWL + ANIMATED MAP GRAPH (0:11.5 – 0:18.5) ─────────────────────
// "In seconds, it crawls the live site and builds an interactive architecture map of every page, section, and link."
const YT_NODES = [
  { id: "root", label: "youtube.com", x: 450, y: 152, r: 34, c: X.laser, kind: "root", at: 0 },
  { id: "n1", label: "/about", x: 130, y: 368, r: 22, c: X.purple, kind: "page", at: 6 },
  { id: "n2", label: "/copyright", x: 295, y: 392, r: 22, c: X.purple, kind: "page", at: 10 },
  { id: "n3", label: "/press", x: 455, y: 406, r: 22, c: X.purple, kind: "page", at: 14 },
  { id: "n4", label: "/creators", x: 620, y: 388, r: 22, c: X.purple, kind: "page", at: 18 },
  { id: "n5", label: "/contact_us", x: 775, y: 362, r: 22, c: X.purple, kind: "page", at: 22 },
  { id: "e1", label: "developers.google.com", x: 255, y: 580, r: 18, c: X.cyan, kind: "ext", at: 28 },
  { id: "e2", label: "tv.youtube.com", x: 645, y: 580, r: 18, c: X.cyan, kind: "ext", at: 32 },
  { id: "a1", label: "i.ytimg.com", x: 140, y: 538, r: 14, c: X.green, kind: "asset", at: 36 },
  { id: "a2", label: "fonts.gstatic.com", x: 765, y: 532, r: 14, c: X.green, kind: "asset", at: 40 },
];
const YT_EDGES: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [4, 7], [2, 8], [5, 9], [3, 6], [3, 7]];

export const MapT: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const mapAt = tcue("map", 13.75);
  const steps = ["CONNECTING", "DISCOVERING", "CRAWLING", "ANALYZING", "BUILDING MAP"];

  return (
    <CamT dur={dur} enter="zoomIn" exit="whipUp" push={[1, 1.05]}>
      <XRayBg accent={X.purple} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 150, flexDirection: "column", gap: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ padding: "8px 18px", borderRadius: 8, background: "rgba(255,0,51,0.16)", border: "1.5px solid rgba(255,0,51,0.5)", fontFamily: monoT, fontWeight: 700, fontSize: 22, color: "#FF4D6D" }}>
            ● LIVE: youtube.com
          </span>
          <span style={{ fontFamily: monoT, fontSize: 22, color: X.laser }}>TRC-NG1958XA</span>
        </div>

        <div style={{ textAlign: "center" }}>
          <GlitchT text="LIVE X-RAY MAP" size={82} bursts={[[mapAt, mapAt + 5]]} base={0.07} />
        </div>

        {/* WRAPPING ODOMETER TELEMETRY COUNTERS (REAL youtube.com CRAWL NUMBERS!) */}
        <div style={{ width: 920, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {[
            { l: "PAGES", v: 6, pad: 2, c: X.laser, at: 6 },
            { l: "INT. LINKS", v: 13, pad: 2, c: X.purple, at: 12 },
            { l: "ASSETS", v: 14, pad: 2, c: X.green, at: 18 },
            { l: "EXT. DOMAINS", v: 2, pad: 2, c: X.amber, at: 24 },
          ].map((m) => (
            <div key={m.l} style={{ padding: "18px 14px", borderRadius: 18, background: X.panel, border: `1.5px solid ${m.c}44`, boxShadow: `0 12px 30px rgba(0,0,0,0.45)`, textAlign: "center" }}>
              <Odometer value={m.v} at={m.at} dur={34} size={62} pad={m.pad} color={m.c} spins={2} />
              <div style={{ fontFamily: monoT, fontSize: 16, color: X.dim, marginTop: 4, letterSpacing: "0.1em" }}>{m.l}</div>
            </div>
          ))}
        </div>

        {/* ANIMATED ARCHITECTURE GRAPH CANVAS (with subtle real yt_map.png underlay) */}
        <div
          style={{
            width: 920,
            height: 700,
            borderRadius: 26,
            background: "#080B13",
            border: `1.5px solid ${X.cyan}44`,
            boxShadow: `0 30px 90px rgba(0,0,0,0.7), 0 0 50px rgba(56,189,248,0.14)`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Real youtube.com TRACE map blended subtly behind animated live SVG graph */}
          <Img
            src={staticFile("trace/yt_map.png")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.24,
              transform: `scale(${interpolate(f, [0, dur], [1.15, 1.32])})`,
            }}
          />

          {/* Live Crawl Step Pills along top of map */}
          <div style={{ position: "absolute", top: 18, left: 20, right: 20, display: "flex", gap: 10, justifyContent: "center", zIndex: 3 }}>
            {steps.map((st, i) => {
              const done = f >= i * 10 + 4;
              return (
                <div key={st} style={{ fontFamily: monoT, fontSize: 15, fontWeight: 700, padding: "6px 12px", borderRadius: 8, background: done ? "rgba(0,240,255,0.14)" : "rgba(255,255,255,0.04)", border: `1px solid ${done ? X.laser : "rgba(255,255,255,0.12)"}`, color: done ? X.laser : X.dim }}>
                  {done ? "✓ " : "· "}
                  {st}
                </div>
              );
            })}
          </div>

          {/* LIVE ANIMATED SVG NODE-LINK GRAPH */}
          <svg width="920" height="700" viewBox="0 0 920 700" style={{ position: "relative", zIndex: 2 }}>
            {/* Animated Bezier Edges + Traveling Glowing Data Packets */}
            {YT_EDGES.map(([aIdx, bIdx], ei) => {
              const A = YT_NODES[aIdx];
              const B = YT_NODES[bIdx];
              const startF = Math.max(A.at, B.at) + 18;
              const draw = tLerp(f, startF, startF + 16, 0, 1);
              const mx = (A.x + B.x) / 2;
              const my = (A.y + B.y) / 2 - 22;
              // Traveling glowing pulse dot along quadratic curve
              const pt = ((f - startF) / 38 + ei * 0.23) % 1;
              const px = (1 - pt) * (1 - pt) * A.x + 2 * (1 - pt) * pt * mx + pt * pt * B.x;
              const py = (1 - pt) * (1 - pt) * A.y + 2 * (1 - pt) * pt * my + pt * pt * B.y;
              return (
                <g key={ei}>
                  <path
                    d={`M ${A.x} ${A.y} Q ${mx} ${my} ${B.x} ${B.y}`}
                    fill="none"
                    stroke={B.c}
                    strokeWidth="2.5"
                    strokeOpacity={0.65 * draw}
                    strokeDasharray="600"
                    strokeDashoffset={600 * (1 - draw)}
                  />
                  {draw > 0.9 && (
                    <circle cx={px} cy={py} r="5.5" fill="#ffffff" style={{ filter: `drop-shadow(0 0 8px ${B.c})` }} />
                  )}
                </g>
              );
            })}

            {/* Animated Nodes */}
            {YT_NODES.map((n, ni) => {
              const p = tLerp(f, n.at + 14, n.at + 26, 0, 1, tBackOut);
              const pulse = 1 + 0.08 * Math.sin(f * 0.18 + ni);
              if (p <= 0) return null;
              return (
                <g key={n.id} transform={`translate(${n.x}, ${n.y}) scale(${p})`}>
                  <circle r={n.r * 1.45 * pulse} fill={n.c} opacity={0.14} />
                  {n.kind === "ext" ? (
                    <polygon points={`0,${-n.r} ${n.r},0 0,${n.r} ${-n.r},0`} fill="#0B1120" stroke={n.c} strokeWidth="3.5" />
                  ) : (
                    <circle r={n.r} fill={n.kind === "root" ? "#0E1C2F" : "#111626"} stroke={n.c} strokeWidth={n.kind === "root" ? 4.5 : 3.5} strokeDasharray={n.kind === "page" ? "6 4" : undefined} />
                  )}
                  <text y={n.r + 28} textAnchor="middle" fill={X.white} fontFamily={monoT} fontWeight="700" fontSize={n.kind === "root" ? 24 : 18}>
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div style={{ position: "absolute", left: 26, bottom: 20, display: "flex", gap: 22, fontFamily: monoT, fontSize: 17, color: X.dim }}>
            <span><span style={{ color: X.laser }}>●</span> ROOT</span>
            <span><span style={{ color: X.purple }}>●</span> PAGES</span>
            <span><span style={{ color: X.cyan }}>◆</span> EXTERNAL</span>
            <span><span style={{ color: X.green }}>●</span> ASSETS</span>
          </div>
        </div>

        {/* Real youtube.com Overview Card Preview Strip */}
        <div style={{ width: 920, padding: "18px 26px", borderRadius: 18, background: "rgba(14,18,29,0.92)", border: `1px solid ${X.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: monoT, fontSize: 21, color: X.dim }}>
          <span>PAGES · SECTIONS · LINKS · ASSETS</span>
          <span style={{ color: X.laser, fontWeight: 700 }}>INTERACTIVE GRAPH ↗</span>
        </div>
      </AbsoluteFill>
    </CamT>
  );
};

// ───────────────────── 5. TECH STACK + JOURNEYS + YOUTUBE HEALTH SCORES (0:18.5 – 0:29.4) ─────────────────────
// "Switch views to fingerprint its entire tech stack, uncover user journeys, and audit structure, SEO, accessibility, and performance — with real rule-by-rule proof."
export const AuditT: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const journeyAt = tcue("audit", 21.55);
  const scoresAt = tcue("audit", 23.00);
  const seoAt = tcue("audit", 24.25);
  const accAt = tcue("audit", 25.00);
  const perfAt = tcue("audit", 25.85);
  const proofAt = tcue("audit", 27.00);

  const phase = f >= scoresAt ? 2 : f >= journeyAt ? 1 : 0;

  // Real live youtube.com TRACE scores!
  const SCORES = [
    { label: "STRUCTURE", val: 50, c: X.red, at: scoresAt + 2 },
    { label: "SEO SIGNALS", val: 58, c: X.amber, at: seoAt },
    { label: "ACCESSIBILITY", val: 90, c: X.green, at: accAt },
    { label: "PERFORMANCE", val: 40, c: X.red, at: perfAt },
  ];

  return (
    <CamT dur={dur} enter="whipUp" exit="whipL" push={[1, 1.03]}>
      <XRayBg accent={phase === 2 ? X.green : X.cyan} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 155, flexDirection: "column", gap: 26 }}>
        {/* Live TRACE tab indicator bar */}
        <div style={{ display: "flex", gap: 12, padding: "10px 14px", borderRadius: 14, background: X.panel, border: `1px solid ${X.border}` }}>
          {["TECHNOLOGY", "JOURNEYS", "SIGNALS & AUDIT"].map((tb, i) => (
            <div key={tb} style={{ fontFamily: monoT, fontWeight: 700, fontSize: 20, padding: "10px 22px", borderRadius: 10, background: i === phase ? X.laser : "transparent", color: i === phase ? "#07090F" : X.dim }}>
              {tb}
            </div>
          ))}
        </div>

        {/* PHASE 0: TECH STACK FINGERPRINT (real yt_technology.png + live animated signal cards) */}
        {phase === 0 && (
          <div style={{ width: 920, display: "flex", flexDirection: "column", alignItems: "center", gap: 24, marginTop: 10 }}>
            <GlitchT text="TECH FINGERPRINT" size={72} bursts={[[2, 8]]} base={0.08} />
            <div style={{ width: 920, height: 560, borderRadius: 24, overflow: "hidden", border: `1.5px solid ${X.cyan}55`, boxShadow: "0 30px 90px rgba(0,0,0,0.7)", transform: `perspective(1200px) rotateX(6deg) scale(${tLerp(f, 0, 14, 0.88, 1)})` }}>
              <Img src={staticFile("trace/yt_technology.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "18% 0%" }} />
            </div>
            <div style={{ width: 920, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { k: "FONT", v: "GOOGLE FONTS", badge: "HIGH CONFIDENCE", c: X.green, at: 12 },
                { k: "CDN PRECONNECT", v: "i.ytimg.com", badge: "OBSERVED", c: X.laser, at: 18 },
                { k: "STATIC ASSETS", v: "fonts.gstatic.com", badge: "OBSERVED", c: X.indigo, at: 24 },
                { k: "WEB MANIFEST", v: "manifest.webmanifest", badge: "DETECTED", c: X.amber, at: 30 },
              ].map((s) => {
                const p = tLerp(f, s.at, s.at + 12, 0, 1, tBackOut);
                return (
                  <div key={s.v} style={{ padding: "20px 22px", borderRadius: 18, background: X.card, border: `1.5px solid ${s.c}55`, transform: `scale(${Math.max(0, p)})`, opacity: Math.min(1, p * 2) }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: monoT, fontSize: 15, color: X.dim }}>
                      <span>{s.k}</span>
                      <span style={{ color: s.c, fontWeight: 700 }}>{s.badge}</span>
                    </div>
                    <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 26, color: X.white, marginTop: 10 }}>{s.v}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PHASE 1: USER JOURNEYS FLOW (youtube.com real discovered route paths!) */}
        {phase === 1 && (
          <div style={{ width: 920, display: "flex", flexDirection: "column", alignItems: "center", gap: 28, marginTop: 20 }}>
            <GlitchT text="USER JOURNEYS" size={78} bursts={[[journeyAt, journeyAt + 5]]} base={0.08} />
            <div style={{ fontFamily: monoT, fontSize: 24, color: X.dim }}>INFERRED NAVIGATION FLOWS · youtube.com</div>
            <div style={{ width: 880, display: "flex", flexDirection: "column", gap: 22, marginTop: 10 }}>
              {[
                { step: "01", path: "youtube.com/", tag: "ENTRY ROOT", c: X.laser, at: journeyAt + 2 },
                { step: "02", path: "/creators", tag: "CREATOR HUB", c: X.purple, at: journeyAt + 9 },
                { step: "03", path: "/about/press", tag: "MEDIA & NEWS", c: X.indigo, at: journeyAt + 16 },
                { step: "04", path: "developers.google.com", tag: "EXTERNAL API", c: X.green, at: journeyAt + 23 },
              ].map((st, idx) => {
                const p = tLerp(f, st.at, st.at + 10, 0, 1, tBackOut);
                return (
                  <div key={st.step} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: "100%", padding: "26px 32px", borderRadius: 20, background: X.card, border: `2px solid ${st.c}77`, boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 30px ${st.c}22`, display: "flex", alignItems: "center", justifyContent: "space-between", transform: `scale(${Math.max(0, p)})`, opacity: Math.min(1, p * 2) }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                        <span style={{ fontFamily: monoT, fontWeight: 700, fontSize: 32, color: st.c }}>{st.step}</span>
                        <span style={{ fontFamily: monoT, fontWeight: 700, fontSize: 34, color: X.white }}>{st.path}</span>
                      </div>
                      <span style={{ fontFamily: monoT, fontSize: 18, fontWeight: 700, color: st.c, padding: "6px 14px", borderRadius: 8, background: `${st.c}18` }}>{st.tag}</span>
                    </div>
                    {idx < 3 && <div style={{ width: 4, height: 24, background: `linear-gradient(180deg, ${st.c}, ${X.laser})`, opacity: p }} />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PHASE 2: LIVE YOUTUBE HEALTH SCORES WITH WRAPPING ODOMETER + RADIAL GAUGES + RULE PROOF */}
        {phase === 2 && (
          <div style={{ width: 920, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <div style={{ fontFamily: monoT, fontSize: 24, color: X.cyan, letterSpacing: "0.22em" }}>
              WEBSITE HEALTH · youtube.com
            </div>

            {/* 2×2 Animated Radial Ring + Wrapping Odometer Score Grid */}
            <div style={{ width: 920, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {SCORES.map((sc) => {
                const p = tLerp(f, sc.at, sc.at + 12, 0, 1, tBackOut);
                const sweep = tLerp(f, sc.at, sc.at + 28, 0, sc.val / 100);
                const r = 64, circ = 2 * Math.PI * r;
                return (
                  <div
                    key={sc.label}
                    style={{
                      padding: "22px 26px",
                      borderRadius: 24,
                      background: X.card,
                      border: `1.5px solid ${sc.c}55`,
                      boxShadow: `0 18px 45px rgba(0,0,0,0.55), 0 0 30px ${sc.c}18`,
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                      transform: `scale(${Math.max(0, p)})`,
                      opacity: Math.min(1, p * 2),
                    }}
                  >
                    <div style={{ position: "relative", width: 152, height: 152, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="152" height="152" viewBox="0 0 152 152" style={{ position: "absolute", transform: "rotate(-90deg)" }}>
                        <circle cx="76" cy="76" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="11" />
                        <circle cx="76" cy="76" r={r} fill="none" stroke={sc.c} strokeWidth="11" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - sweep)} style={{ filter: `drop-shadow(0 0 8px ${sc.c})` }} />
                      </svg>
                      <Odometer value={sc.val} at={sc.at} dur={28} size={52} color={sc.c} spins={1} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 22, color: X.white }}>{sc.label}</div>
                      <div style={{ fontFamily: monoT, fontSize: 18, color: sc.c }}>WHY? → RULE PROOF</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Real Rule-by-Rule Proof Card (slides up at 27.0s) */}
            {f >= proofAt - 4 && (
              <div
                style={{
                  width: 920,
                  marginTop: 6,
                  padding: "24px 28px",
                  borderRadius: 24,
                  background: "#0B101B",
                  border: `2px solid ${X.laser}66`,
                  boxShadow: `0 25px 70px rgba(0,0,0,0.7), 0 0 40px rgba(0,240,255,0.16)`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  transform: `translateY(${(1 - tLerp(f, proofAt, proofAt + 12, 0, 1)) * 80}px)`,
                  opacity: tLerp(f, proofAt, proofAt + 10, 0, 1),
                }}
              >
                <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 20, color: X.laser, letterSpacing: "0.18em" }}>
                  ▸ REAL RULE-BY-RULE FINDINGS (youtube.com)
                </div>
                {[
                  { sev: "HIGH", c: X.red, txt: "Eliminate Render-Blocking Scripts in <head> (5 affected)" },
                  { sev: "HIGH", c: X.red, txt: "Fix Broken Internal Links — 4xx/5xx Responses (5 affected)" },
                  { sev: "MED", c: X.amber, txt: "Ensure Every Page Has Exactly One H1 Tag (1 affected)" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 12, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <span style={{ fontFamily: monoT, fontWeight: 700, fontSize: 17, color: "#07090F", background: item.c, padding: "4px 10px", borderRadius: 6 }}>{item.sev}</span>
                    <span style={{ fontFamily: groteskT, fontWeight: 600, fontSize: 24, color: X.white }}>{item.txt}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </AbsoluteFill>
      <LaserFlash at={journeyAt} color={X.purple} max={0.3} />
      <LaserFlash at={scoresAt} color={X.green} max={0.3} />
    </CamT>
  );
};

// ───────────────────── 6. SIDE-BY-SIDE COMPARE (0:29.4 – 0:35.6) ─────────────────────
// "Want to go even deeper? Compare any two websites side by side, and spot every difference instantly."
// Pure animated TRACE Compare UI (youtube.com vs vimeo.com — ZERO lumen.example!)
export const CompareT: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cmpAt = tcue("compare", 30.85);
  const diffAt = tcue("compare", 33.40);

  const BARS = [
    { label: "STRUCTURE", a: 50, b: 84, at: cmpAt + 4 },
    { label: "SEO SIGNALS", a: 58, b: 88, at: cmpAt + 12 },
    { label: "ACCESSIBILITY", a: 90, b: 82, at: cmpAt + 20 },
    { label: "PERFORMANCE", a: 40, b: 76, at: cmpAt + 28 },
    { label: "CONTENT", a: 55, b: 81, at: cmpAt + 36 },
  ];

  return (
    <CamT dur={dur} enter="whipL" exit="zoomOut" push={[1, 1.04]}>
      <XRayBg accent={X.indigo} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 165, flexDirection: "column", gap: 26 }}>
        <SlideReveal at={2}>
          <div style={{ fontFamily: monoT, fontSize: 26, color: X.indigo, letterSpacing: "0.28em" }}>TRACE // COMPARE MODE</div>
        </SlideReveal>
        <div style={{ width: 940 }}>
          <GlitchT text="SIDE BY SIDE" size={96} bursts={[[cmpAt, cmpAt + 5]]} base={0.08} />
        </div>

        {/* Site A vs Site B Header Pill */}
        <div style={{ width: 920, display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 20, marginTop: 12 }}>
          <div style={{ padding: "24px 26px", borderRadius: 20, background: X.card, border: `2px solid ${X.laser}`, textAlign: "center", transform: `translateX(${(1 - tLerp(f, cmpAt - 4, cmpAt + 10, 0, 1)) * -200}px)` }}>
            <div style={{ fontFamily: monoT, fontSize: 16, color: X.laser, letterSpacing: "0.18em" }}>SITE A</div>
            <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 34, color: X.white, marginTop: 6 }}>youtube.com</div>
          </div>
          <div style={{ fontFamily: displayT, fontWeight: 900, fontSize: 44, color: X.dim }}>VS</div>
          <div style={{ padding: "24px 26px", borderRadius: 20, background: X.card, border: `2px solid ${X.purple}`, textAlign: "center", transform: `translateX(${(1 - tLerp(f, cmpAt - 4, cmpAt + 10, 0, 1)) * 200}px)` }}>
            <div style={{ fontFamily: monoT, fontSize: 16, color: X.purple, letterSpacing: "0.18em" }}>SITE B</div>
            <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 34, color: X.white, marginTop: 6 }}>vimeo.com</div>
          </div>
        </div>

        {/* Animated Symmetrical Diff Bar Chart with Wrapping Odometers */}
        <div style={{ width: 920, padding: "32px 30px", borderRadius: 26, background: "#0B0F1A", border: `1.5px solid ${X.border}`, boxShadow: "0 30px 90px rgba(0,0,0,0.7)", display: "flex", flexDirection: "column", gap: 28 }}>
          {BARS.map((row) => {
            const pA = tLerp(f, row.at, row.at + 24, 0, row.a);
            const pB = tLerp(f, row.at, row.at + 24, 0, row.b);
            const diff = row.b - row.a;
            return (
              <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: monoT }}>
                  <Odometer value={row.a} at={row.at} dur={24} size={36} color={X.laser} spins={1} />
                  <span style={{ fontSize: 20, color: X.dim, letterSpacing: "0.16em", fontWeight: 700 }}>{row.label}</span>
                  <Odometer value={row.b} at={row.at} dur={24} size={36} color={X.purple} spins={1} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 100px 1fr", alignItems: "center", gap: 14 }}>
                  {/* Left bar grows right-to-left */}
                  <div style={{ height: 18, borderRadius: 9, background: "rgba(255,255,255,0.06)", display: "flex", justifyContent: "flex-end", overflow: "hidden" }}>
                    <div style={{ width: `${pA}%`, height: "100%", borderRadius: 9, background: `linear-gradient(270deg, ${X.laser}, ${X.cyan})`, boxShadow: `0 0 16px ${X.laser}88` }} />
                  </div>
                  {/* Diff pill */}
                  <div style={{ textAlign: "center", fontFamily: monoT, fontWeight: 700, fontSize: 18, color: diff > 0 ? X.purple : X.laser, opacity: tLerp(f, row.at + 14, row.at + 22, 0, 1) }}>
                    {diff > 0 ? `+${diff}` : `${diff}`}
                  </div>
                  {/* Right bar grows left-to-right */}
                  <div style={{ height: 18, borderRadius: 9, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                    <div style={{ width: `${pB}%`, height: "100%", borderRadius: 9, background: `linear-gradient(90deg, ${X.purple}, ${X.indigo})`, boxShadow: `0 0 16px ${X.purple}88` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 8, transform: `scale(${Math.max(0, tLerp(f, diffAt, diffAt + 12, 0, 1, tBackOut))})` }}>
          <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 28, color: "#07090F", background: X.laser, padding: "14px 34px", borderRadius: 14, boxShadow: `0 0 36px ${X.laser}66` }}>
            ⚡ SPOT EVERY DIFFERENCE INSTANTLY
          </div>
        </div>
      </AbsoluteFill>
    </CamT>
  );
};

// ───────────────────── 7. ZERO FRICTION / 100% FREE (0:35.6 – 0:40.4) ─────────────────────
// "No login. No extensions. 100% free right in your browser."
export const FreeT: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const r1 = tcue("free", 35.69);
  const r2 = tcue("free", 36.52);
  const r3 = tcue("free", 37.69);

  return (
    <CamT dur={dur} enter="laserWipe" exit="whipUp" push={[1, 1.05]}>
      <XRayBg accent={X.green} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 36, paddingBottom: 120 }}>
        {[
          { txt: "NO LOGIN", at: r1, dir: -1, c: X.cyan },
          { txt: "NO EXTENSIONS", at: r2, dir: 1, c: X.indigo },
        ].map((item) => {
          const p = tLerp(f, item.at, item.at + 11, 0, 1, tBackOut);
          return (
            <div
              key={item.txt}
              style={{
                width: 880,
                padding: "34px 44px",
                borderRadius: 24,
                background: X.card,
                border: `2px solid ${item.c}77`,
                boxShadow: `0 24px 60px rgba(0,0,0,0.6), 0 0 36px ${item.c}22`,
                display: "flex",
                alignItems: "center",
                gap: 28,
                transform: `translateX(${(1 - p) * item.dir * 320}px) scale(${0.8 + 0.2 * p})`,
                opacity: Math.min(1, p * 2),
              }}
            >
              <div style={{ width: 68, height: 68, borderRadius: 16, background: `${item.c}22`, border: `2px solid ${item.c}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: monoT, fontWeight: 700, fontSize: 38, color: item.c }}>
                ✕
              </div>
              <div style={{ fontFamily: displayT, fontWeight: 900, fontSize: 54, color: X.white }}>{item.txt}</div>
            </div>
          );
        })}

        {/* Giant 100% Odometer FREE card */}
        {f >= r3 - 2 && (
          <div
            style={{
              width: 880,
              marginTop: 22,
              padding: "46px 40px",
              borderRadius: 32,
              background: "linear-gradient(135deg, rgba(0,240,255,0.16), rgba(34,197,94,0.16))",
              border: `2.5px solid ${X.laser}`,
              boxShadow: `0 30px 90px rgba(0,0,0,0.65), 0 0 70px rgba(0,240,255,0.28)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              transform: `scale(${Math.max(0, tLerp(f, r3, r3 + 12, 0, 1, tBackOut))})`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Odometer value={100} at={r3} dur={26} size={136} color={X.laser} suffix="%" spins={1} />
              <span style={{ fontFamily: displayT, fontWeight: 900, fontSize: 108, color: X.white }}>FREE</span>
            </div>
            <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 28, color: X.green, letterSpacing: "0.22em" }}>
              RIGHT IN YOUR BROWSER
            </div>
          </div>
        )}
      </AbsoluteFill>
      <LaserFlash at={r3} color={X.laser} max={0.45} />
    </CamT>
  );
};

// ───────────────────── 8. LASER CTA END CARD (0:40.4 – 0:47.0) ─────────────────────
// "X-ray any website right now... at tracewebsite.vercel.app!"
export const CTAT: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const urlAt = tcue("cta", 42.55);
  const urlP = tLerp(f, urlAt, urlAt + 14, 0, 1, tBackOut);
  const pulse = f >= urlAt + 14 ? 1 + 0.035 * Math.sin((f - urlAt) * 0.28) : 1;
  const sweepX = interpolate(f, [urlAt, dur], [-200, 1200], tClamp);

  return (
    <CamT dur={dur} enter="whipUp" exit="fade" push={[1, 1.04]}>
      <XRayBg accent={X.laser} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 36, paddingBottom: 140 }}>
        {/* Radar glow rings */}
        <svg width="780" height="780" viewBox="0 0 780 780" style={{ position: "absolute", top: 470, opacity: 0.32 }}>
          <circle cx="390" cy="390" r="340" fill="none" stroke={X.laser} strokeWidth="2" strokeDasharray="10 14" transform={`rotate(${f * 0.8} 390 390)`} />
          <circle cx="390" cy="390" r="240" fill="none" stroke={X.indigo} strokeWidth="1.5" transform={`rotate(${-f * 1.2} 390 390)`} />
        </svg>

        <SlideReveal at={2}>
          <div style={{ fontFamily: monoT, fontWeight: 700, fontSize: 28, color: X.laser, letterSpacing: "0.3em" }}>
            TRACE // LIVE NOW
          </div>
        </SlideReveal>

        <div style={{ textAlign: "center", width: 940 }}>
          <GlitchT text="X-RAY ANY" size={114} bursts={[[6, 12], [urlAt, urlAt + 4]]} base={0.08} />
          <GlitchT text="WEBSITE" size={114} color={X.laser} bursts={[[12, 16]]} base={0.08} />
        </div>

        {/* Glowing URL CTA Pill */}
        <div style={{ marginTop: 22, transform: `scale(${Math.max(0, urlP) * pulse})` }}>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              background: `linear-gradient(135deg, ${X.laser}, ${X.cyan} 60%, ${X.indigo})`,
              padding: "34px 52px",
              borderRadius: 24,
              boxShadow: `0 0 65px rgba(0,240,255,0.5), 0 24px 60px rgba(0,0,0,0.7)`,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span style={{ fontFamily: monoT, fontWeight: 700, fontSize: 46, color: "#07090F", letterSpacing: "-0.02em" }}>
              tracewebsite.vercel.app
            </span>
            <span style={{ fontSize: 44, fontWeight: 900, color: "#07090F" }}>↗</span>
            {/* Diagonal light sheen sweep */}
            <div style={{ position: "absolute", top: -40, bottom: -40, left: sweepX, width: 90, background: "rgba(255,255,255,0.55)", transform: "skewX(-24deg)", filter: "blur(10px)" }} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, marginTop: 12, opacity: tLerp(f, urlAt + 10, urlAt + 22, 0, 1) }}>
          {["MAP", "TECH STACK", "AUDIT", "COMPARE"].map((tag) => (
            <div key={tag} style={{ fontFamily: monoT, fontWeight: 700, fontSize: 20, color: X.white, padding: "10px 18px", borderRadius: 10, background: "rgba(18,24,38,0.88)", border: `1px solid ${X.cyan}55` }}>
              {tag}
            </div>
          ))}
        </div>
      </AbsoluteFill>
      <LaserFlash at={urlAt} color={X.laser} max={0.5} />
    </CamT>
  );
};
