import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HK, HT, hcue, monoH, sansH } from "./theme";
import {
  HopCam,
  HopProgress,
  HopkeyIcon,
  OdometerH,
  SegmentedPill,
  SlideUpH,
  SuccessMarkH,
  TicketCard,
  hBackOut,
  hClamp,
  hExpoOut,
  hLerp,
} from "./kit";

// =========================================================================
// 1. HOOK (0.00s – 4.32s): Cluttered pain bubbles filling full 9:16 -> Golden Key shatter
// =========================================================================
const PAIN_CARDS = [
  { icon: "📧", app: "Email to Myself", err: "Attachment limit: 25 MB exceeded", badge: "FAILED", y: 530, rot: -2.8, delay: 4 },
  { icon: "💬", app: "Saved Messages", err: "4K video compressed down to 720p", badge: "RUINED", y: 805, rot: 2.4, delay: 14 },
  { icon: "☁️", app: "Cloud Drive Link", err: "Uploading 14% · Request access", badge: "STUCK", y: 1080, rot: -2.0, delay: 24 },
];

export const HookH: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = HT.hook[1];
  const cutAt = hcue("hook", 2.15);

  const keyT = interpolate(f, [cutAt, cutAt + 22], [0, 1], { ...hClamp, easing: hExpoOut });
  const keyX = interpolate(keyT, [0, 1], [-260, 1300]);
  const keyY = interpolate(keyT, [0, 1], [1480, 340]);
  const shatter = interpolate(f, [cutAt + 6, cutAt + 24], [0, 1], { ...hClamp, easing: hExpoOut });

  return (
    <HopCam dur={dur} enter="none" exit="zoomOut" push={[1, 1.045]}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 185 }}>
        {/* Giant 2-Line Hook Headline */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 44px", gap: 6 }}>
          <SlideUpH at={2} dur={14} style={{ display: "block" }}>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 90, lineHeight: 1.02, color: HK.ink, letterSpacing: "-0.03em" }}>
              Still messaging
            </div>
          </SlideUpH>
          <SlideUpH at={10} dur={14} style={{ display: "block" }}>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 90, lineHeight: 1.02, color: HK.gold, letterSpacing: "-0.03em" }}>
              files to yourself?
            </div>
          </SlideUpH>
        </div>

        {/* Big Bold Pain Cards filling middle vertical canvas */}
        {PAIN_CARDS.map((c, i) => {
          const pop = spring({ frame: Math.max(0, f - c.delay), fps, config: { damping: 13, stiffness: 190 } });
          const dir = i % 2 === 0 ? -1 : 1;
          const flyX = shatter * dir * (660 + i * 110);
          const flyY = shatter * (i - 1) * 280;
          const flyRot = c.rot + shatter * dir * 32;
          const op = Math.min(1, pop * 1.4) * (1 - shatter * 0.96);
          return (
            <div
              key={c.app}
              style={{
                position: "absolute",
                top: c.y,
                width: 960,
                padding: "36px 38px",
                borderRadius: 30,
                background: HK.surface,
                border: `3.5px solid ${HK.err}`,
                boxShadow: `0 10px 0 ${HK.bgDeep}, 0 24px 54px rgba(0,0,0,0.58)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                opacity: op,
                transform: `translate3d(${flyX}px, ${flyY}px, 0) scale(${0.8 + 0.2 * pop}) rotate(${flyRot}deg)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <div style={{ width: 88, height: 88, borderRadius: 24, background: HK.surface2, display: "grid", placeItems: "center", fontSize: 48 }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 40, color: HK.ink }}>{c.app}</div>
                  <div style={{ fontFamily: monoH, fontSize: 25, color: HK.muted, marginTop: 6 }}>{c.err}</div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: monoH,
                  fontWeight: 800,
                  fontSize: 22,
                  color: HK.err,
                  border: `2.5px solid ${HK.err}`,
                  borderRadius: 999,
                  padding: "10px 22px",
                  letterSpacing: "0.08em",
                  flexShrink: 0,
                }}
              >
                {c.badge}
              </div>
            </div>
          );
        })}

        {/* Bottom Anchor Strip (visible before shatter, fades out smoothly on shatter) */}
        <div
          style={{
            position: "absolute",
            bottom: 185,
            width: 960,
            padding: "28px 36px",
            borderRadius: 28,
            background: HK.surface2,
            border: `3px dashed ${HK.line}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: hLerp(f, 20, 34, 0, 1) * (1 - shatter),
          }}
        >
          <span style={{ fontFamily: monoH, fontWeight: 700, fontSize: 25, color: HK.muted }}>
            ❌ SLOW UPLOADS
          </span>
          <span style={{ fontFamily: monoH, fontWeight: 700, fontSize: 25, color: HK.muted }}>
            ❌ SIZE CAPS
          </span>
          <span style={{ fontFamily: monoH, fontWeight: 700, fontSize: 25, color: HK.muted }}>
            ❌ COMPRESSION
          </span>
        </div>

        {/* Revealed Bold Punchline + 3-Device Visual after shatter */}
        {f >= cutAt + 6 && (
          <div
            style={{
              position: "absolute",
              top: 640,
              width: 960,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              opacity: hLerp(f, cutAt + 8, cutAt + 20, 0, 1),
              transform: `scale(${hLerp(f, cutAt + 8, cutAt + 22, 0.84, 1, hBackOut)})`,
            }}
          >
            <div style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "14px 32px", borderRadius: 999, background: `${HK.cobalt}45`, border: `3px solid ${HK.brand}`, fontFamily: monoH, fontSize: 26, fontWeight: 800, color: HK.gold, marginBottom: 34 }}>
              ⚡ MOVE ANYTHING INSTANTLY
            </div>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 102, lineHeight: 1.0, color: HK.ink, letterSpacing: "-0.03em" }}>
              Any file.
            </div>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 102, lineHeight: 1.04, color: HK.brand, letterSpacing: "-0.03em" }}>
              Any device.
            </div>

            {/* 3-Device Hop Row filling lower canvas cleanly */}
            <div style={{ marginTop: 64, width: 960, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              {[
                { icon: "💻", label: "LAPTOP" },
                { icon: "📱", label: "PHONE" },
                { icon: "🖥", label: "DESKTOP" },
              ].map((dev, idx) => (
                <React.Fragment key={dev.label}>
                  <div
                    style={{
                      flex: 1,
                      padding: "30px 18px",
                      borderRadius: 28,
                      background: HK.surface,
                      border: `3px solid ${HK.gold}`,
                      boxShadow: `0 8px 0 ${HK.ink}`,
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: 58 }}>{dev.icon}</div>
                    <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 24, color: HK.ink, marginTop: 10 }}>
                      {dev.label}
                    </div>
                  </div>
                  {idx < 2 && (
                    <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 38, color: HK.gold }}>
                      ➔
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Sweeping Hopkey Golden Key Squircle */}
        {f >= cutAt && f <= cutAt + 26 && (
          <div
            style={{
              position: "absolute",
              left: keyX,
              top: keyY,
              transform: `translate(-50%, -50%) rotate(${interpolate(keyT, [0, 1], [-35, 25])}deg) scale(${interpolate(keyT, [0, 0.5, 1], [0.9, 1.35, 1.0])})`,
              zIndex: 12,
            }}
          >
            <HopkeyIcon size={210} keyRotate={interpolate(keyT, [0, 1], [-40, 30])} />
          </div>
        )}
      </AbsoluteFill>
    </HopCam>
  );
};

// =========================================================================
// 2. BRAND REVEAL (4.32s – 9.22s): Full-height hero Hopkey Icon + "Hop it across." + 3 Modes
// =========================================================================
const FILE_CHIPS = [
  { icon: "✎", label: "Plain Text", sub: "Instant notes", color: HK.brand },
  { icon: "🔗", label: "Safe Links", sub: "1-tap open", color: HK.gold },
  { icon: "🖼", label: "RAW Images", sub: "Zero compression", color: HK.ok },
  { icon: "📄", label: "2 GB Files", sub: "Full speed", color: HK.ink },
];

export const BrandH: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = HT.brand[1];

  const tDrop = hcue("brand", 5.63);
  const tHop = hcue("brand", 6.84);
  const tEarth = hcue("brand", 7.98);

  const iconSpring = spring({ frame: f, fps, config: { damping: 11, stiffness: 180 } });
  const keyTurn = hLerp(f, 8, 28, -55, 0, hBackOut);
  const ringR = hLerp(f, 8, 36, 100, 490);
  const ringOp = interpolate(f, [8, 16, 38], [0, 0.75, 0], hClamp);

  return (
    <HopCam dur={dur} enter="zoomIn" exit="none" push={[0.98, 1.035]}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "space-between", padding: "175px 56px 150px" }}>
        {/* Shockwave Ring behind Logo */}
        <div
          style={{
            position: "absolute",
            top: 315,
            width: ringR * 2,
            height: ringR * 2,
            borderRadius: 9999,
            border: `5px solid ${HK.gold}`,
            opacity: ringOp,
            boxShadow: `0 0 46px ${HK.gold}`,
            transform: "translateY(-50%)",
            pointerEvents: "none",
          }}
        />

        {/* Top: Exact Hopkey Icon + Brand Title */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ transform: `scale(${iconSpring})` }}>
            <HopkeyIcon size={260} keyRotate={keyTurn} />
          </div>
          <SlideUpH at={6} dur={14} style={{ display: "block", marginTop: 28 }}>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 126, lineHeight: 0.94, color: HK.ink, letterSpacing: "-0.04em" }}>
              HOPKEY
            </div>
          </SlideUpH>
        </div>

        {/* Middle: 2x2 Bold Drop-Anything Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, width: 968 }}>
          {FILE_CHIPS.map((ch, i) => {
            const p = spring({ frame: Math.max(0, f - (tDrop + i * 4)), fps, config: { damping: 12, stiffness: 210 } });
            return (
              <div
                key={ch.label}
                style={{
                  padding: "26px 28px",
                  borderRadius: 26,
                  background: HK.surface,
                  border: `3px solid ${ch.color}`,
                  boxShadow: `0 8px 0 ${HK.bgDeep}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  transform: `scale(${0.7 + 0.3 * p}) translateY(${(1 - p) * 28}px)`,
                  opacity: Math.min(1, p * 1.4),
                }}
              >
                <div style={{ width: 68, height: 68, borderRadius: 18, background: HK.surface2, display: "grid", placeItems: "center", fontSize: 36, flexShrink: 0 }}>
                  {ch.icon}
                </div>
                <div>
                  <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 34, color: HK.ink }}>{ch.label}</div>
                  <div style={{ fontFamily: monoH, fontSize: 21, color: HK.muted, marginTop: 2 }}>{ch.sub}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lower-Middle: Exact Website Hero Tagline + Global Cities */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 968 }}>
          <SlideUpH at={tHop} dur={14} style={{ display: "block" }}>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 108, lineHeight: 1.0, color: HK.gold, letterSpacing: "-0.03em", textShadow: "0 12px 40px rgba(255,205,74,0.32)" }}>
              Hop it across.
            </div>
          </SlideUpH>

          <div
            style={{
              marginTop: 28,
              width: "100%",
              padding: "20px 30px",
              borderRadius: 999,
              background: HK.surface2,
              border: `3px solid ${HK.brand}`,
              fontFamily: monoH,
              fontWeight: 800,
              fontSize: 25,
              color: HK.ink,
              letterSpacing: "0.06em",
              opacity: hLerp(f, tEarth, tEarth + 14, 0, 1),
              transform: `translateY(${hLerp(f, tEarth, tEarth + 14, 24, 0)}px)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ color: HK.gold }}>● MUMBAI</span>
            <span style={{ color: HK.brand }}>━━</span>
            <span>LONDON</span>
            <span style={{ color: HK.brand }}>━━</span>
            <span>NEW YORK</span>
            <span style={{ color: HK.brand }}>━━</span>
            <span style={{ color: HK.ok }}>TOKYO ●</span>
          </div>
        </div>

        {/* Bottom Anchor: Exact 3-Mode Segmented Pill */}
        <div
          style={{
            opacity: hLerp(f, tEarth + 6, tEarth + 22, 0, 1),
            transform: `scale(${hLerp(f, tEarth + 6, tEarth + 22, 0.88, 1, hBackOut)})`,
          }}
        >
          <SegmentedPill activeIndex={0} width={968} />
        </div>
      </AbsoluteFill>
    </HopCam>
  );
};

// =========================================================================
// 3. MODE 1: ONLINE CODE (9.22s – 21.84s) — Full-Height Ticket + 4-Lane P2P + Stats Anchor
// =========================================================================
const CODE_CHARS = ["K", "7", "M", "-", "2", "Q", "X"];
const STEP_LABELS = ["Waiting", "Connected", "Sending", "Done"];

export const OnlineH: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = HT.online[1];

  const tTicket = hcue("online", 10.34);
  const tStreams = hcue("online", 12.02);
  const tRelay = hcue("online", 16.56);
  const tDrop = hcue("online", 19.05);
  const tResume = hcue("online", 20.15);
  const tDone = hcue("online", 21.05);

  const stepActive = f < tStreams ? 0 : f < tStreams + 18 ? 1 : f < tDone ? 2 : 3;
  const isBlipped = f >= tDrop && f < tResume;
  const isResumed = f >= tResume;

  const progressPct =
    f < tStreams + 8
      ? 0
      : f < tDrop
        ? hLerp(f, tStreams + 8, tDrop, 0, 72, Easing.linear)
        : f < tResume
          ? 72
          : hLerp(f, tResume, tDone, 72, 100, hExpoOut);

  const ticketSlideUp = hLerp(f, tStreams - 4, tStreams + 18, 0, 1);

  return (
    <HopCam dur={dur} enter="ticketTear" exit="whipL" push={[1, 1.025]} tiltY={[-1.0, 1.0]}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 140 }}>
        {/* Exact 3-Mode Pill + Larger Steps Chips */}
        <SegmentedPill activeIndex={0} width={968} />

        <div style={{ display: "flex", gap: 14, marginTop: 26, width: 968, justifyContent: "space-between" }}>
          {STEP_LABELS.map((lbl, i) => {
            const done = i < stepActive || (i === 3 && f >= tDone);
            const active = i === stepActive && !(i === 3 && f >= tDone);
            const col = done ? HK.ok : active ? (isBlipped ? HK.warn : HK.brand) : HK.line;
            return (
              <div
                key={lbl}
                style={{
                  flex: 1,
                  padding: "13px 16px",
                  borderRadius: 999,
                  border: `3px solid ${col}`,
                  background: active ? `${col}24` : HK.surface,
                  fontFamily: sansH,
                  fontWeight: 800,
                  fontSize: 25,
                  color: done ? HK.ok : active ? HK.ink : HK.muted,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <span>{done ? "✓" : active ? "●" : "○"}</span>
                <span>{lbl}</span>
              </div>
            );
          })}
        </div>

        {/* Golden Boarding-Pass Ticket (starts centered in canvas, glides up cleanly as engine card opens!) */}
        <div
          style={{
            marginTop: interpolate(ticketSlideUp, [0, 1], [230, 28], hClamp),
            opacity: hLerp(f, 2, 14, 0, 1),
          }}
        >
          <TicketCard variant="gold" notchPct={69} width={968} style={{ padding: "34px 40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 24, letterSpacing: "0.12em" }}>
                YOUR LIVE TICKET
              </span>
              <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 23, opacity: 0.82 }}>
                4K_EXPORT.MP4 · 512 MB
              </span>
            </div>

            {/* Huge Underlined CodeDisplay Cells */}
            <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 16, margin: "10px 0 26px" }}>
              {CODE_CHARS.map((ch, i) => {
                const isSep = ch === "-";
                const p = spring({
                  frame: Math.max(0, f - (tTicket + i * 3)),
                  fps,
                  config: { damping: 11, stiffness: 240 },
                });
                return (
                  <div
                    key={i}
                    style={{
                      fontFamily: monoH,
                      fontWeight: 800,
                      fontSize: isSep ? 78 : 108,
                      lineHeight: 1.06,
                      minWidth: isSep ? 40 : 94,
                      textAlign: "center",
                      borderBottom: isSep ? "none" : `8px solid ${HK.goldInk}`,
                      opacity: isSep ? 0.55 * p : Math.min(1, p * 1.4),
                      transform: `scale(${0.5 + 0.5 * p}) translateY(${(1 - p) * 28}px)`,
                    }}
                  >
                    {ch}
                  </div>
                );
              })}
            </div>

            {/* Ticket Dashed Stub */}
            <div
              style={{
                borderTop: `3.5px dashed rgba(43,31,0,0.38)`,
                paddingTop: 22,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontFamily: sansH, fontWeight: 800, fontSize: 28 }}>
                {f >= tDone ? "Delivered ✓" : f >= tStreams ? "Streaming live…" : "Expires in 9:58"}
              </span>
              <div style={{ display: "flex", gap: 14 }}>
                <div style={{ padding: "12px 26px", borderRadius: 999, background: HK.surface, color: HK.ink, border: `3px solid ${HK.ink}`, fontFamily: sansH, fontWeight: 800, fontSize: 24, boxShadow: `0 4px 0 ${HK.ink}` }}>
                  Copy code
                </div>
                <div style={{ padding: "12px 26px", borderRadius: 999, background: HK.cobalt, color: "#FFFFFF", border: `3px solid ${HK.ink}`, fontFamily: sansH, fontWeight: 800, fontSize: 24, boxShadow: `0 4px 0 ${HK.ink}` }}>
                  Share link ↗
                </div>
              </div>
            </div>
          </TicketCard>
        </div>

        {/* GIANT 4-LANE PARALLEL GLOBAL WEBRTC ENGINE CARD */}
        {f >= tStreams - 4 && (
          <div
            style={{
              marginTop: 28,
              opacity: hLerp(f, tStreams - 4, tStreams + 10, 0, 1),
              transform: `translateY(${hLerp(f, tStreams - 4, tStreams + 12, 90, 0)}px)`,
            }}
          >
            <TicketCard variant="dark" notchPct={80} width={968} style={{ padding: "36px 40px" }}>
              {/* Route & Global Relay Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: monoH, fontWeight: 800, fontSize: 25, color: HK.ink }}>
                  <span style={{ color: HK.gold }}>●</span>
                  <span>MUMBAI</span>
                  <span style={{ color: HK.brand }}>━━✈━━</span>
                  <span>NEW YORK</span>
                </div>
                <div
                  style={{
                    padding: "10px 22px",
                    borderRadius: 999,
                    background: f >= tRelay ? `${HK.gold}24` : HK.surface2,
                    border: `2.5px solid ${f >= tRelay ? HK.gold : HK.brand}`,
                    fontFamily: monoH,
                    fontWeight: 800,
                    fontSize: 22,
                    color: f >= tRelay ? HK.gold : HK.brand,
                  }}
                >
                  🛡 Global Relay · 4×
                </div>
              </div>

              {/* 4 BOLD PARALLEL WEBRTC LANES */}
              <div style={{ display: "grid", gap: 16, marginBottom: 32 }}>
                {[0, 1, 2, 3].map((lane) => {
                  const laneCol = isBlipped ? HK.warn : lane % 2 === 0 ? HK.brand : HK.gold;
                  const speedMul = 13 + lane * 2.5;
                  return (
                    <div key={lane} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 22, color: HK.muted, width: 108 }}>
                        LANE 0{lane + 1}
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: 34,
                          borderRadius: 999,
                          background: HK.bg,
                          border: `2.5px solid ${isBlipped ? HK.warn : HK.line}`,
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        {[0, 1, 2, 3, 4].map((pkt) => {
                          const xPos = isBlipped
                            ? 24 + pkt * 18
                            : ((f * speedMul + pkt * 180 + lane * 47) % 860) - 90;
                          return (
                            <div
                              key={pkt}
                              style={{
                                position: "absolute",
                                left: xPos,
                                top: 4,
                                width: 92,
                                height: 22,
                                borderRadius: 999,
                                background: isBlipped
                                  ? `${HK.warn}55`
                                  : `linear-gradient(90deg, transparent, ${laneCol}, #FFFFFF)`,
                                boxShadow: isBlipped ? "none" : `0 0 18px ${laneCol}`,
                              }}
                            />
                          );
                        })}
                      </div>
                      <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 21, color: laneCol, width: 92, textAlign: "right" }}>
                        {isBlipped ? "HOLD" : "128 KB"}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Giant Wrapping Speed Odometer + Shimmer Progress */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 18 }}>
                <div>
                  <div style={{ fontFamily: monoH, fontSize: 22, fontWeight: 800, color: HK.muted, letterSpacing: "0.1em" }}>
                    LIVE THROUGHPUT
                  </div>
                  <OdometerH
                    value={isBlipped ? "00.0" : isResumed ? "52.4" : "48.6"}
                    at={isResumed ? tResume : tStreams + 8}
                    dur={isResumed ? 22 : 38}
                    size={96}
                    color={isBlipped ? HK.warn : isResumed ? HK.ok : HK.gold}
                    suffix="MB/s"
                    spins={isResumed ? 0 : 2}
                  />
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: monoH, fontSize: 56, fontWeight: 800, color: HK.ink, lineHeight: 1 }}>
                    {Math.round(progressPct)}%
                  </div>
                  <div style={{ fontFamily: monoH, fontSize: 24, fontWeight: 700, color: HK.muted, marginTop: 6 }}>
                    {Math.round((progressPct / 100) * 512)} / 512 MB
                  </div>
                </div>
              </div>

              <HopProgress pct={progressPct} color={isBlipped ? HK.warn : isResumed ? HK.ok : HK.brand} height={36} />

              {/* Bottom Auto-Resume & Verified Row */}
              <div
                style={{
                  borderTop: `3.5px dashed ${HK.line}`,
                  marginTop: 28,
                  paddingTop: 22,
                  minHeight: 78,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                {f >= tDone ? (
                  <SuccessMarkH at={tDone} label="Received & SHA-256 verified" size={64} />
                ) : isBlipped ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 14, color: HK.warn, fontFamily: sansH, fontWeight: 800, fontSize: 30 }}>
                    <span style={{ fontSize: 38 }}>⚠</span>
                    <span>Signal dropped — holding 368 MB verified…</span>
                  </div>
                ) : isResumed ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 14, color: HK.ok, fontFamily: sansH, fontWeight: 800, fontSize: 31 }}>
                    <span>✓</span>
                    <span>Auto-resumed from 4 MB checkpoint!</span>
                  </div>
                ) : (
                  <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 24, color: HK.muted }}>
                    4 MB BLOCK SHA-256 · AUTO-RESUME READY
                  </div>
                )}
              </div>
            </TicketCard>

            {/* BOTTOM TELEMETRY SPEC CARDS — Eliminates bottom dead space! */}
            <div style={{ marginTop: 26, width: 968, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
              {[
                { val: "2 GB", lbl: "MAX TRANSFER", col: HK.gold },
                { val: "4× LANES", lbl: "PARALLEL WEBRTC", col: HK.brand },
                { val: "4 MB", lbl: "AUTO-RESUME", col: HK.ok },
              ].map((st) => (
                <div
                  key={st.lbl}
                  style={{
                    padding: "22px 18px",
                    borderRadius: 24,
                    background: HK.surface,
                    border: `3px solid ${st.col}88`,
                    boxShadow: `0 7px 0 ${HK.bgDeep}`,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 38, color: st.col, lineHeight: 1.05 }}>{st.val}</div>
                  <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 19, color: HK.muted, marginTop: 8, letterSpacing: "0.08em" }}>{st.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </AbsoluteFill>
    </HopCam>
  );
};

// =========================================================================
// 4. MODE 2: ENCRYPTED LINK (21.84s – 34.04s) — Full-Height Timezones + AES Vault + Huge #Key + Burn
// =========================================================================
const URL_BASE = "hopkey.vercel.app/d/YRK6Y6KH";
const URL_FRAG = "#a9F3kQ9xLm2P";

export const DropH: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = HT.drop[1];

  const tSwitch = hcue("drop", 23.69);
  const tLock = hcue("drop", 25.29);
  const tFrag = hcue("drop", 30.02);
  const tBurn = hcue("drop", 32.40);

  const segIdx = hLerp(f, tSwitch - 4, tSwitch + 14, 0, 1, hExpoOut);
  const encPct = hLerp(f, tLock + 6, tLock + 72, 0, 100, hExpoOut);
  const fragZoom = hLerp(f, tFrag, tFrag + 22, 0, 1, hBackOut);
  const burnP = hLerp(f, tBurn, tBurn + 24, 0, 1, hExpoOut);
  const fullUrl = URL_BASE + URL_FRAG;
  const typedChars = Math.floor(hLerp(f, tLock + 40, tFrag + 8, 0, fullUrl.length, Easing.linear));

  return (
    <HopCam dur={dur} enter="whipL" exit="whipL" push={[1, 1.025]} tiltY={[1.0, -1.0]}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 140 }}>
        <SegmentedPill activeIndex={segIdx} width={968} />

        {/* Giant Headline */}
        <div style={{ marginTop: 34, textAlign: "center" }}>
          <SlideUpH at={4} dur={14} style={{ display: "block" }}>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 84, lineHeight: 1.02, color: HK.ink, letterSpacing: "-0.03em" }}>
              Across timezones.
            </div>
          </SlideUpH>
        </div>

        {/* Larger Dual Timezone Cards */}
        <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", width: 968, marginTop: 28, gap: 20 }}>
          {[
            { city: "MUMBAI · IST", time: "11:45 PM", icon: "🌙", sub: "Close laptop after upload", accent: HK.brand },
            { city: "NEW YORK · EST", time: "01:15 PM", icon: "☀️", sub: "Opens link hours later", accent: HK.gold },
          ].map((tz, i) => {
            const p = spring({ frame: Math.max(0, f - (10 + i * 10)), fps, config: { damping: 13, stiffness: 180 } });
            return (
              <div
                key={tz.city}
                style={{
                  flex: 1,
                  padding: "28px 30px",
                  borderRadius: 28,
                  background: HK.surface,
                  border: `3.5px solid ${tz.accent}`,
                  boxShadow: `0 9px 0 ${HK.bgDeep}`,
                  transform: `scale(${0.82 + 0.18 * p})`,
                  opacity: Math.min(1, p * 1.4),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 24, color: tz.accent }}>{tz.city}</span>
                  <span style={{ fontSize: 40 }}>{tz.icon}</span>
                </div>
                <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 52, color: HK.ink, marginTop: 6, lineHeight: 1.05 }}>{tz.time}</div>
                <div style={{ fontFamily: sansH, fontWeight: 600, fontSize: 25, color: HK.muted, marginTop: 8 }}>{tz.sub}</div>
              </div>
            );
          })}
        </div>

        {/* CENTER AES-256-GCM LOCAL VAULT CARD */}
        <div
          style={{
            marginTop: 28,
            opacity: hLerp(f, tLock - 6, tLock + 10, 0, 1),
            transform: `translateY(${hLerp(f, tLock - 6, tLock + 10, 50, 0)}px)`,
          }}
        >
          <TicketCard variant="dark" notchPct={74} width={968} style={{ padding: "34px 40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 68, height: 68, borderRadius: 18, background: `${HK.cobalt}44`, border: `3px solid ${HK.brand}`, display: "grid", placeItems: "center", fontSize: 36 }}>
                  🔒
                </div>
                <div>
                  <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 38, color: HK.ink }}>Local AES-256-GCM</div>
                  <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 22, color: HK.muted }}>HKD1 · 4 MB AEAD CHUNKS</div>
                </div>
              </div>
              <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 23, color: HK.ok, border: `2.5px solid ${HK.ok}`, borderRadius: 999, padding: "10px 22px" }}>
                ON-DEVICE
              </div>
            </div>

            <div
              style={{
                padding: "22px 26px",
                borderRadius: 20,
                background: HK.bg,
                border: `2.5px solid ${HK.line}`,
                fontFamily: monoH,
                fontWeight: 700,
                fontSize: 24,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 22,
              }}
            >
              <span style={{ color: HK.ink }}>📄 Master_Cut.mov</span>
              <span style={{ color: HK.gold }}>━━🔐━━▶</span>
              <span style={{ color: HK.brand }}>
                {encPct > 15 ? "9f4b·e2c8·71a0·d4f9" : "Encrypting…"}
              </span>
            </div>

            <HopProgress pct={encPct} color={HK.gold} height={32} />
          </TicketCard>
        </div>

        {/* GOLDEN ZERO-KNOWLEDGE LINK TICKET — HUGE READABLE #KEY FRAGMENT -> BURN AFTER READING */}
        {f >= tLock + 34 && (
          <div
            style={{
              marginTop: 28,
              position: "relative",
              opacity: hLerp(f, tLock + 34, tLock + 48, 0, 1),
              transform: `scale(${1 + fragZoom * 0.03 - burnP * 0.02})`,
            }}
          >
            <TicketCard
              variant={burnP > 0.35 ? "dark" : "gold"}
              notchPct={73}
              width={968}
              style={{
                padding: "34px 40px",
                borderColor: burnP > 0.35 ? HK.err : HK.ink,
                boxShadow:
                  burnP > 0.35
                    ? `0 12px 0 ${HK.err}, 0 0 80px rgba(255,143,134,0.45)`
                    : `0 12px 0 ${HK.ink}, 0 0 60px rgba(255,205,74,0.28)`,
              }}
            >
              {burnP < 0.35 ? (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                    <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 23 }}>
                      🔒 ZERO-KNOWLEDGE LINK
                    </span>
                    <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 22 }}>
                      24H · 1 DOWNLOAD
                    </span>
                  </div>

                  {/* Clean 2-part big readable URL + giant glowing marigold #KEY pill */}
                  <div
                    style={{
                      padding: "22px 26px",
                      borderRadius: 20,
                      background: "rgba(12,18,48,0.95)",
                      border: `3px solid ${HK.ink}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 30, color: HK.ink, letterSpacing: "-0.01em" }}>
                      {URL_BASE.slice(0, Math.min(typedChars, URL_BASE.length))}
                    </div>
                    {typedChars > URL_BASE.length && (
                      <div
                        style={{
                          fontFamily: monoH,
                          fontWeight: 800,
                          fontSize: 34,
                          color: HK.goldInk,
                          background: HK.gold,
                          padding: "8px 24px",
                          borderRadius: 14,
                          boxShadow: `0 0 ${18 + fragZoom * 32}px ${HK.gold}`,
                          transform: `scale(${1 + fragZoom * 0.06})`,
                        }}
                      >
                        {URL_FRAG.slice(0, typedChars - URL_BASE.length)}
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      borderTop: `3.5px dashed rgba(43,31,0,0.38)`,
                      marginTop: 22,
                      paddingTop: 18,
                      textAlign: "center",
                      fontFamily: sansH,
                      fontWeight: 800,
                      fontSize: 28,
                    }}
                  >
                    {f >= tFrag ? "🔑 #Key stays in browser — never sent to server" : "84.2 MB encrypted · Close tab safely"}
                  </div>
                </>
              ) : (
                <div style={{ textAlign: "center", padding: "24px 0" }}>
                  <div style={{ fontSize: 78, marginBottom: 10 }}>🔥</div>
                  <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 58, color: HK.err, letterSpacing: "-0.02em" }}>
                    BURNED AFTER READING
                  </div>
                  <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 26, color: HK.muted, marginTop: 12 }}>
                    DECRYPTED LOCALLY · SERVER PURGED → 404
                  </div>
                </div>
              )}
            </TicketCard>

            {burnP > 0.05 &&
              new Array(24).fill(0).map((_, i) => {
                const ex = 60 + random(`emx${i}`) * 840;
                const rise = burnP * (180 + random(`emr${i}`) * 300);
                const sz = 7 + (i % 6) * 2;
                const col = i % 2 === 0 ? HK.gold : HK.err;
                return (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: ex,
                      bottom: 20 + rise,
                      width: sz,
                      height: sz,
                      borderRadius: sz,
                      background: col,
                      boxShadow: `0 0 ${sz * 3}px ${col}`,
                      opacity: Math.max(0, 1 - burnP * 1.05),
                      pointerEvents: "none",
                    }}
                  />
                );
              })}
          </div>
        )}

        {/* BOTTOM ZERO-KNOWLEDGE SPEC ANCHOR ROW */}
        <div
          style={{
            position: "absolute",
            bottom: 130,
            width: 968,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 18,
            opacity: hLerp(f, tLock + 12, tLock + 26, 0, 1),
          }}
        >
          {[
            { val: "AES-256", lbl: "LOCAL ENCRYPT", col: HK.brand },
            { val: "#KEY", lbl: "STAYS ON-DEVICE", col: HK.gold },
            { val: "🔥 404", lbl: "AUTO-BURN", col: HK.err },
          ].map((st) => (
            <div
              key={st.lbl}
              style={{
                padding: "20px 16px",
                borderRadius: 24,
                background: HK.surface,
                border: `3px solid ${st.col}88`,
                boxShadow: `0 7px 0 ${HK.bgDeep}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 34, color: st.col, lineHeight: 1.05 }}>{st.val}</div>
              <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 19, color: HK.muted, marginTop: 6 }}>{st.lbl}</div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </HopCam>
  );
};

