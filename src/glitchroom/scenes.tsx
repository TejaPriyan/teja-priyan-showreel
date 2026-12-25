import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DupeText,
  RoomHeader,
  ScanlineVeil,
  ShutterReveal,
  SubRoomStage,
  WebCursor,
  ZDive,
} from "./kit";
import { G, gcue, grnd, monoG, sansG } from "./theme";

type SceneProps = { absFrame: number; dur: number };

// ─────────────────────────────────────────────────────────────
//  SEQ 01 · THE CALM TRAP (#land — #F6F6F4 -> Click -> Glitch Tear)
// ─────────────────────────────────────────────────────────────
export const CalmTrapScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clickF = gcue("calm", 3.68);
  const wrongF = gcue("calm", 4.25);

  const clicked = f >= clickF;
  const glitchAmt = interpolate(f, [clickF, clickF + 24, dur - 24], [0, 0.45, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const meltAmt = interpolate(f, [wrongF, dur - 18], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor glides calmly onto [ ENTER ] button (540, 1055) then clicks at 3.68s
  const moveP = interpolate(f, [42, clickF - 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const easeMove = 1 - Math.pow(1 - moveP, 3);
  const curX = interpolate(easeMove, [0, 1], [860, 540]);
  const curY = interpolate(easeMove, [0, 1], [1560, 1060]);

  // Brief stark invert flicker frames after click
  const invertedFlash =
    (f >= clickF && f <= clickF + 2) ||
    (f >= wrongF + 14 && f <= wrongF + 16) ||
    (f >= dur - 28 && f <= dur - 26);

  const bg = invertedFlash ? G.ink : G.paper;
  const fg = invertedFlash ? G.paper : G.ink;
  const shake = clicked ? glitchAmt * 7 : 0;

  const wrongP = spring({
    frame: Math.max(0, f - wrongF),
    fps,
    config: { damping: 20, stiffness: 320, mass: 0.6 },
  });

  return (
    <ZDive
      absFrame={absFrame}
      dur={dur}
      enter={false}
      exit={true}
      exitOrigin="50% 55%"
      bg={bg}
      shake={shake}
    >
      <AbsoluteFill style={{ background: bg, color: fg }}>
        {/* Minimalist calm landing header */}
        <RoomHeader
          code={clicked ? "ERR // 0x01" : "GLITCHROOM"}
          title={clicked ? "SIGNAL UNSTABLE" : "MINIMAL INTERFACE"}
          dark={invertedFlash}
          accent={clicked}
        />

        {/* Center authentic #land layout */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            padding: "0 56px",
            textAlign: "center",
          }}
        >
          <ShutterReveal delay={6}>
            <DupeText
              text="GLITCHROOM"
              fontSize={126}
              color={fg}
              glitch={glitchAmt}
              melt={meltAmt}
              absFrame={absFrame}
            />
          </ShutterReveal>

          <div
            style={{
              fontFamily: monoG,
              fontSize: 24,
              fontWeight: 500,
              letterSpacing: "0.28em",
              color: clicked ? G.crimson : fg,
              opacity: 0.85,
            }}
          >
            {clicked ? "SOMETHING IS WRONG WITH THIS WEBSITE" : "ENTER THE ROOM"}
          </div>

          {/* Focal [ ENTER ] portal button — Z-dive zooms straight through this */}
          <div
            style={{
              marginTop: 10,
              padding: "28px 82px",
              border: `3px solid ${clicked ? G.crimson : fg}`,
              background: clicked ? G.ink : "transparent",
              color: clicked ? G.bone : fg,
              fontFamily: monoG,
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "0.28em",
              transform: `scale(${clicked && f < clickF + 10 ? 0.94 : 1})`,
              boxShadow: clicked ? `8px 8px 0px ${G.crimson}` : "none",
            }}
          >
            {clicked && f > wrongF + 30 ? "[ ENTER ]" : "ENTER"}
          </div>

          {/* Stark horror warning slash after "something feels terribly wrong" */}
          {f >= wrongF && (
            <div
              style={{
                marginTop: 48,
                padding: "18px 34px",
                background: G.ink,
                color: G.bone,
                borderLeft: `6px solid ${G.crimson}`,
                fontFamily: monoG,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.18em",
                transform: `translateY(${interpolate(wrongP, [0, 1], [30, 0])}px)`,
                opacity: wrongP,
              }}
            >
              WARNING // INTERFACE AUTONOMY DETECTED
            </div>
          )}
        </div>

        {/* Horizontal monochrome DOM tear stripe once clicked */}
        {clicked && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: `${18 + ((absFrame * 11) % 62)}%`,
              height: 32,
              backdropFilter: "grayscale(1) invert(1)",
              WebkitBackdropFilter: "grayscale(1) invert(1)",
              borderTop: `2px solid ${G.crimson}`,
              opacity: 0.88,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Minimal website footer */}
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 64,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: monoG,
            fontSize: 16,
            letterSpacing: "0.18em",
            opacity: 0.55,
          }}
        >
          <span>{clicked ? "PHASE 01 // CORRUPTION START" : "SYSTEM STATUS: CALM"}</span>
          <span>BY TEJA PRIYAN</span>
        </div>

        <WebCursor x={curX} y={curY} dark={invertedFlash} clickFrame={clickF} currentFrame={f} />
        {clicked && <ScanlineVeil opacity={0.18} />}
      </AbsoluteFill>
    </ZDive>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 02 · CORRUPTION ENGINE (#rm -> 6 Phases -> Crash -> #door)
// ─────────────────────────────────────────────────────────────
export const CorruptEngineScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const moveF = gcue("corrupt", 10.75);
  const crashF = gcue("corrupt", 12.45);
  const doorF = gcue("corrupt", 13.15);

  const phase = Math.min(
    6,
    1 + Math.floor(interpolate(f, [20, doorF], [0, 5.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
  );
  const corruptAmt = interpolate(f, [moveF, doorF], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Erratic haunted cursor darting across UI
  const cx = 540 + Math.sin(f * 0.14) * 320 + (f > moveF ? (grnd(absFrame * 3) - 0.5) * 40 : 0);
  const cy = 960 + Math.cos(f * 0.11) * 380;

  const doorP = spring({
    frame: Math.max(0, f - doorF),
    fps,
    config: { damping: 18, stiffness: 260 },
  });

  // Live corrupting clock
  const secVal = String((14 + Math.floor(f / 60)) % 60).padStart(2, "0");
  const clockStr = f > moveF + 40 ? `99:??:${Math.floor(grnd(absFrame) * 99)}` : `18:09:${secVal}`;

  return (
    <ZDive
      absFrame={absFrame}
      dur={dur}
      enter={true}
      exit={true}
      exitOrigin="50% 54%"
      bg={G.ink}
      shake={f > moveF ? corruptAmt * 9 : 0}
    >
      <AbsoluteFill
        style={{
          background: G.ink,
          color: G.bone,
          backgroundImage: `linear-gradient(${G.lineDark} 1px, transparent 1px), linear-gradient(90deg, ${G.lineDark} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      >
        {/* Authentic #rm top nav bar */}
        <div
          style={{
            position: "absolute",
            top: 64,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 20,
            borderBottom: `1px solid ${G.lineDark}`,
            fontFamily: monoG,
            fontSize: 18,
            letterSpacing: "0.18em",
          }}
        >
          <strong style={{ fontWeight: 700 }}>GLITCHROOM</strong>
          <div style={{ display: "flex", gap: 26, color: f > moveF ? G.crimson : G.bone }}>
            <span>SYSTEM</span>
            <span>ARCHIVE</span>
            <span>SETTINGS</span>
          </div>
        </div>

        {/* Phase counter strip */}
        <div
          style={{
            position: "absolute",
            top: 132,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: monoG,
            fontSize: 16,
            letterSpacing: "0.20em",
            color: G.crimson,
          }}
        >
          <span>CORRUPTION PHASE 0{phase} / 06</span>
          <span>{f > moveF ? "IT IS WATCHING" : "THE SITE IS THE CHARACTER"}</span>
        </div>

        {/* Hidden ghost phrase from index.html (#hid) */}
        <div
          style={{
            position: "absolute",
            top: 390,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: monoG,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.24em",
            color: G.crimson,
            opacity: interpolate(f, [40, moveF], [0.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          YOU WEREN&apos;T SUPPOSED TO FIND THIS
        </div>

        {/* Center #rm WELCOME & duplicating [ ENTER ROOM ] buttons */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 38,
            opacity: f >= doorF ? 0.18 : 1,
          }}
        >
          <DupeText
            text={f > moveF + 60 ? "NOT A SITE" : "WELCOME"}
            fontSize={138}
            color={G.bone}
            glitch={corruptAmt}
            melt={f > moveF ? corruptAmt * 0.55 : 0}
            absFrame={absFrame}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
            {[0, 1, 2].map((idx) => {
              const show = idx === 0 || (idx === 1 && f > moveF + 16) || (idx === 2 && f > moveF + 44);
              if (!show) return null;
              const dx = idx === 0 ? 0 : (idx === 1 ? -90 : 110);
              return (
                <div
                  key={idx}
                  style={{
                    padding: "22px 58px",
                    border: `2px solid ${idx === 2 ? G.crimson : G.bone}`,
                    background: idx === 1 ? G.bone : G.ink,
                    color: idx === 1 ? G.ink : G.bone,
                    fontFamily: monoG,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    transform: `translateX(${dx}px)`,
                  }}
                >
                  {idx === 2 ? "[ STOP CLICKING ]" : "[ ENTER ROOM ]"}
                </div>
              );
            })}
          </div>
        </div>

        {/* Authentic fake browser crash dialog (#dlg from index.html) */}
        {f >= crashF && f < doorF + 12 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "44%",
              transform: `translate(-50%, -50%) scale(${f >= doorF ? 1.15 : 1})`,
              width: 780,
              padding: "42px 44px",
              background: G.black,
              border: `3px solid ${G.bone}`,
              boxShadow: `14px 14px 0 ${G.crimson}`,
              textAlign: "center",
              zIndex: 30,
              opacity: f >= doorF ? interpolate(f, [doorF, doorF + 12], [1, 0]) : 1,
            }}
          >
            <div style={{ fontFamily: sansG, fontSize: 38, fontWeight: 800, letterSpacing: "-0.02em", color: G.bone }}>
              THIS PAGE IS NOT RESPONDING
            </div>
            <div style={{ fontFamily: monoG, fontSize: 18, color: G.crimson, marginTop: 14, letterSpacing: "0.18em" }}>
              MEMORY OVERFLOW // REALITY COLLAPSE IMMINENT
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 32 }}>
              <div style={{ padding: "14px 36px", border: `2px solid ${G.bone}`, fontFamily: monoG, fontSize: 20 }}>
                WAIT
              </div>
              <div
                style={{
                  padding: "14px 36px",
                  background: G.crimson,
                  color: G.bone,
                  fontFamily: monoG,
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                EXIT PAGE
              </div>
            </div>
          </div>
        )}

        {/* Authentic stark white-bordered vertical #door — Z-Dive Portal! */}
        {f >= doorF && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "54%",
              transform: `translate(-50%, -50%) scale(${doorP})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              zIndex: 40,
            }}
          >
            <div
              style={{
                width: 120,
                height: 196,
                border: `4px solid ${G.bone}`,
                background: G.black,
                boxShadow: `0 0 0 10px ${G.ink}, 0 0 0 12px ${G.crimson}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 18,
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: G.crimson }} />
            </div>
            <div style={{ fontFamily: monoG, fontSize: 20, fontWeight: 700, letterSpacing: "0.26em", color: G.bone }}>
              [ DOOR OPENED ]
            </div>
          </div>
        )}

        {/* Authentic #rm bottom telemetry */}
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 64,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: monoG,
            fontSize: 18,
            letterSpacing: "0.18em",
            color: f > moveF ? G.crimson : G.bone,
          }}
        >
          <span>SYSTEM STATUS: {f > moveF ? "COMPROMISED" : "ONLINE"}</span>
          <span>{clockStr}</span>
        </div>

        <WebCursor x={cx} y={cy} dark clickFrame={moveF + 14} currentFrame={f} />
        <ScanlineVeil opacity={0.22} />
      </AbsoluteFill>
    </ZDive>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 03 · THE COLLAPSE (8 Hidden Puzzle Rooms Blueprint)
// ─────────────────────────────────────────────────────────────
export const CollapseRoomsScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rooms = [
    ["01", "THE ENTRY"],
    ["02", "THE WINDOWS"],
    ["03", "THE OBSERVER"],
    ["04", "THE PATROL"],
    ["05", "THE CHOIR"],
    ["06", "THE REFLECTION"],
    ["07", "THE LIGHTS"],
    ["08", "THE REWIND"],
  ];

  const slamP = spring({
    frame: Math.max(0, f - 10),
    fps,
    config: { damping: 18, stiffness: 300, mass: 0.65 },
  });

  // Shattered DOM fragments flying outward from collapse
  const shards = [
    { label: "SYSTEM", x: 140, y: 260, rot: -11 },
    { label: "ARCHIVE", x: 760, y: 210, rot: 9 },
    { label: "404 // DOM", x: 80, y: 1580, rot: 7 },
    { label: "NO SIGNAL", x: 710, y: 1620, rot: -8 },
  ];

  return (
    <ZDive
      absFrame={absFrame}
      dur={dur}
      enter={true}
      exit={true}
      exitOrigin="50% 62%"
      bg={G.void}
      shake={f < 28 ? 8 : 0}
    >
      <AbsoluteFill style={{ background: G.void, color: G.bone }}>
        <RoomHeader code="INTERFACE COLLAPSED" title="FLOORPLAN EXPOSED" dark accent />

        {/* Flying shattered UI shards */}
        {shards.map((sh, i) => {
          const drift = interpolate(f, [0, dur], [0, 1]);
          const dx = (sh.x - 540) * drift * 0.28;
          const dy = (sh.y - 960) * drift * 0.28;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: sh.x + dx,
                top: sh.y + dy,
                padding: "10px 22px",
                border: `1px solid ${G.lineDark}`,
                fontFamily: monoG,
                fontSize: 16,
                letterSpacing: "0.2em",
                color: G.mute,
                transform: `rotate(${sh.rot + drift * 6}deg)`,
                opacity: 0.6,
              }}
            >
              {sh.label}
            </div>
          );
        })}

        {/* Main Architectural Title + 2×4 Blueprint Room Matrix */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "210px 56px 140px 56px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 48,
          }}
        >
          <div style={{ textAlign: "center", transform: `scale(${0.86 + slamP * 0.14})` }}>
            <DupeText
              text="08"
              fontSize={290}
              color={G.bone}
              glitch={0.65}
              absFrame={absFrame}
              style={{ lineHeight: 0.85 }}
            />
            <div
              style={{
                fontFamily: sansG,
                fontSize: 66,
                fontWeight: 900,
                letterSpacing: "-0.03em",
                color: G.bone,
                marginTop: 18,
              }}
            >
              HIDDEN PUZZLE ROOMS
            </div>
            <div
              style={{
                fontFamily: monoG,
                fontSize: 20,
                letterSpacing: "0.24em",
                color: G.crimson,
                marginTop: 12,
              }}
            >
              BENEATH THE BROKEN SURFACE
            </div>
          </div>

          {/* 2×4 Stark Architectural Floorplan Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {rooms.map(([num, name], idx) => {
              const lit = f >= 32 + idx * 14;
              const focus02 = idx === 1 && f > dur - 48;
              return (
                <div
                  key={num}
                  style={{
                    padding: "26px 24px",
                    border: `2px solid ${focus02 ? G.crimson : lit ? G.bone : G.lineDark}`,
                    background: focus02 ? G.crimson : lit ? G.ink : G.void,
                    color: focus02 ? G.bone : lit ? G.bone : G.faint,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: monoG,
                  }}
                >
                  <span style={{ fontSize: 28, fontWeight: 700 }}>{num}</span>
                  <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: "0.16em" }}>{name}</span>
                </div>
              );
            })}
          </div>
        </div>

        <ScanlineVeil opacity={0.25} />
      </AbsoluteFill>
    </ZDive>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 04 · ROOMS 02, 03 & 04 (3-Stage High-Speed Z-Dive Tunnel)
// ─────────────────────────────────────────────────────────────
export const RoomsAScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();

  const r3Start = gcue("roomsA", 20.22);
  const r4Start = gcue("roomsA", 22.76);

  // Room 02: Spatial glitch windows parting to reveal center escape portal
  const winOpen = interpolate(f, [14, r3Start - 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Room 03: Spotlight sweeping to lock dead-center on crimson Observer eyes
  const f3 = Math.max(0, f - r3Start);
  const spotX = interpolate(f3, [0, 48, 88], [220, 820, 540], { extrapolateRight: "clamp" });
  const spotY = interpolate(f3, [0, 48, 88], [760, 1140, 920], { extrapolateRight: "clamp" });
  const eyesVisible = f3 >= 34;

  // Room 04: Patrol drone & key collection
  const f4 = Math.max(0, f - r4Start);
  const bot1X = interpolate(f4, [0, 100], [120, 840], { extrapolateRight: "clamp" });
  const bot2Y = interpolate(f4, [0, 100], [1480, 520], { extrapolateRight: "clamp" });
  const keySnatched = f4 >= 52;

  return (
    <ZDive
      absFrame={absFrame}
      dur={dur}
      enter={true}
      exit={true}
      exitOrigin="50% 50%"
      bg={G.void}
    >
      {/* STAGE 1: ROOM 02 — THE WINDOWS */}
      <SubRoomStage localFrame={f} start={0} end={r3Start} exitOrigin="50% 50%" bg={G.ink}>
        <RoomHeader code="ROOM 02" title="THE WINDOWS" dark />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Central escape portal emerging between parting windows */}
          <div
            style={{
              width: 340,
              height: 440,
              border: `4px solid ${G.bone}`,
              background: G.black,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
            }}
          >
            <div style={{ fontFamily: monoG, fontSize: 18, color: G.crimson, letterSpacing: "0.22em" }}>
              ESCAPE PATH
            </div>
            <div style={{ fontFamily: sansG, fontSize: 48, fontWeight: 900, color: G.bone }}>ROOM 03 →</div>
          </div>

          {/* Cascading stark monochrome spatial OS windows parting outward */}
          {[
            { id: "WIN_01", x: -240 - winOpen * 220, y: -320 - winOpen * 90, w: 520, h: 320 },
            { id: "WIN_02", x: 240 + winOpen * 220, y: -220 - winOpen * 60, w: 480, h: 310 },
            { id: "WIN_03", x: -210 - winOpen * 240, y: 290 + winOpen * 120, w: 500, h: 340 },
            { id: "WIN_04", x: 220 + winOpen * 230, y: 310 + winOpen * 100, w: 520, h: 320 },
          ].map((w, idx) => (
            <div
              key={w.id}
              style={{
                position: "absolute",
                width: w.w,
                height: w.h,
                transform: `translate(${w.x}px, ${w.y}px)`,
                background: idx % 2 === 0 ? G.void : G.ink,
                border: `2px solid ${idx === 1 ? G.crimson : G.bone}`,
                boxShadow: "0 24px 60px rgba(0,0,0,0.85)",
              }}
            >
              <div
                style={{
                  padding: "12px 18px",
                  borderBottom: `2px solid ${idx === 1 ? G.crimson : G.bone}`,
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: monoG,
                  fontSize: 16,
                  letterSpacing: "0.18em",
                  color: G.bone,
                }}
              >
                <span>{w.id} // SPATIAL</span>
                <span>[ × ]</span>
              </div>
              <div style={{ padding: 24, fontFamily: monoG, fontSize: 17, color: G.mute, lineHeight: 1.7 }}>
                DRAG TO REVEAL EXIT<br />
                BOUNDARY: UNSTABLE<br />
                {idx === 1 ? "CONTAINMENT FAILURE" : "LAYER DEPTH: 0" + (idx + 1)}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 130,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: sansG,
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: "-0.03em",
            color: G.bone,
          }}
        >
          SPATIAL GLITCH WINDOWS
        </div>
      </SubRoomStage>

      {/* STAGE 2: ROOM 03 — THE OBSERVER (Pitch black + spotlight + crimson #ob eyes) */}
      <SubRoomStage localFrame={f} start={r3Start} end={r4Start} exitOrigin="50% 48%" bg={G.black}>
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle 420px at ${spotX}px ${spotY}px, rgba(240,240,238,0.13) 0%, rgba(224,20,60,0.08) 42%, #000000 76%)`,
          }}
        />
        <RoomHeader code="ROOM 03" title="THE OBSERVER" dark accent />

        {/* Subtle wall text revealed inside the dark */}
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: monoG,
            fontSize: 22,
            letterSpacing: "0.34em",
            color: G.mute,
            opacity: 0.45,
          }}
        >
          STAY IN THE SHADOWS · DO NOT MOVE
        </div>

        {/* Authentic #ob crimson staring eyes — Z-dive goes right through the crimson eye */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "48%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 72,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 150,
              opacity: eyesVisible ? 1 : 0.15,
              transform: `scale(${eyesVisible ? 1 + Math.sin(f3 * 0.25) * 0.04 : 0.7})`,
            }}
          >
            {[0, 1].map((eye) => (
              <div
                key={eye}
                style={{
                  width: 118,
                  height: 118,
                  borderRadius: "50%",
                  background: G.crimson,
                  boxShadow: "0 0 65px rgba(224, 20, 60, 0.55)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: G.black }} />
              </div>
            ))}
          </div>

          <DupeText
            text="THE OBSERVER"
            fontSize={88}
            color={G.bone}
            glitch={eyesVisible ? 0.5 : 0.1}
            absFrame={absFrame}
            style={{ whiteSpace: "nowrap", textAlign: "center" }}
          />
          <div
            style={{
              fontFamily: monoG,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: G.crimson,
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            PROXIMITY ALERT // IT IS WATCHING
          </div>
        </div>
      </SubRoomStage>

      {/* STAGE 3: ROOM 04 — THE PATROL (#r4 40px crimson grid + #bot drones + keys) */}
      <SubRoomStage localFrame={f} start={r4Start} end={dur} exitOrigin="50% 50%" bg={G.void}>
        <AbsoluteFill
          style={{
            backgroundColor: f4 > 65 && f4 < 76 ? G.crimsonDark : G.void,
            backgroundImage: `linear-gradient(${G.crimsonGrid} 1px, transparent 1px), linear-gradient(90deg, ${G.crimsonGrid} 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
        <RoomHeader code="ROOM 04" title="THE PATROL" dark accent />

        {/* Security Patrol Drones (#bot — authentic crimson square with 2 stark white eyes) */}
        {[
          { x: bot1X, y: 672 },
          { x: 740, y: bot2Y },
        ].map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y,
              width: 96,
              height: 96,
              background: G.crimson,
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              padding: "0 14px",
              boxShadow: "0 0 0 4px rgba(224,20,60,0.28)",
            }}
          >
            <div style={{ width: 18, height: 18, borderRadius: "50%", background: G.bone }} />
            <div style={{ width: 18, height: 18, borderRadius: "50%", background: G.bone }} />
          </div>
        ))}

        {/* Stark white-bordered key tiles (.key from style.css) */}
        {[
          { x: 240, y: 1020, got: true },
          { x: 540, y: 920, got: keySnatched },
          { x: 780, y: 1220, got: false },
        ].map((k, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: k.x - 52,
              top: k.y - 52,
              width: 104,
              height: 104,
              border: `3px solid ${k.got ? G.crimson : G.boneDim}`,
              background: k.got ? G.boneDim : G.void,
              color: k.got ? G.void : G.boneDim,
              display: "grid",
              placeItems: "center",
              fontFamily: monoG,
              fontSize: 44,
              fontWeight: 700,
            }}
          >
            ⚷
          </div>
        ))}

        {/* Bottom Bold Title Overlay */}
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 130,
            textAlign: "center",
          }}
        >
          <DupeText text="DODGE THE PATROL" fontSize={82} color={G.bone} glitch={0.35} absFrame={absFrame} />
          <div style={{ fontFamily: monoG, fontSize: 20, color: G.crimson, letterSpacing: "0.24em", marginTop: 14 }}>
            KEYS COLLECTED: {keySnatched ? "02 / 03" : "01 / 03"} · EVASION ACTIVE
          </div>
        </div>
      </SubRoomStage>
    </ZDive>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 05 · ROOMS 05, 06, 07 & 08 (4-Room Hyper-Kinetic Z-Dive Chain)
// ─────────────────────────────────────────────────────────────
export const RoomsBScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();

  const r6Start = gcue("roomsB", 26.36);
  const r7Start = gcue("roomsB", 28.80);
  const r8Start = gcue("roomsB", 30.86);

  // Room 05: Choir 2x2 pad flash index
  const activePad = Math.floor(f / 20) % 4;
  const glyphs = ["△", "○", "□", "✕"];

  // Room 06: Reflection mirrored cursors
  const f6 = Math.max(0, f - r6Start);
  const refOffset = Math.sin(f6 * 0.085) * 280;

  // Room 07: 3x3 Lights-Out grid progressively turning stark white
  const f7 = Math.max(0, f - r7Start);
  const litCount = Math.min(9, 2 + Math.floor(f7 / 11));

  // Room 08: Rewind timeline scrubber pulling scattered .pcx tiles together
  const f8 = Math.max(0, f - r8Start);
  const scrubP = interpolate(f8, [16, 130], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const easeScrub = 1 - Math.pow(1 - scrubP, 3);
  const aligned = scrubP > 0.92;

  const pcxOffsets = [
    { x: -320, y: -380, r: -24, label: "01" },
    { x: 310, y: -310, r: 19, label: "02" },
    { x: -340, y: 120, r: 16, label: "03" },
    { x: 340, y: 80, r: -21, label: "04" },
    { x: -240, y: 390, r: -14, label: "05" },
    { x: 270, y: 340, r: 22, label: "06" },
  ];

  return (
    <ZDive
      absFrame={absFrame}
      dur={dur}
      enter={true}
      exit={true}
      exitOrigin="50% 48%"
      bg={G.void}
    >
      {/* STAGE 1: ROOM 05 — THE CHOIR (#p5 2×2 inverting monochrome glyph pads) */}
      <SubRoomStage localFrame={f} start={0} end={r6Start} exitOrigin="50% 48%" bg={G.void}>
        <RoomHeader code="ROOM 05" title="THE CHOIR" dark />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 54,
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 340px)", gap: 28 }}>
            {glyphs.map((g, i) => {
              const on = i === activePad;
              return (
                <div
                  key={g}
                  style={{
                    width: 340,
                    height: 340,
                    border: `4px solid ${on ? G.boneDim : G.boneDim}`,
                    background: on ? G.boneDim : G.void,
                    color: on ? G.black : G.boneDim,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: monoG,
                    fontSize: 112,
                    fontWeight: 700,
                    boxShadow: on ? `10px 10px 0 ${G.crimson}` : "none",
                  }}
                >
                  {g}
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: "center" }}>
            <DupeText text="DECODE THE CHOIR" fontSize={78} color={G.bone} glitch={0.3} absFrame={absFrame} />
            <div style={{ fontFamily: monoG, fontSize: 19, color: G.mute, letterSpacing: "0.24em", marginTop: 12 }}>
              TONE SEQUENCE // GLYPH MEMORY
            </div>
          </div>
        </div>
      </SubRoomStage>

      {/* STAGE 2: ROOM 06 — THE REFLECTION (#r6 crimson vignette + inverted dual cursors) */}
      <SubRoomStage localFrame={f} start={r6Start} end={r7Start} exitOrigin="50% 50%" bg={G.black}>
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 50%, ${G.crimsonVignette} 0%, ${G.black} 72%)`,
          }}
        />
        <RoomHeader code="ROOM 06" title="THE REFLECTION" dark accent />

        {/* Vertical mirror axis divider */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 150,
            bottom: 240,
            width: 2,
            background: G.crimson,
            opacity: 0.65,
          }}
        />

        {/* Target boxes (.t6) */}
        <div
          style={{
            position: "absolute",
            left: 110,
            top: 660,
            padding: "28px 46px",
            border: `3px solid ${G.boneDim}`,
            background: G.void,
            fontFamily: monoG,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.28em",
            color: G.boneDim,
          }}
        >
          REAL
        </div>
        <div
          style={{
            position: "absolute",
            right: 110,
            top: 1020,
            padding: "28px 46px",
            border: `3px solid ${G.crimson}`,
            background: G.void,
            fontFamily: monoG,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.28em",
            color: G.crimson,
          }}
        >
          DECOY
        </div>

        {/* Real red dot cursor (#c6) + Mirrored ghost dot cursor (#c6b) */}
        <div
          style={{
            position: "absolute",
            left: 540 + refOffset - 22,
            top: 860 - refOffset * 0.45 - 22,
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: G.crimson,
            boxShadow: `0 0 0 6px rgba(224,20,60,0.28)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 540 - refOffset - 22,
            top: 860 + refOffset * 0.45 - 22,
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: G.crimson,
            opacity: 0.45,
            border: `2px dashed ${G.bone}`,
          }}
        />

        <div style={{ position: "absolute", left: 56, right: 56, bottom: 130, textAlign: "center" }}>
          <DupeText text="INVERTED CURSOR" fontSize={84} color={G.bone} glitch={0.5} absFrame={absFrame} />
          <div style={{ fontFamily: monoG, fontSize: 20, color: G.crimson, letterSpacing: "0.24em", marginTop: 12 }}>
            COORDINATES MIRRORED // TRUST NOTHING
          </div>
        </div>
      </SubRoomStage>

      {/* STAGE 3: ROOM 07 — THE LIGHTS (#lg 3×3 Stark Monochrome Lights-Out Matrix) */}
      <SubRoomStage localFrame={f} start={r7Start} end={r8Start} exitOrigin="50% 48%" bg={G.void}>
        <RoomHeader code="ROOM 07" title="THE LIGHTS" dark />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 54,
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 240px)", gap: 22 }}>
            {[0, 4, 8, 2, 6, 1, 3, 5, 7].map((order, idx) => {
              const on = order < litCount;
              return (
                <div
                  key={idx}
                  style={{
                    width: 240,
                    height: 240,
                    border: `4px solid ${G.boneDim}`,
                    background: on ? G.boneDim : G.void,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: monoG,
                    fontSize: 28,
                    fontWeight: 700,
                    color: on ? G.black : G.faint,
                  }}
                >
                  {on ? "ON" : "0" + (idx + 1)}
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: "center" }}>
            <DupeText text="LIGHTS-OUT MATRIX" fontSize={82} color={G.bone} glitch={0.25} absFrame={absFrame} />
            <div style={{ fontFamily: monoG, fontSize: 20, color: G.boneDim, letterSpacing: "0.24em", marginTop: 12 }}>
              CELLS ILLUMINATED: 0{litCount} / 09
            </div>
          </div>
        </div>
      </SubRoomStage>

      {/* STAGE 4: ROOM 08 — THE REWIND (#r8 scattered .pcx fragments + #sl time scrubber) */}
      <SubRoomStage localFrame={f} start={r8Start} end={dur} exitOrigin="50% 48%" bg={G.void}>
        <RoomHeader code="ROOM 08" title="THE REWIND" dark accent={aligned} />

        {/* 6 scattered .pcx timeline shards snapping together into unified monolith */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "44%",
            width: 0,
            height: 0,
          }}
        >
          {pcxOffsets.map((p, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const targetX = (col - 1) * 238;
            const targetY = (row - 0.5) * 168;
            const curX = interpolate(easeScrub, [0, 1], [p.x, targetX]);
            const curY = interpolate(easeScrub, [0, 1], [p.y, targetY]);
            const curR = interpolate(easeScrub, [0, 1], [p.r, 0]);
            return (
              <div
                key={p.label}
                style={{
                  position: "absolute",
                  left: curX - 114,
                  top: curY - 78,
                  width: 228,
                  height: 156,
                  border: `3px solid ${aligned ? G.boneDim : G.boneDim}`,
                  background: aligned ? G.boneDim : G.void,
                  color: aligned ? G.void : G.boneDim,
                  display: "grid",
                  placeItems: "center",
                  fontFamily: monoG,
                  fontSize: 34,
                  fontWeight: 700,
                  transform: `rotate(${curR}deg)`,
                }}
              >
                {aligned ? "SYNC" : p.label}
              </div>
            );
          })}
        </div>

        {/* Authentic Bottom Scrubber Track (#sl from index.html & style.css) */}
        <div
          style={{
            position: "absolute",
            left: 88,
            right: 88,
            bottom: 240,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: monoG, fontSize: 22, letterSpacing: "0.2em" }}>
            <span style={{ color: aligned ? G.crimson : G.bone }}>
              {aligned ? "REALITY ALIGNED" : "SCRUBBING TIMELINE"}
            </span>
            <span style={{ color: G.bone }}>
              {Math.round((1 - easeScrub) * 100)}% → 00%
            </span>
          </div>

          <div style={{ position: "relative", height: 10, background: G.lineDark }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: `${(1 - easeScrub) * 100}%`,
                background: aligned ? G.crimson : G.boneDim,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: `${(1 - easeScrub) * 100}%`,
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: 34,
                height: 54,
                background: G.boneDim,
                border: `3px solid ${G.black}`,
              }}
            />
          </div>

          <div style={{ textAlign: "center", marginTop: 12 }}>
            <DupeText text="THE REWIND" fontSize={78} color={G.bone} glitch={aligned ? 0.45 : 0.15} absFrame={absFrame} />
          </div>
        </div>
      </SubRoomStage>
    </ZDive>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 06 · PURE CODE (#term) & 7 DISTINCT ENDINGS
//  (STRICTLY ZERO VOICE SIGNAL / AUDIO SPECTRUM BARS!)
// ─────────────────────────────────────────────────────────────
export const PureCodeEndingsScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();

  const endingsF = gcue("code", 40.32);
  const inEndings = f >= endingsF;

  const endingNames = [
    ["01", "ESCAPE"],
    ["02", "CORRUPTED"],
    ["03", "THE OBSERVER"],
    ["04", "FALSE RESET"],
    ["05", "THE TERMINAL"],
    ["06", "MIRROR LOOP"],
    ["07", "NEW GAME+"],
  ];

  // Crisp rate-limited ending card cycle (~19 frames per card @ 60 FPS -> ~3.1/sec, readable & high-energy!)
  const eIdx = Math.min(6, Math.floor(Math.max(0, f - endingsF) / 19));
  const curEnd = endingNames[eIdx];
  const invertEnding = eIdx % 2 === 1;

  // Live procedural node-pipeline active step (pure Web Audio architecture — zero waveform/voice visuals)
  const activeNode = Math.floor(f / 28) % 4;
  const synthNodes = [
    ["01", "AudioContext", "NATIVE BROWSER API"],
    ["02", "OscillatorNode", "SAWTOOTH · SINE · NOISE"],
    ["03", "GainEnvelope", "REAL-TIME GLITCH DECAY"],
    ["04", "LiveOutput", "0 EXTERNAL SOUND FILES"],
  ];

  return (
    <ZDive
      absFrame={absFrame}
      dur={dur}
      enter={true}
      exit={true}
      exitOrigin="50% 50%"
      bg={inEndings && invertEnding ? G.paper : G.void}
      shake={inEndings ? 4 : 0}
    >
      {!inEndings ? (
        <AbsoluteFill style={{ background: G.void, color: G.bone }}>
          <RoomHeader code="KERNEL 0.9.1" title="PURE CODE ENGINE" dark />

          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "178px 56px 100px 56px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Giant Zero-Asset Typographic Hero */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 36 }}>
              <DupeText text="0" fontSize={260} color={G.crimson} glitch={0.45} absFrame={absFrame} />
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontFamily: sansG, fontSize: 66, fontWeight: 900, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
                  EXTERNAL<br />AUDIO FILES
                </div>
                <div style={{ fontFamily: monoG, fontSize: 20, color: G.mute, letterSpacing: "0.2em" }}>
                  100% NATIVE WEB AUDIO API
                </div>
              </div>
            </div>

            {/* Stark Swiss Brutalist Pure-Code Synth Pipeline (ZERO waveform/equalizer graphics) */}
            <div
              style={{
                border: `2px solid ${G.boneDim}`,
                background: G.black,
                padding: "28px 30px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: monoG,
                  fontSize: 16,
                  letterSpacing: "0.2em",
                  color: G.mute,
                  paddingBottom: 12,
                  borderBottom: `1px solid ${G.lineDark}`,
                }}
              >
                <span>PROCEDURAL SYNTH PIPELINE</span>
                <span style={{ color: G.crimson }}>SYNTHESIZED LIVE</span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {synthNodes.map(([id, title, sub], idx) => {
                  const on = idx === activeNode;
                  return (
                    <div
                      key={id}
                      style={{
                        padding: "20px 22px",
                        border: `2px solid ${on ? G.crimson : G.lineDark}`,
                        background: on ? G.ink : G.void,
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: monoG, fontSize: 14 }}>
                        <span style={{ color: on ? G.crimson : G.mute }}>{id}</span>
                        <span style={{ color: on ? G.bone : G.faint }}>{on ? "● ACTIVE" : "READY"}</span>
                      </div>
                      <div style={{ fontFamily: sansG, fontSize: 28, fontWeight: 800, color: G.bone, letterSpacing: "-0.02em" }}>
                        {title}
                      </div>
                      <div style={{ fontFamily: monoG, fontSize: 13, color: G.mute, letterSpacing: "0.14em" }}>
                        {sub}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Authentic #term Terminal Execution Log from js/main.js */}
            <div
              style={{
                border: `2px solid ${G.lineDark}`,
                borderLeft: `6px solid ${G.bone}`,
                background: G.ink,
                padding: "32px 34px",
                fontFamily: monoG,
                fontSize: 22,
                lineHeight: 1.75,
                color: G.boneDim,
              }}
            >
              <div style={{ color: G.crimson, fontWeight: 700, marginBottom: 8 }}>
                &gt; KERNEL 0.9.1 // GLITCHROOM_TERMINAL
              </div>
              <div>&gt; audio.synth(&apos;sawtooth&apos;, 140Hz) ... LIVE</div>
              <div>&gt; assets.external = 0 bytes</div>
              <div>&gt; storage.local = &apos;gr&apos; (zero tracking)</div>
              <div style={{ color: G.mute }}>&gt; endings.unlocked = 0 / 7 _</div>
            </div>

            {/* Bottom 3-Column Spec Strip */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                borderTop: `2px solid ${G.boneDim}`,
                paddingTop: 24,
                fontFamily: monoG,
                textAlign: "center",
              }}
            >
              <div>
                <div style={{ fontSize: 38, fontWeight: 700 }}>PURE JS</div>
                <div style={{ fontSize: 14, color: G.mute, letterSpacing: "0.18em", marginTop: 4 }}>ZERO DEPS</div>
              </div>
              <div>
                <div style={{ fontSize: 38, fontWeight: 700, color: G.crimson }}>6 PHASES</div>
                <div style={{ fontSize: 14, color: G.mute, letterSpacing: "0.18em", marginTop: 4 }}>CORRUPTION</div>
              </div>
              <div>
                <div style={{ fontSize: 38, fontWeight: 700 }}>7 PATHS</div>
                <div style={{ fontSize: 14, color: G.mute, letterSpacing: "0.18em", marginTop: 4 }}>ENDINGS</div>
              </div>
            </div>
          </div>
          <ScanlineVeil opacity={0.22} />
        </AbsoluteFill>
      ) : (
        /* SUB-SECTION B: 07 DISTINCT ENDINGS — Rapid Editorial Shutter Cards */
        <AbsoluteFill
          style={{
            background: invertEnding ? G.paper : G.black,
            color: invertEnding ? G.ink : G.bone,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 56px",
            textAlign: "center",
            gap: 36,
          }}
        >
          <RoomHeader
            code="BRANCHING FATES"
            title={`ENDING ${curEnd[0]} / 07`}
            dark={!invertEnding}
            accent
          />

          <div
            style={{
              fontFamily: monoG,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "0.30em",
              color: G.crimson,
            }}
          >
            UNLOCK SEVEN DISTINCT ENDINGS
          </div>

          <DupeText
            text={curEnd[0]}
            fontSize={340}
            color={invertEnding ? G.ink : G.bone}
            glitch={0.65}
            absFrame={absFrame}
            style={{ lineHeight: 0.84 }}
          />

          <div
            style={{
              padding: "20px 44px",
              border: `4px solid ${invertEnding ? G.ink : G.bone}`,
              fontFamily: sansG,
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: "-0.02em",
            }}
          >
            {curEnd[1]}
          </div>

          <div style={{ fontFamily: monoG, fontSize: 20, letterSpacing: "0.24em", opacity: 0.72, marginTop: 18 }}>
            {eIdx >= 3 ? "YOU RESET THE WRONG THING." : "SECRET BRANCHES · NEW GAME+"}
          </div>
        </AbsoluteFill>
      )}
    </ZDive>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 07 · CLIMAX QUESTION -> GLITCHROOM MONOLITH CTA
// ─────────────────────────────────────────────────────────────
export const EscapeCtaScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const revealF = gcue("cta", 44.23);
  const revealed = f >= revealF;

  const pullP = spring({
    frame: Math.max(0, f - revealF),
    fps,
    config: { damping: 20, stiffness: 220, mass: 0.8 },
  });

  const qLine2 = f >= gcue("cta", 43.35);

  return (
    <ZDive
      absFrame={absFrame}
      dur={dur}
      enter={true}
      exit={false}
      bg={G.black}
    >
      {!revealed ? (
        /* 42.61-44.23s: Dramatic Silence Drop — "Think you can escape the page?" */
        <AbsoluteFill
          style={{
            background: G.black,
            color: G.bone,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 64px",
            textAlign: "center",
            gap: 24,
          }}
        >
          <div style={{ fontFamily: monoG, fontSize: 20, color: G.crimson, letterSpacing: "0.28em" }}>
            FINAL PROMPT
          </div>
          <div
            style={{
              fontFamily: sansG,
              fontSize: 92,
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
            }}
          >
            THINK YOU CAN
          </div>
          {qLine2 && (
            <DupeText
              text="ESCAPE THE PAGE?"
              fontSize={96}
              color={G.bone}
              glitch={0.4}
              absFrame={absFrame}
            />
          )}
        </AbsoluteFill>
      ) : (
        /* 44.23-49.00s: Explosive Monolith Pull-Back — GLITCHROOM / [ ENTER ] / glitchroom.vercel.app */
        <AbsoluteFill
          style={{
            background: G.ink,
            color: G.bone,
            backgroundImage: `linear-gradient(${G.lineDark} 1px, transparent 1px), linear-gradient(90deg, ${G.lineDark} 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        >
          <RoomHeader code="GLITCHROOM" title="8 ROOMS · 7 ENDINGS" dark />

          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "0 54px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 46,
              textAlign: "center",
              transform: `scale(${interpolate(pullP, [0, 1], [1.22, 1])})`,
            }}
          >
            <div style={{ fontFamily: monoG, fontSize: 21, fontWeight: 700, letterSpacing: "0.26em", color: G.crimson }}>
              SOMETHING IS WRONG WITH THIS WEBSITE.
            </div>

            <DupeText
              text="GLITCHROOM"
              fontSize={130}
              color={G.bone}
              glitch={f < revealF + 26 ? 0.75 : 0.22}
              absFrame={absFrame}
            />

            {/* Stark Authentic [ ENTER ] Frame */}
            <div
              style={{
                padding: "28px 92px",
                border: `4px solid ${G.bone}`,
                background: G.black,
                fontFamily: monoG,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: "0.30em",
                color: G.bone,
                boxShadow: `10px 10px 0 ${G.crimson}`,
              }}
            >
              [ ENTER ]
            </div>

            {/* Bold High-Contrast URL Banner */}
            <div
              style={{
                width: "100%",
                maxWidth: 920,
                padding: "30px 36px",
                background: G.bone,
                color: G.ink,
                fontFamily: monoG,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: "0.04em",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 18,
              }}
            >
              <span>glitchroom.vercel.app</span>
              <span style={{ color: G.crimson, fontSize: 42 }}>↗</span>
            </div>

            <div style={{ fontFamily: monoG, fontSize: 19, color: G.mute, letterSpacing: "0.22em" }}>
              PLAY IN BROWSER · PURE CODE · ZERO DOWNLOADS
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 56,
              right: 56,
              bottom: 64,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: monoG,
              fontSize: 16,
              letterSpacing: "0.2em",
              color: G.mute,
            }}
          >
            <span>SYSTEM STATUS: WAITING</span>
            <span style={{ color: G.bone }}>BY TEJA PRIYAN</span>
          </div>

          <ScanlineVeil opacity={0.22} />
        </AbsoluteFill>
      )}
    </ZDive>
  );
};
