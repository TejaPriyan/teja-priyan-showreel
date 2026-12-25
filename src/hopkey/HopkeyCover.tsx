import React from "react";
import { AbsoluteFill, random } from "remotion";
import { HK, monoH, sansH } from "./theme";
import { HopkeyBg, HopkeyIcon, TicketCard } from "./kit";

const CODE = ["K", "7", "M", "-", "2", "Q", "X"];
const QR_N = 15;

function isCorner(r: number, c: number): boolean {
  const inBox = (r0: number, c0: number) => r >= r0 && r < r0 + 5 && c >= c0 && c < c0 + 5;
  return inBox(0, 0) || inBox(0, QR_N - 5) || inBox(QR_N - 5, 0);
}

function cornerDark(r: number, c: number): boolean {
  const local = (r0: number, c0: number) => {
    const dr = r - r0;
    const dc = c - c0;
    if (dr < 0 || dr >= 5 || dc < 0 || dc >= 5) return null;
    if (dr === 0 || dr === 4 || dc === 0 || dc === 4) return true;
    if (dr === 2 && dc === 2) return true;
    return false;
  };
  return local(0, 0) ?? local(0, QR_N - 5) ?? local(QR_N - 5, 0) ?? false;
}

export const HopkeyCover: React.FC = () => (
  <AbsoluteFill style={{ background: HK.bg, overflow: "hidden" }}>
    <HopkeyBg accent={HK.cobalt} />

    {/* Dramatic cobalt + marigold spotlight */}
    <AbsoluteFill
      style={{
        background: `
          radial-gradient(880px 680px at 50% 34%, rgba(47,77,245,0.34), transparent 68%),
          radial-gradient(760px 600px at 50% 68%, rgba(255,205,74,0.18), transparent 72%)
        `,
      }}
    />
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at center, transparent 52%, rgba(5,8,24,0.78) 100%)",
        pointerEvents: "none",
      }}
    />

    {/* TOP BAR (9:16 header) */}
    <div
      style={{
        position: "absolute",
        top: 86,
        left: 56,
        right: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <HopkeyIcon size={54} glow={false} />
        <span style={{ fontFamily: sansH, fontWeight: 800, fontSize: 38, color: HK.ink, letterSpacing: "-0.03em" }}>
          HOPKEY
        </span>
      </div>
      <div
        style={{
          padding: "11px 24px",
          borderRadius: 999,
          background: `${HK.cobalt}33`,
          border: `2.5px solid ${HK.brand}`,
          fontFamily: monoH,
          fontWeight: 800,
          fontSize: 21,
          color: HK.gold,
          letterSpacing: "0.1em",
        }}
      >
        P2P · AES-256 · OFFLINE QR
      </div>
    </div>

    {/* MAIN SAFE-ZONE HERO STACK (centered for both 9:16 Reels and 4:5 / 1:1 grid crops) */}
    <div
      style={{
        position: "absolute",
        top: 245,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Massive 2-Line Headline */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: sansH,
            fontWeight: 800,
            fontSize: 108,
            lineHeight: 0.96,
            color: HK.ink,
            letterSpacing: "-0.04em",
            textShadow: "0 12px 38px rgba(0,0,0,0.65)",
          }}
        >
          SEND ANYTHING
        </div>
        <div
          style={{
            fontFamily: sansH,
            fontWeight: 800,
            fontSize: 118,
            lineHeight: 1.0,
            color: HK.gold,
            letterSpacing: "-0.04em",
            textShadow: "0 12px 44px rgba(255,205,74,0.38)",
          }}
        >
          ANYWHERE.
        </div>
      </div>

      <div
        style={{
          marginTop: 18,
          fontFamily: sansH,
          fontWeight: 700,
          fontSize: 34,
          color: HK.muted,
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        Even across countries — or in <span style={{ color: HK.ink }}>airplane mode.</span>
      </div>

      {/* HERO TICKET 1: SIGNATURE MARIGOLD BOARDING PASS */}
      <TicketCard variant="gold" notchPct={70} width={968} style={{ padding: "32px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 23, letterSpacing: "0.12em" }}>
            ⚡ 4× PARALLEL WEBRTC TICKET
          </span>
          <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 22, opacity: 0.82 }}>
            UP TO 2 GB
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 16, margin: "8px 0 24px" }}>
          {CODE.map((ch, i) => {
            const sep = ch === "-";
            return (
              <div
                key={i}
                style={{
                  fontFamily: monoH,
                  fontWeight: 800,
                  fontSize: sep ? 78 : 112,
                  lineHeight: 1.04,
                  minWidth: sep ? 42 : 94,
                  textAlign: "center",
                  borderBottom: sep ? "none" : `8px solid ${HK.goldInk}`,
                  opacity: sep ? 0.55 : 1,
                }}
              >
                {ch}
              </div>
            );
          })}
        </div>

        <div
          style={{
            borderTop: "3.5px dashed rgba(43,31,0,0.36)",
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 24 }}>
            MUMBAI ━━✈━━ NEW YORK
          </span>
          <span
            style={{
              padding: "10px 24px",
              borderRadius: 999,
              background: HK.surface,
              color: HK.ink,
              border: `3px solid ${HK.ink}`,
              fontFamily: monoH,
              fontWeight: 800,
              fontSize: 23,
              boxShadow: `0 4px 0 ${HK.ink}`,
            }}
          >
            48.6 MB/s ⚡
          </span>
        </div>
      </TicketCard>

      {/* HERO CARD 2: DARK DUAL-FEATURE SHOWCASE (ENCRYPTED BURN LINK + OFFLINE QR) */}
      <div style={{ marginTop: 30, width: 968, display: "grid", gridTemplateColumns: "1.18fr 0.82fr", gap: 22 }}>
        {/* Left: AES-256 Encrypted Link */}
        <div
          style={{
            padding: "30px 30px",
            borderRadius: 30,
            background: HK.surface,
            border: `3.5px solid ${HK.brand}`,
            boxShadow: `0 10px 0 ${HK.ink}, 0 22px 50px rgba(0,0,0,0.5)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 21, color: HK.brand }}>
              🔒 ENCRYPTED LINK
            </span>
            <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 19, color: HK.err }}>
              🔥 BURNS 24H
            </span>
          </div>

          <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 40, color: HK.ink, lineHeight: 1.06 }}>
            Cross-Timezone Vault
          </div>

          <div
            style={{
              padding: "16px 18px",
              borderRadius: 16,
              background: HK.bg,
              border: `2.5px solid ${HK.line}`,
              fontFamily: monoH,
              fontWeight: 800,
              fontSize: 22,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <span style={{ color: HK.ink }}>hopkey.vercel.app/d/YRK6Y6KH</span>
            <span
              style={{
                alignSelf: "flex-start",
                background: HK.gold,
                color: HK.goldInk,
                padding: "5px 14px",
                borderRadius: 10,
                fontSize: 23,
              }}
            >
              #a9F3kQ9xLm2P
            </span>
          </div>

          <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 19, color: HK.ok }}>
            AES-256-GCM · #KEY STAYS ON-DEVICE
          </div>
        </div>

        {/* Right: Offline Airplane-Mode Fountain QR */}
        <div
          style={{
            padding: "28px 26px",
            borderRadius: 30,
            background: HK.surface,
            border: `3.5px solid ${HK.ok}`,
            boxShadow: `0 10px 0 ${HK.ink}, 0 22px 50px rgba(0,0,0,0.5)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 21, color: HK.ok }}>
            ✈ OFFLINE QR STREAM
          </span>

          <div
            style={{
              width: 228,
              height: 228,
              padding: 14,
              borderRadius: 20,
              background: "#FFFFFF",
              border: `3.5px solid ${HK.ink}`,
              boxShadow: `0 0 34px rgba(79,209,165,0.35)`,
              boxSizing: "border-box",
            }}
          >
            <svg width="193" height="193" viewBox={`0 0 ${QR_N} ${QR_N}`} shapeRendering="crispEdges">
              {Array.from({ length: QR_N * QR_N }, (_, idx) => {
                const r = Math.floor(idx / QR_N);
                const c = idx % QR_N;
                const dark = isCorner(r, c) ? cornerDark(r, c) : random(`covqr-${r}-${c}`) > 0.45;
                if (!dark) return null;
                return <rect key={idx} x={c} y={r} width={1} height={1} fill="#0C1230" />;
              })}
            </svg>
          </div>

          <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 20, color: HK.ink }}>
            64 / 64 BLOCKS ✓
          </div>
        </div>
      </div>

      {/* 3 BOLD MODE SPEC PILLS */}
      <div style={{ marginTop: 28, width: 968, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
        {[
          { val: "4× LANES", lbl: "GLOBAL RELAY", col: HK.brand },
          { val: "AES-256", lbl: "BURN-ON-READ", col: HK.gold },
          { val: "✈ 0 NET", lbl: "FOUNTAIN QR", col: HK.ok },
        ].map((st) => (
          <div
            key={st.lbl}
            style={{
              padding: "20px 14px",
              borderRadius: 24,
              background: HK.surface,
              border: `3px solid ${st.col}`,
              boxShadow: `0 7px 0 ${HK.bgDeep}`,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 34, color: st.col, lineHeight: 1.05 }}>{st.val}</div>
            <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 19, color: HK.muted, marginTop: 6 }}>{st.lbl}</div>
          </div>
        ))}
      </div>
    </div>

    {/* BOTTOM 9:16 CTA FOOTER */}
    <div
      style={{
        position: "absolute",
        bottom: 92,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div
        style={{
          padding: "24px 56px",
          borderRadius: 999,
          background: `linear-gradient(135deg, ${HK.goldBright} 0%, ${HK.gold} 62%, #F5B418 100%)`,
          border: `4px solid ${HK.ink}`,
          boxShadow: `0 10px 0 ${HK.ink}, 0 0 60px rgba(255,205,74,0.42)`,
          fontFamily: monoH,
          fontWeight: 800,
          fontSize: 40,
          color: HK.goldInk,
        }}
      >
        hopkey.vercel.app ↗
      </div>
      <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 22, color: HK.muted, letterSpacing: "0.22em" }}>
        HOP IT ACROSS.
      </div>
    </div>
  </AbsoluteFill>
);