// =========================================================================
// 5. MODE 3: OFFLINE QR (34.04s – 43.42s) — Full-Height Stacked QR + Wide 16x4 BlockGrid!
// =========================================================================
const QR_SIZE = 21;
const GRID_N = 64;

function isFinder(r: number, c: number): boolean {
  const inBox = (r0: number, c0: number) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
  return inBox(0, 0) || inBox(0, QR_SIZE - 7) || inBox(QR_SIZE - 7, 0);
}

function finderDark(r: number, c: number): boolean {
  const local = (r0: number, c0: number) => {
    const dr = r - r0;
    const dc = c - c0;
    if (dr < 0 || dr >= 7 || dc < 0 || dc >= 7) return null;
    if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true;
    if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return true;
    return false;
  };
  return local(0, 0) ?? local(0, QR_SIZE - 7) ?? local(QR_SIZE - 7, 0) ?? false;
}

const BLOCK_ORDER = Array.from({ length: GRID_N }, (_, i) => i).sort(
  (a, b) => random(`bko${a}`) - random(`bko${b}`)
);

export const QrH: React.FC = () => {
  const f = useCurrentFrame();
  const dur = HT.qr[1];

  const tSwitch = hcue("qr", 35.39);
  const tStream = hcue("qr", 36.78);
  const tBlocks = hcue("qr", 40.73);
  const tDone = hcue("qr", 42.65);

  const segIdx = hLerp(f, 0, 14, 1, 2, hExpoOut);
  const toggleP = hLerp(f, tSwitch, tSwitch + 12, 0, 1, hBackOut);
  const dropletIdx = f < tStream ? 0 : Math.floor((f - tStream) / 4);
  const scanY = ((f * 8) % 500) + 12;

  const solvedCount =
    f < tStream + 8
      ? 0
      : Math.min(GRID_N, Math.floor(hLerp(f, tStream + 8, tDone, 0, GRID_N, Easing.bezier(0.25, 0.9, 0.35, 1))));
  const solvedSet = new Set(BLOCK_ORDER.slice(0, solvedCount));

  return (
    <HopCam dur={dur} enter="whipL" exit="zoomOut" push={[1, 1.025]}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 140 }}>
        <SegmentedPill activeIndex={segIdx} width={968} />

        {/* Big Tactile Airplane-Mode Hardware Toggle */}
        <div
          style={{
            marginTop: 30,
            width: 968,
            padding: "26px 36px",
            borderRadius: 30,
            background: toggleP > 0.5 ? `linear-gradient(90deg, ${HK.surface}, ${HK.cobalt}55)` : HK.surface,
            border: `3.5px solid ${toggleP > 0.5 ? HK.gold : HK.line}`,
            boxShadow: `0 10px 0 ${HK.bgDeep}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 24,
                background: toggleP > 0.5 ? HK.gold : HK.surface2,
                color: toggleP > 0.5 ? HK.goldInk : HK.muted,
                display: "grid",
                placeItems: "center",
                fontSize: 44,
                boxShadow: toggleP > 0.5 ? `0 0 32px ${HK.gold}88` : "none",
              }}
            >
              ✈
            </div>
            <div>
              <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 44, color: HK.ink }}>Airplane Mode</div>
              <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 22, color: toggleP > 0.5 ? HK.gold : HK.muted, letterSpacing: "0.06em" }}>
                {toggleP > 0.5 ? "ZERO WI-FI · ZERO CELLULAR · 100% OFFLINE" : "DISCONNECTING NETWORK…"}
              </div>
            </div>
          </div>

          <div
            style={{
              width: 132,
              height: 70,
              borderRadius: 999,
              background: toggleP > 0.5 ? HK.gold : HK.surface2,
              border: `3.5px solid ${HK.ink}`,
              padding: 6,
              boxSizing: "border-box",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 999,
                background: toggleP > 0.5 ? HK.bg : HK.muted,
                transform: `translateX(${toggleP * 61}px)`,
              }}
            />
          </div>
        </div>

        {/* TOP CARD: GIANT 490x490 ANIMATED FOUNTAIN QR STREAM + LIVE TELEMETRY */}
        <div
          style={{
            marginTop: 28,
            opacity: hLerp(f, tStream - 8, tStream + 8, 0, 1),
            transform: `scale(${hLerp(f, tStream - 8, tStream + 10, 0.9, 1, hBackOut)})`,
          }}
        >
          <TicketCard variant="dark" notchPct={50} width={968} style={{ padding: "32px 38px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 36 }}>
              {/* Giant Crisp 21x21 High-Contrast QR Matrix */}
              <div
                style={{
                  position: "relative",
                  width: 490,
                  height: 490,
                  padding: 24,
                  borderRadius: 28,
                  background: "#FFFFFF",
                  border: `4.5px solid ${HK.ink}`,
                  boxShadow: `0 0 54px rgba(47,77,245,0.5)`,
                  boxSizing: "border-box",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <svg width="434" height="434" viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} shapeRendering="crispEdges">
                  {Array.from({ length: QR_SIZE * QR_SIZE }, (_, idx) => {
                    const r = Math.floor(idx / QR_SIZE);
                    const c = idx % QR_SIZE;
                    const dark = isFinder(r, c)
                      ? finderDark(r, c)
                      : random(`qr-${dropletIdx}-${r}-${c}`) > 0.46;
                    if (!dark) return null;
                    return <rect key={idx} x={c} y={r} width={1} height={1} fill="#0C1230" />;
                  })}
                </svg>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: scanY,
                    height: 8,
                    background: `linear-gradient(90deg, transparent, ${HK.cobalt}, ${HK.gold}, ${HK.cobalt}, transparent)`,
                    boxShadow: `0 0 28px ${HK.cobalt}`,
                  }}
                />
              </div>

              {/* Right Vertical Fountain Telemetry Stack */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
                <div>
                  <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 22, color: HK.gold, letterSpacing: "0.1em" }}>
                    FOUNTAIN LT
                  </div>
                  <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 48, color: HK.ink, lineHeight: 1.05, marginTop: 6 }}>
                    Live QR Stream
                  </div>
                </div>

                <div style={{ padding: "18px 22px", borderRadius: 20, background: HK.bg, border: `2.5px solid ${HK.brand}` }}>
                  <div style={{ fontFamily: monoH, fontSize: 19, color: HK.muted }}>ACTIVE FRAME</div>
                  <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 40, color: HK.brand, marginTop: 4 }}>
                    #{String(dropletIdx + 1).padStart(3, "0")}
                  </div>
                </div>

                <div style={{ padding: "18px 22px", borderRadius: 20, background: HK.bg, border: `2.5px solid ${HK.gold}` }}>
                  <div style={{ fontFamily: monoH, fontSize: 19, color: HK.muted }}>DECODE ORDER</div>
                  <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 28, color: HK.gold, marginTop: 4 }}>
                    Any order works
                  </div>
                </div>

                <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 21, color: HK.ok }}>
                  ● AIR-GAPPED · 100% OFFLINE
                </div>
              </div>
            </div>
          </TicketCard>
        </div>

        {/* BOTTOM CARD: FULL-WIDTH 16x4 HOPKEY BLOCKGRID + GIANT WRAPPING ODOMETER (Fills down to y: 1750!) */}
        <div
          style={{
            marginTop: 28,
            opacity: hLerp(f, tStream, tStream + 14, 0, 1),
            transform: `translateY(${hLerp(f, tStream, tStream + 14, 50, 0)}px)`,
          }}
        >
          <TicketCard variant="dark" notchPct={74} width={968} style={{ padding: "32px 38px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 24, color: HK.ink, letterSpacing: "0.08em" }}>
                LIVE BLOCKGRID DECODER
              </span>
              <span style={{ fontFamily: monoH, fontWeight: 800, fontSize: 38, color: solvedCount === GRID_N ? HK.ok : HK.gold }}>
                {Math.round((solvedCount / GRID_N) * 100)}%
              </span>
            </div>

            {/* Wide 16 x 4 = 64 BlockGrid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(16, 1fr)",
                gap: 10,
                width: "100%",
                padding: 20,
                borderRadius: 22,
                background: HK.bg,
                border: `3px solid ${f >= tBlocks ? HK.brand : HK.line}`,
                boxSizing: "border-box",
              }}
            >
              {Array.from({ length: GRID_N }, (_, i) => {
                const on = solvedSet.has(i);
                return (
                  <div
                    key={i}
                    style={{
                      aspectRatio: "1 / 1",
                      borderRadius: 8,
                      background: on ? (i % 7 === 0 ? HK.gold : HK.brand) : "transparent",
                      border: on ? `2.5px solid ${HK.ink}` : `2px solid rgba(163,176,223,0.38)`,
                      boxShadow: on ? `0 0 14px ${i % 7 === 0 ? HK.gold : HK.cobalt}` : "none",
                    }}
                  />
                );
              })}
            </div>

            {/* Bottom Wrapping Odometer + Success Mark */}
            <div
              style={{
                borderTop: `3.5px dashed ${HK.line}`,
                marginTop: 26,
                paddingTop: 20,
                minHeight: 92,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <OdometerH
                value="64"
                at={tStream + 8}
                dur={Math.max(24, tDone - (tStream + 8))}
                size={74}
                color={solvedCount === GRID_N ? HK.ok : HK.gold}
                suffix="/ 64 BLOCKS"
                spins={1}
              />
              {f >= tDone ? (
                <SuccessMarkH at={tDone} label="Decoded!" size={62} />
              ) : (
                <div style={{ fontFamily: sansH, fontWeight: 700, fontSize: 27, color: HK.muted }}>
                  Scanning straight onto screen…
                </div>
              )}
            </div>
          </TicketCard>
        </div>
      </AbsoluteFill>
    </HopCam>
  );
};

// =========================================================================
// 6. CLIMAX & CTA (43.42s – 53.00s): Full-Height Balanced 3 Tickets + Triplet + Huge CTA Lockup
// =========================================================================
const MINI_TICKETS = [
  { title: "Online code", sub: "4× P2P · Global", badge: "2 GB", color: HK.brand, rot: -5, x: -322, y: 18 },
  { title: "Encrypted link", sub: "AES-256 · 24h", badge: "E2E", color: HK.gold, rot: 0, x: 0, y: -16 },
  { title: "Offline QR", sub: "Fountain Stream", badge: "✈ OFF", color: HK.ok, rot: 5, x: 322, y: 18 },
];

export const CtaH: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = HT.cta[1];

  const tFast = hcue("cta", 45.76);
  const tPrivate = hcue("cta", 46.57);
  const tUnstop = hcue("cta", 47.31);
  const tTry = hcue("cta", 48.55);

  const heroEnter = spring({ frame: Math.max(0, f - tTry), fps, config: { damping: 12, stiffness: 170 } });
  const keySpin = hLerp(f, tTry, tTry + 28, -90, 0, hBackOut);
  const sheenX = interpolate((f - tTry) % 68, [0, 32], [-180, 860], hClamp);
  const pulse = 1 + Math.sin(f * 0.16) * 0.018;

  return (
    <HopCam dur={dur} enter="zoomIn" exit="none" push={[1, 1.025]}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "space-between", padding: "170px 44px 160px" }}>
        {/* Giant 2-Line Header */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 4 }}>
          <SlideUpH at={4} dur={14} style={{ display: "block" }}>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 82, lineHeight: 1.02, color: HK.ink, letterSpacing: "-0.03em" }}>
              Three ways to move
            </div>
          </SlideUpH>
          <SlideUpH at={12} dur={14} style={{ display: "block" }}>
            <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 82, lineHeight: 1.02, color: HK.gold, letterSpacing: "-0.03em" }}>
              anything.
            </div>
          </SlideUpH>
        </div>

        {/* Larger 3 Fanned Boarding-Pass Tickets */}
        <div style={{ position: "relative", width: 990, height: 270, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {MINI_TICKETS.map((mt, i) => {
            const p = spring({ frame: Math.max(0, f - (12 + i * 5)), fps, config: { damping: 12, stiffness: 190 } });
            const isGold = i === 1;
            return (
              <div
                key={mt.title}
                style={{
                  position: "absolute",
                  width: 312,
                  padding: "28px 24px",
                  borderRadius: 28,
                  background: isGold ? HK.gold : HK.surface,
                  color: isGold ? HK.goldInk : HK.ink,
                  border: `3.5px solid ${HK.ink}`,
                  boxShadow: `0 10px 0 ${HK.ink}, 0 22px 48px rgba(0,0,0,0.55)`,
                  transform: `translate(${mt.x * p}px, ${mt.y}px) rotate(${mt.rot * p}deg) scale(${0.68 + 0.32 * p})`,
                  opacity: Math.min(1, p * 1.4),
                  zIndex: isGold ? 3 : 2,
                }}
              >
                <div style={{ fontFamily: monoH, fontWeight: 800, fontSize: 21, color: isGold ? HK.goldInk : mt.color, letterSpacing: "0.08em" }}>
                  {mt.badge}
                </div>
                <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 34, marginTop: 8 }}>{mt.title}</div>
                <div style={{ fontFamily: monoH, fontWeight: 700, fontSize: 20, opacity: 0.82, marginTop: 12, borderTop: `2.5px dashed ${isGold ? "rgba(43,31,0,0.35)" : HK.line}`, paddingTop: 12 }}>
                  {mt.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Giant Kinetic Triplet: FAST. PRIVATE. UNSTOPPABLE. */}
        <div style={{ display: "flex", gap: 24, alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { word: "FAST.", at: tFast, col: HK.brand },
            { word: "PRIVATE.", at: tPrivate, col: HK.gold },
            { word: "UNSTOPPABLE.", at: tUnstop, col: HK.ok },
          ].map((w) => {
            const p = spring({ frame: Math.max(0, f - w.at), fps, config: { damping: 11, stiffness: 250 } });
            return (
              <div
                key={w.word}
                style={{
                  fontFamily: sansH,
                  fontWeight: 800,
                  fontSize: 66,
                  letterSpacing: "-0.03em",
                  color: w.col,
                  textShadow: `0 0 34px ${w.col}55`,
                  transform: `scale(${0.4 + 0.6 * p}) translateY(${(1 - p) * 28}px)`,
                  opacity: f >= w.at ? Math.min(1, p * 1.6) : 0,
                }}
              >
                {w.word}
              </div>
            );
          })}
        </div>

        {/* HUGE HERO FINALE LOCKUP + HOPKEY.VERCEL.APP BUTTON */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: Math.min(1, heroEnter * 1.4),
            transform: `scale(${0.78 + 0.22 * heroEnter}) translateY(${(1 - heroEnter) * 44}px)`,
          }}
        >
          <HopkeyIcon size={224} keyRotate={keySpin} />

          <div style={{ fontFamily: sansH, fontWeight: 800, fontSize: 118, color: HK.ink, letterSpacing: "-0.04em", marginTop: 22, lineHeight: 0.96 }}>
            HOPKEY
          </div>
          <div style={{ fontFamily: sansH, fontWeight: 700, fontSize: 48, color: HK.muted, marginTop: 10 }}>
            Hop it across.
          </div>

          <div
            style={{
              marginTop: 44,
              position: "relative",
              overflow: "hidden",
              padding: "32px 68px",
              borderRadius: 999,
              background: `linear-gradient(135deg, ${HK.goldBright} 0%, ${HK.gold} 60%, #F5B418 100%)`,
              border: `4.5px solid ${HK.ink}`,
              boxShadow: `0 12px 0 ${HK.ink}, 0 0 70px rgba(255,205,74,0.48)`,
              transform: `scale(${pulse})`,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -40,
                bottom: -40,
                left: sheenX,
                width: 110,
                transform: "skewX(-24deg)",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
                pointerEvents: "none",
              }}
            />
            <span style={{ position: "relative", zIndex: 2, fontFamily: monoH, fontWeight: 800, fontSize: 46, color: HK.goldInk, letterSpacing: "-0.01em" }}>
              hopkey.vercel.app ↗
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </HopCam>
  );
};
