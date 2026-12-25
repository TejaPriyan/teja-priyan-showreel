import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getTypecraftPulse } from "./audioData";
import {
  Extruded3DText,
  MaterialSkin,
  StudioBackdrop,
  StudioPill,
  TransitionRig,
} from "./kit";
import { C, ccue, crnd, fDisp, fMono, FONT_ROSTER, fUI } from "./theme";

type SceneProps = { absFrame: number; dur: number };

// ─────────────────────────────────────────────────────────────
//  SEQ 01 · HOOK ("Forget flat boring typography -> weight, gravity, physics")
//  Exit: HIGH-SPEED WHIP-PAN VELOCITY SKEW WARP
// ─────────────────────────────────────────────────────────────
export const HookPhysicsScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const strikeF = ccue("hook", 1.15);
  const physF = ccue("hook", 2.64);
  const inPhys = f >= physF;

  const strikeP = interpolate(f, [strikeF, strikeF + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const letters = "PHYSICS".split("");
  const floorY = 1090;

  return (
    <TransitionRig absFrame={absFrame} dur={dur} enterMode="none" exitMode="whip" idSeed="hook">
      <AbsoluteFill style={{ background: C.bg, color: C.ink }}>
        <StudioBackdrop
          toolLabel={inPhys ? "GRAVITY · 3D EXTRUSION" : "2D FLAT MODE"}
          rightBadge={inPhys ? "MASS 1.4 KG · 60 FPS" : "STATIC GLYPHS"}
        />

        {!inPhys ? (
          /* 0.00-2.64s: Dull flat 2D text rejected cleanly */
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
              padding: "0 60px",
            }}
          >
            <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.24em", color: C.faint }}>
              DEFAULT WEB TYPOGRAPHY
            </div>
            <div
              style={{
                position: "relative",
                padding: "46px 68px",
                border: `2px dashed ${C.lineStrong}`,
                fontFamily: fUI,
                fontSize: 108,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: C.dim,
                textAlign: "center",
                lineHeight: 0.96,
              }}
            >
              FLAT TEXT
              {/* Bold diagonal rejection slash */}
              <div
                style={{
                  position: "absolute",
                  left: -24,
                  right: -24,
                  top: "50%",
                  height: 8,
                  background: C.rec,
                  transform: `translateY(-50%) rotate(-12deg) scaleX(${strikeP})`,
                  transformOrigin: "left center",
                }}
              />
            </div>
            <div style={{ fontFamily: fMono, fontSize: 20, letterSpacing: "0.2em", color: C.rec, opacity: strikeP }}>
              ZERO MASS · ZERO MOTION · FORGET IT
            </div>
          </div>
        ) : (
          /* 2.64-6.92s: Real gravity drop + elastic bounce squash & stretch + 3D Chrome extrusion */
          <>
            {/* Top sculptural prompt */}
            <div
              style={{
                position: "absolute",
                top: 230,
                left: 56,
                right: 56,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.24em", color: C.acc }}>
                REAL-TIME WEBGL EXTRUSION
              </div>
              <div
                style={{
                  fontFamily: fDisp,
                  fontSize: 52,
                  fontWeight: 700,
                  lineHeight: 1.12,
                  color: C.ink,
                  marginTop: 18,
                }}
              >
                WHAT IF LETTERS HAD{" "}
                <span style={{ color: C.acc }}>REAL WEIGHT?</span>
              </div>
            </div>

            {/* Individual physically bouncing 3D extruded letters (optically kerned center flex) */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: floorY - 145,
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
                gap: 12,
              }}
            >
              {letters.map((ch, idx) => {
                const startAt = physF + idx * 7;
                const lt = Math.max(0, (f - startAt) / fps);
                // Real damped gravity bounce equation (h(t))
                const dropDur = 0.42;
                let yOff = -720;
                let squashX = 1;
                let squashY = 1;
                let tilt = (idx - 3) * 6;

                if (lt < dropDur) {
                  const u = lt / dropDur;
                  yOff = -720 * (1 - u * u);
                  squashX = 1 - u * 0.12;
                  squashY = 1 + u * 0.18;
                } else {
                  const bt = lt - dropDur;
                  const damp = Math.exp(-bt * 4.2);
                  const bounce = Math.abs(Math.sin(bt * 11.5)) * 220 * damp;
                  yOff = -bounce;
                  // Squash momentarily near ground contact
                  const nearGround = bounce < 18 && damp > 0.08 ? (18 - bounce) / 18 : 0;
                  squashX = 1 + nearGround * 0.24 * damp;
                  squashY = 1 - nearGround * 0.22 * damp;
                  tilt = (idx - 3) * 2.5 * damp;
                }

                const depth = Math.min(14, Math.round(interpolate(lt, [0, 0.7], [2, 14], { extrapolateRight: "clamp" })));

                return (
                  <div
                    key={idx}
                    style={{
                      transform: `translateY(${yOff}px)`,
                      transformOrigin: "center bottom",
                    }}
                  >
                    <Extruded3DText
                      text={ch}
                      fontSize={122}
                      fontFamily={fDisp}
                      material="chrome"
                      depth={depth}
                      rotY={(idx - 3) * 6}
                      rotZ={tilt}
                      scaleX={squashX}
                      scaleY={squashY}
                      absFrame={absFrame}
                    />
                  </div>
                );
              })}
            </div>

            {/* Perspective physical floor plane + telemetry chips */}
            <div
              style={{
                position: "absolute",
                left: 54,
                right: 54,
                top: floorY + 26,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${C.acc}, transparent)`,
              }}
            />

            <div
              style={{
                position: "absolute",
                left: 54,
                right: 54,
                bottom: 240,
                display: "flex",
                justifyContent: "center",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              <StudioPill label="WEIGHT" active />
              <StudioPill label="GRAVITY" active={f >= ccue("hook", 4.6)} />
              <StudioPill label="PHYSICS" active={f >= ccue("hook", 5.4)} />
            </div>

            <div
              style={{
                position: "absolute",
                left: 54,
                right: 54,
                bottom: 120,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: fMono,
                fontSize: 16,
                letterSpacing: "0.18em",
                color: C.dim,
              }}
            >
              <span>EULER / VERLET RIGID BODIES</span>
              <span style={{ color: C.acc }}>RESTITUTION 0.78</span>
            </div>
          </>
        )}
      </AbsoluteFill>
    </TransitionRig>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 02 · SCULPT WARPING ("Meet Typecraft... Grab, Throw, Twist, Inflate, Melt")
//  Enter: WHIP-PAN WARP · Exit: LIQUID DISPLACEMENT RIPPLE WIPE
// ─────────────────────────────────────────────────────────────
export const SculptWarpScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const grabF = ccue("sculpt", 11.95);
  const flingF = ccue("sculpt", 12.90);
  const twistF = ccue("sculpt", 13.68);
  const inflateF = ccue("sculpt", 14.38);
  const meltF = ccue("sculpt", 15.14);

  const inSculpt = f >= grabF;
  const activeTool =
    f >= meltF ? "MELT" : f >= inflateF ? "INFLATE" : f >= twistF ? "TWIST" : f >= flingF ? "THROW" : "GRAB";

  const heroRotY = Math.sin(f * 0.04) * 14;
  const heroRotX = Math.cos(f * 0.035) * 7;

  // Live thermal melt displacement intensity during "or melt it live"
  const meltAmt = interpolate(f, [meltF, meltF + 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const craftLetters = "CRAFT".split("");

  return (
    <TransitionRig absFrame={absFrame} dur={dur} enterMode="whip" exitMode="liquid" idSeed="sculpt">
      <AbsoluteFill style={{ background: C.bg, color: C.ink }}>
        <StudioBackdrop
          toolLabel={inSculpt ? `SCULPT // ${activeTool}` : "3D KINETIC STUDIO"}
          rightBadge={inSculpt ? "VERTEX DEFORMER LIVE" : "BROWSER-NATIVE"}
        />

        {/* Local SVG Liquid Melt Displacement Filter */}
        {meltAmt > 0.02 && (
          <svg width={0} height={0} style={{ position: "absolute" }}>
            <defs>
              <filter id="tc-melt-warp" x="-20%" y="-20%" width="140%" height="160%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency={`0.015 ${0.012 + meltAmt * 0.02}`}
                  numOctaves={3}
                  seed={19}
                  result="turb"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="turb"
                  scale={Math.round(meltAmt * 46)}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
          </svg>
        )}

        {!inSculpt ? (
          /* 6.92-11.95s: Monumental TYPECRAFT 3D Extruded Studio Intro */
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 44,
              padding: "0 48px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.28em", color: C.acc }}>
              BROWSER-NATIVE 3D STUDIO
            </div>

            <Extruded3DText
              text="TYPE"
              fontSize={182}
              fontFamily={fDisp}
              material="chrome"
              depth={14}
              rotY={heroRotY}
              rotX={heroRotX}
              absFrame={absFrame}
            />
            <Extruded3DText
              text="CRAFT"
              fontSize={160}
              fontFamily={fDisp}
              material="glass"
              depth={10}
              rotY={-heroRotY}
              rotX={heroRotX}
              absFrame={absFrame}
              style={{ marginTop: 4 }}
            />

            <div
              style={{
                maxWidth: 820,
                fontFamily: fUI,
                fontSize: 32,
                fontWeight: 500,
                lineHeight: 1.35,
                color: C.dim,
                marginTop: 12,
              }}
            >
              Text isn&apos;t flat glyphs — it&apos;s <span style={{ color: C.ink, fontWeight: 700 }}>physical 3D matter</span> you sculpt with your hands.
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 12 }}>
              <StudioPill label="GRAB" />
              <StudioPill label="THROW" />
              <StudioPill label="TWIST" />
              <StudioPill label="INFLATE" />
              <StudioPill label="MELT" />
            </div>
          </div>
        ) : (
          /* 11.95-16.77s: LIVE 5-TOOL VERTEX WARPING ON "CRAFT" */
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "210px 44px 150px 44px",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.26em", color: C.acc }}>
                LIVE VERTEX DEFORMERS
              </div>
              <div
                style={{
                  fontFamily: fDisp,
                  fontSize: 64,
                  fontWeight: 800,
                  color: C.ink,
                  marginTop: 12,
                  letterSpacing: "-0.02em",
                }}
              >
                {activeTool} <span style={{ color: C.acc }}>WARP</span>
              </div>
            </div>

            {/* Interactive 5-Letter Sculpting Stage */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 680,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                filter: meltAmt > 0.02 ? "url(#tc-melt-warp)" : undefined,
              }}
            >
              {craftLetters.map((ch, idx) => {
                // Each letter showcases its exact sculpt deformer on cue!
                let tx = 0;
                let ty = 0;
                let rotY = 0;
                let rotX = 0;
                let rotZ = 0;
                let skewX = 0;
                let sx = 1;
                let sy = 1;

                // 0: C -> GRAB (lifted upward smoothly with elastic ring)
                if (idx === 0) {
                  const p = spring({ frame: Math.max(0, f - grabF), fps, config: { damping: 14, stiffness: 200 } });
                  ty = -140 * p;
                  rotZ = -10 * p;
                  sx = 1 + 0.14 * p;
                  sy = 1 + 0.14 * p;
                }
                // 1: R -> THROW / FLING (velocity slingshot shear)
                if (idx === 1 && f >= flingF) {
                  const u = Math.min(1, (f - flingF) / 36);
                  const arc = Math.sin(u * Math.PI);
                  tx = arc * 150;
                  ty = -arc * 220;
                  skewX = -arc * 32;
                  sx = 1 + arc * 0.28;
                  rotZ = arc * 22;
                }
                // 2: A -> TWIST (helical 3D torque rotation)
                if (idx === 2 && f >= twistF) {
                  const p = spring({ frame: Math.max(0, f - twistF), fps, config: { damping: 12, stiffness: 160 } });
                  rotY = p * 360;
                  rotX = Math.sin(p * Math.PI) * 34;
                  skewX = Math.sin(p * Math.PI) * 22;
                }
                // 3: F -> INFLATE (pillowy balloon bulge)
                if (idx === 3 && f >= inflateF) {
                  const p = spring({ frame: Math.max(0, f - inflateF), fps, config: { damping: 10, stiffness: 180 } });
                  sx = 1 + p * 0.48;
                  sy = 1 + p * 0.36;
                  ty = -45 * p;
                }
                // 4: T (and whole word) -> MELT (vertical thermal gravity sag)
                if (f >= meltF) {
                  const extra = idx === 4 ? 1.0 : 0.45;
                  sy *= 1 + meltAmt * 0.72 * extra;
                  ty += meltAmt * 110 * extra;
                }

                const highlight =
                  (activeTool === "GRAB" && idx === 0) ||
                  (activeTool === "THROW" && idx === 1) ||
                  (activeTool === "TWIST" && idx === 2) ||
                  (activeTool === "INFLATE" && idx === 3) ||
                  (activeTool === "MELT" && idx === 4);

                return (
                  <div
                    key={idx}
                    style={{
                      position: "relative",
                      transform: `translate3d(${tx}px, ${ty}px, 0)`,
                      transformOrigin: "center top",
                    }}
                  >
                    {highlight && (
                      <div
                        style={{
                          position: "absolute",
                          top: -54,
                          left: "50%",
                          transform: "translateX(-50%)",
                          padding: "6px 14px",
                          borderRadius: 999,
                          background: C.acc,
                          color: C.accInk,
                          fontFamily: fMono,
                          fontSize: 13,
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {activeTool}
                      </div>
                    )}
                    <Extruded3DText
                      text={ch}
                      fontSize={164}
                      fontFamily={fDisp}
                      material={f >= meltF ? "liquid" : highlight ? "chrome" : "glass"}
                      depth={12}
                      rotY={rotY}
                      rotX={rotX}
                      rotZ={rotZ}
                      skewX={skewX}
                      scaleX={sx}
                      scaleY={sy}
                      absFrame={absFrame}
                    />
                  </div>
                );
              })}
            </div>

            {/* Authentic Typecraft Bottom Sculpt Dock */}
            <div
              style={{
                display: "flex",
                gap: 12,
                padding: "16px 20px",
                borderRadius: 999,
                border: `1px solid ${C.lineStrong}`,
                background: C.glass,
              }}
            >
              {(["GRAB", "THROW", "TWIST", "INFLATE", "MELT"] as const).map((tool) => (
                <StudioPill
                  key={tool}
                  label={tool}
                  active={activeTool === tool}
                  style={{ padding: "11px 22px", fontSize: 16 }}
                />
              ))}
            </div>
          </div>
        )}
      </AbsoluteFill>
    </TransitionRig>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 03 · 15 FONTS + 9 GLSL SHADERS ("Morph 15 fonts... Chrome, Glass, Liquid, Rubber, Ice")
//  Enter: LIQUID DISPLACEMENT WIPE · Exit: KINETIC SPLIT-CURTAIN WIPE
// ─────────────────────────────────────────────────────────────
export const FontsMaterialsScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();

  const shaderStart = ccue("materials", 20.68);
  const inShaders = f >= shaderStart;

  // Fast 60 FPS font morph cycling through Typecraft's real font families
  const fontIdx = Math.min(FONT_ROSTER.length - 1, Math.floor(f / 26) % FONT_ROSTER.length);
  const curFont = FONT_ROSTER[fontIdx];

  // Exact timestamped shader switches matching spoken words:
  // Chrome (20.68) -> Glass (22.05) -> Liquid (23.22) -> Rubber (23.90) -> Ice (24.52)
  const mat: MaterialSkin =
    f >= ccue("materials", 24.52)
      ? "ice"
      : f >= ccue("materials", 23.9)
      ? "rubber"
      : f >= ccue("materials", 23.22)
      ? "liquid"
      : f >= ccue("materials", 22.05)
      ? "glass"
      : "chrome";

  const matMeta: Record<MaterialSkin, { title: string; spec: string }> = {
    chrome: { title: "CHROME", spec: "MIRROR FRESNEL · SPECULAR" },
    glass: { title: "GLASS", spec: "CHROMATIC DISPERSION · REFRACTIVE" },
    liquid: { title: "LIQUID", spec: "RIPPLE HARMONICS · FLUID WOBBLE" },
    rubber: { title: "RUBBER", spec: "HIGH RESTITUTION · SOFT BODY" },
    ice: { title: "ICE", spec: "CRYSTALLINE FRACTURE · SCATTER" },
  };

  // Liquid shader live ripple + rubber soft-body wobble
  const isLiq = inShaders && mat === "liquid";
  const isRub = inShaders && mat === "rubber";
  const rubSX = isRub ? 1 + Math.sin(f * 0.42) * 0.16 : 1;
  const rubSY = isRub ? 1 - Math.sin(f * 0.42) * 0.14 : 1;

  return (
    <TransitionRig absFrame={absFrame} dur={dur} enterMode="liquid" exitMode="curtain" idSeed="materials">
      <AbsoluteFill style={{ background: C.bg, color: C.ink }}>
        <StudioBackdrop
          toolLabel={inShaders ? `GLSL // ${matMeta[mat].title}` : "15+ FOUNDRY FONTS"}
          rightBadge={inShaders ? "CUSTOM SHADER PASS" : ".TTF · .OTF · .WOFF2"}
        />

        {isLiq && (
          <svg width={0} height={0} style={{ position: "absolute" }}>
            <defs>
              <filter id="tc-shader-liq" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency={`${0.014 + Math.sin(f * 0.14) * 0.005} 0.025`}
                  numOctaves={2}
                  seed={11}
                  result="n"
                />
                <feDisplacementMap in="SourceGraphic" in2="n" scale={26} xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>
        )}

        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "215px 52px 150px 52px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Top Section Title */}
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.26em", color: C.acc }}>
              {inShaders ? "PHYSICALLY-INSPIRED GLSL MATERIALS" : "CURATED ROSTER + CUSTOM FONT DROP"}
            </div>
            <div style={{ fontFamily: fDisp, fontSize: 58, fontWeight: 800, marginTop: 12 }}>
              {inShaders ? matMeta[mat].title : "15+ FONTS"}
            </div>
            <div style={{ fontFamily: fMono, fontSize: 17, color: C.dim, letterSpacing: "0.2em", marginTop: 8 }}>
              {inShaders ? matMeta[mat].spec : `${curFont.name.toUpperCase()} · ${curFont.tag}`}
            </div>
          </div>

          {/* Giant Morphing Center Typography Stage */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 560,
              borderRadius: 28,
              border: `1px solid ${C.lineStrong}`,
              background: `radial-gradient(circle at 50% 42%, rgba(169,198,255,0.12) 0%, ${C.panelSolid} 72%)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
              overflow: "hidden",
              filter: isLiq ? "url(#tc-shader-liq)" : undefined,
            }}
          >
            <Extruded3DText
              text={inShaders ? matMeta[mat].title : "FORM"}
              fontSize={inShaders ? 132 : 168}
              fontFamily={inShaders ? fDisp : curFont.family}
              material={inShaders ? mat : "chrome"}
              depth={12}
              rotY={Math.sin(f * 0.06) * 16}
              rotX={Math.cos(f * 0.05) * 8}
              scaleX={rubSX}
              scaleY={rubSY}
              absFrame={absFrame}
            />

            {!inShaders && (
              <div
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  border: `1px dashed ${C.acc}`,
                  background: C.accSoft,
                  fontFamily: fMono,
                  fontSize: 18,
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  color: C.acc,
                }}
              >
                ✦ DROP .TTF / .OTF / .WOFF2 TO EXTRUDE LIVE
              </div>
            )}
          </div>

          {/* Bottom Interactive Roster / Material Switcher */}
          {!inShaders ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
              {FONT_ROSTER.slice(0, 6).map((fItem, i) => (
                <StudioPill
                  key={fItem.name}
                  label={fItem.name}
                  active={i === fontIdx % 6}
                  style={{ fontSize: 15, padding: "10px 20px" }}
                />
              ))}
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                gap: 12,
                padding: "16px 20px",
                borderRadius: 999,
                border: `1px solid ${C.lineStrong}`,
                background: C.glass,
              }}
            >
              {(["chrome", "glass", "liquid", "rubber", "ice"] as MaterialSkin[]).map((mKey) => (
                <StudioPill
                  key={mKey}
                  label={mKey}
                  active={mat === mKey}
                  style={{ padding: "11px 22px", fontSize: 16 }}
                />
              ))}
            </div>
          )}
        </div>
      </AbsoluteFill>
    </TransitionRig>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 04 · PHYSICS FORCES & PARTICLE SHATTER MORPH
//  Enter: KINETIC SPLIT-CURTAIN · Exit: CIRCULAR IRIS APERTURE WIPE
// ─────────────────────────────────────────────────────────────
export const PhysicsParticleScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();

  const magF = ccue("physics", 26.94);
  const orbF = ccue("physics", 27.71);
  const windF = ccue("physics", 28.28);
  const shatterF = ccue("physics", 29.85);
  const reformF = ccue("physics", 32.0);

  const inShatter = f >= shatterF;
  const forceMode = f >= windF ? "WIND + CHAOS" : f >= orbF ? "ORBIT" : f >= magF ? "MAGNET" : "GRAVITY";

  const word = "KINETIC".split("");

  // 110 deterministic particles exploding from SHAPE -> vortex -> morphing into BREAK
  const shP = interpolate(f, [shatterF, shatterF + 95], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const refP = interpolate(f, [reformF, reformF + 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const easeRef = 1 - Math.pow(1 - refP, 3);

  return (
    <TransitionRig absFrame={absFrame} dur={dur} enterMode="curtain" exitMode="iris" idSeed="physics">
      <AbsoluteFill style={{ background: C.bg, color: C.ink }}>
        <StudioBackdrop
          toolLabel={inShatter ? "GPU PARTICLE MORPH" : `FORCE // ${forceMode}`}
          rightBadge={inShatter ? "[B] SHATTER → [R] REBUILD" : "6 KINETIC FORCES"}
        />

        {!inShatter ? (
          /* 25.51-29.85s: Live Kinetic Forces Simulation (Gravity, Magnet, Orbit, Wind/Chaos) */
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "210px 44px 150px 44px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.26em", color: C.acc }}>
                PHYSICAL FORCE FIELDS
              </div>
              <div style={{ fontFamily: fDisp, fontSize: 64, fontWeight: 800, marginTop: 12 }}>
                {forceMode}
              </div>
            </div>

            {/* Interactive Force Arena */}
            <div style={{ position: "relative", width: 960, height: 760 }}>
              {/* Magnetic / Orbital vector guide rings */}
              {(forceMode === "MAGNET" || forceMode === "ORBIT") && (
                <>
                  {[220, 350, 480].map((size) => (
                    <div
                      key={size}
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: size,
                        height: size,
                        marginLeft: -size / 2,
                        marginTop: -size / 2,
                        borderRadius: "50%",
                        border: `1.5px dashed ${C.acc}`,
                        opacity: 0.32,
                      }}
                    />
                  ))}
                </>
              )}

              {word.map((ch, idx) => {
                let x = 80 + idx * 130;
                let y = 340;
                let rotZ = 0;
                let skewX = 0;
                let sc = 1;

                if (forceMode === "GRAVITY") {
                  const drop = Math.min(1, f / 38);
                  y = 140 + drop * drop * 380 + Math.sin(idx * 1.4) * 28;
                  rotZ = (idx - 3) * 5;
                } else if (forceMode === "MAGNET") {
                  const angle = (idx / word.length) * Math.PI * 2 + (f - magF) * 0.04;
                  x = 435 + Math.cos(angle) * 185;
                  y = 320 + Math.sin(angle) * 185;
                  rotZ = (angle * 180) / Math.PI;
                } else if (forceMode === "ORBIT") {
                  const angle = (idx / word.length) * Math.PI * 2 + (f - orbF) * 0.11;
                  x = 435 + Math.cos(angle) * 355;
                  y = 320 + Math.sin(angle) * 165;
                  sc = 0.78 + (Math.sin(angle) + 1) * 0.22;
                } else {
                  // WIND + CHAOS
                  const wF = f - windF;
                  x = 80 + idx * 126 + Math.sin(wF * 0.18 + idx) * 95;
                  y = 310 + Math.cos(wF * 0.21 + idx * 1.7) * 195;
                  skewX = -28;
                  rotZ = Math.sin(wF * 0.14 + idx * 2) * 34;
                }

                return (
                  <div key={idx} style={{ position: "absolute", left: x, top: y }}>
                    <Extruded3DText
                      text={ch}
                      fontSize={120}
                      fontFamily={fDisp}
                      material={forceMode === "MAGNET" ? "ice" : "chrome"}
                      depth={10}
                      rotZ={rotZ}
                      skewX={skewX}
                      scaleX={sc}
                      scaleY={sc}
                      absFrame={absFrame}
                    />
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              {(["GRAVITY", "MAGNET", "ORBIT", "WIND + CHAOS"] as const).map((fm) => (
                <StudioPill key={fm} label={fm} active={forceMode === fm} style={{ fontSize: 15, padding: "11px 20px" }} />
              ))}
            </div>
          </div>
        ) : (
          /* 29.85-34.37s: Particle Shatter Explosion & Word Morph (SHAPE -> particles -> BREAK) */
          <div style={{ position: "absolute", inset: 0 }}>
            <div style={{ position: "absolute", top: 220, left: 56, right: 56, textAlign: "center" }}>
              <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.26em", color: C.acc }}>
                {refP > 0.35 ? "MAGNETIC REBUILD · WORD MORPH" : "PARTICLE TEXT DISSOLUTION"}
              </div>
              <div style={{ fontFamily: fDisp, fontSize: 54, fontWeight: 800, marginTop: 12 }}>
                {refP > 0.35 ? "MORPH BACK TOGETHER" : "SHATTER INTO PARTICLES"}
              </div>
            </div>

            {/* Expanding shockwave ring on shatter */}
            {shP < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 120 + shP * 1100,
                  height: 120 + shP * 1100,
                  marginLeft: -(60 + shP * 550),
                  marginTop: -(60 + shP * 550),
                  borderRadius: "50%",
                  border: `3px solid ${C.acc}`,
                  opacity: 1 - shP / 0.7,
                }}
              />
            )}

            {/* 110 swirling GPU-style particles flying outward then converging */}
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              {Array.from({ length: 110 }).map((_, i) => {
                const ang = crnd(i * 13.7) * Math.PI * 2 + shP * 1.8;
                const maxR = 120 + crnd(i * 29.3) * 460;
                const spread = Math.sin(shP * Math.PI * 0.75) * (1 - easeRef);
                const r = maxR * spread;
                const px = 540 + Math.cos(ang) * r + (crnd(i * 5.1) - 0.5) * 480 * (1 - spread);
                const py = 960 + Math.sin(ang) * r + (crnd(i * 8.9) - 0.5) * 140 * (1 - spread);
                const sz = 4 + crnd(i * 3.3) * 10;
                const op = Math.max(0.15, (1 - easeRef * 0.85));
                return (
                  <rect
                    key={i}
                    x={px}
                    y={py}
                    width={sz}
                    height={sz}
                    rx={i % 3 === 0 ? sz : 1}
                    fill={i % 3 === 0 ? C.acc : C.ink}
                    opacity={op}
                  />
                );
              })}
            </svg>

            {/* Morphed word emerging cleanly from particle cloud */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {shP < 0.25 && (
                <div style={{ opacity: 1 - shP * 4, transform: `scale(${1 + shP * 0.6})` }}>
                  <Extruded3DText text="SHAPE" fontSize={160} material="glass" depth={10} absFrame={absFrame} />
                </div>
              )}
              {refP > 0.15 && (
                <div style={{ opacity: easeRef, transform: `scale(${0.7 + easeRef * 0.3})` }}>
                  <Extruded3DText text="BREAK" fontSize={170} material="chrome" depth={14} absFrame={absFrame} />
                </div>
              )}
            </div>

            <div
              style={{
                position: "absolute",
                left: 56,
                right: 56,
                bottom: 160,
                display: "flex",
                justifyContent: "center",
                gap: 18,
              }}
            >
              <StudioPill label="SHAPE" active={shP < 0.4} />
              <StudioPill label="→ PARTICLES →" active={shP >= 0.4 && refP < 0.4} />
              <StudioPill label="BREAK" active={refP >= 0.4} />
            </div>
          </div>
        )}
      </AbsoluteFill>
    </TransitionRig>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 05 · TIMELINE REVERSE SCRUB & CLIENT-SIDE MULTI-EXPORT
//  Enter: CIRCULAR IRIS APERTURE · Exit: 3D PERSPECTIVE BARREL FLIP
// ─────────────────────────────────────────────────────────────
export const TimelineExportScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { beat } = getTypecraftPulse(absFrame);

  const revF = ccue("export", 35.72);
  const expF = ccue("export", 37.82);
  const inExport = f >= expF;

  // Timeline scrub runs forward then violently reverses during "scrub the live timeline in reverse"
  const revP = interpolate(f, [revF, expF - 12], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scrubPos = f < revF ? interpolate(f, [0, revF], [0.25, 1], { extrapolateRight: "clamp" }) : revP;
  const isReversing = f >= revF && !inExport;

  const formats = [
    { name: "MP4 / WEBM", sub: "9:16 · 16:9 · 1:1 VIDEO", at: ccue("export", 38.6) },
    { name: "ANIMATED GIF", sub: "OPTIMIZED SOCIAL LOOPS", at: ccue("export", 40.0) },
    { name: "ALPHA PNG", sub: "TRANSPARENT HIGH-RES", at: ccue("export", 40.8) },
    { name: "VECTOR SVG", sub: "CLEAN GEOMETRIC PATHS", at: ccue("export", 42.1) },
  ];

  return (
    <TransitionRig absFrame={absFrame} dur={dur} enterMode="iris" exitMode="barrel" idSeed="export">
      <AbsoluteFill style={{ background: C.bg, color: C.ink }}>
        <StudioBackdrop
          toolLabel={inExport ? "CLIENT-SIDE EXPORT" : isReversing ? "◀ REVERSE SCRUB" : "BEAT SYNC · TIMELINE"}
          rightBadge={inExport ? "ZERO CLOUD QUEUE" : "LIVE TAKE REC"}
          recActive={!inExport}
        />

        {!inExport ? (
          /* 34.37-37.82s: Cinema Mode Beat-Synced Reverse Timeline Rewind */
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "210px 54px 150px 54px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.24em", color: isReversing ? C.rec : C.acc }}>
                {isReversing ? "◀ REWINDING LIVE TAKE" : "BEAT-SYNCED CHOREOGRAPHY"}
              </div>
              <div style={{ fontFamily: fDisp, fontSize: 58, fontWeight: 800, marginTop: 12 }}>
                {isReversing ? "SCRUB IN REVERSE" : "SYNC TO YOUR BEAT"}
              </div>
            </div>

            {/* Cinema Mode letterboxed viewport with live reversing warped 3D text */}
            <div
              style={{
                width: "100%",
                height: 620,
                borderRadius: 24,
                border: `2px solid ${isReversing ? C.rec : C.lineStrong}`,
                background: C.black,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
              }}
            >
              {/* Cinema top letterbox bar */}
              <div
                style={{
                  height: 54,
                  background: C.panelSolid,
                  borderBottom: `1px solid ${C.line}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 24px",
                  fontFamily: fMono,
                  fontSize: 15,
                  color: C.dim,
                }}
              >
                <span>CINEMA MODE // 60 FPS</span>
                <span style={{ color: isReversing ? C.rec : C.acc }}>
                  {isReversing ? "◀ -2.0× REV" : "● BEAT LOCKED"}
                </span>
              </div>

              <div style={{ flex: 1, display: "grid", placeItems: "center" }}>
                <Extruded3DText
                  text="MOTION"
                  fontSize={134}
                  fontFamily={fDisp}
                  material="chrome"
                  depth={12}
                  rotY={(scrubPos - 0.5) * 65}
                  rotZ={(scrubPos - 0.5) * 24}
                  skewX={(scrubPos - 0.5) * -28}
                  scaleX={1 + beat * 0.08}
                  scaleY={1 + beat * 0.08}
                  absFrame={absFrame}
                />
              </div>

              {/* Cinema bottom letterbox bar */}
              <div style={{ height: 54, background: C.panelSolid, borderTop: `1px solid ${C.line}` }} />
            </div>

            {/* Authentic Typecraft #tl Timeline Scrubber Bar from src/head.html */}
            <div
              style={{
                width: "100%",
                padding: "24px 28px",
                borderRadius: 20,
                border: `1px solid ${C.lineStrong}`,
                background: C.glass,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 12 }}>
                  <StudioPill label="◀ REV" active={isReversing} style={{ padding: "8px 18px", fontSize: 15 }} />
                  <StudioPill label="▶ PLAY" active={!isReversing} style={{ padding: "8px 18px", fontSize: 15 }} />
                  <StudioPill label="LOOP" style={{ padding: "8px 18px", fontSize: 15 }} />
                </div>
                <span style={{ fontFamily: fMono, fontSize: 22, fontWeight: 700, color: C.acc }}>
                  {(scrubPos * 4.8).toFixed(1)}s / 4.8s
                </span>
              </div>

              <div style={{ position: "relative", height: 12, borderRadius: 99, background: C.line }}>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${scrubPos * 100}%`,
                    borderRadius: 99,
                    background: isReversing ? C.rec : C.acc,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: `${scrubPos * 100}%`,
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: C.ink,
                    border: `4px solid ${isReversing ? C.rec : C.acc}`,
                  }}
                />
              </div>
            </div>
          </div>
        ) : (
          /* 37.82-43.73s: Instant Client-Side Multi-Format Export Grid */
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "215px 54px 150px 54px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: fMono, fontSize: 18, letterSpacing: "0.26em", color: C.acc }}>
                BROWSER WEBGL FRAME CAPTURE
              </div>
              <div style={{ fontFamily: fDisp, fontSize: 64, fontWeight: 800, marginTop: 12, lineHeight: 1.05 }}>
                EXPORT DIRECTLY
              </div>
            </div>

            {/* 2×2 Architectural Export Format Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
              {formats.map((fmt, idx) => {
                const on = f >= fmt.at;
                return (
                  <div
                    key={fmt.name}
                    style={{
                      padding: "46px 32px",
                      borderRadius: 24,
                      border: `2px solid ${on ? C.acc : C.line}`,
                      background: on ? C.accSoft : C.panelSolid,
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                      transform: `scale(${on ? 1 : 0.94})`,
                      opacity: on ? 1 : 0.45,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: fMono, fontSize: 15 }}>
                      <span style={{ color: C.acc }}>0{idx + 1}</span>
                      <span style={{ color: on ? C.ink : C.faint }}>{on ? "READY ✓" : "FORMAT"}</span>
                    </div>
                    <div style={{ fontFamily: fDisp, fontSize: 34, fontWeight: 800, color: C.ink, lineHeight: 1.08 }}>
                      {fmt.name}
                    </div>
                    <div style={{ fontFamily: fMono, fontSize: 15, color: C.dim, letterSpacing: "0.10em" }}>
                      {fmt.sub}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "24px 32px",
                borderRadius: 18,
                border: `1px solid ${C.lineStrong}`,
                background: C.glass,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: fMono,
                fontSize: 18,
              }}
            >
              <span style={{ color: C.ink }}>100% LOCAL IN YOUR BROWSER</span>
              <span style={{ color: C.acc, fontWeight: 700 }}>ZERO CLOUD QUEUE</span>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </TransitionRig>
  );
};

// ─────────────────────────────────────────────────────────────
//  SEQ 06 · CLIMAX ("Shape words. Break rules. Launch Typecraft...")
//  Enter: 3D BARREL FLIP · Mid: SLIT-SCAN SHUTTER -> Z-PULLBACK MONOLITH
// ─────────────────────────────────────────────────────────────
export const ShapeBreakCtaScene: React.FC<SceneProps> = ({ absFrame, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beat } = getTypecraftPulse(absFrame);

  const breakF = ccue("cta", 45.12);
  const finalF = ccue("cta", 46.3);

  const breakP = spring({ frame: Math.max(0, f - breakF), fps, config: { damping: 16, stiffness: 280 } });
  const finalP = spring({ frame: Math.max(0, f - finalF), fps, config: { damping: 18, stiffness: 200, mass: 0.85 } });

  return (
    <TransitionRig absFrame={absFrame} dur={dur} enterMode="barrel" exitMode="none" idSeed="cta">
      <AbsoluteFill style={{ background: C.bg, color: C.ink }}>
        <StudioBackdrop
          toolLabel={f >= finalF ? "LAUNCH STUDIO" : "MANIFESTO"}
          rightBadge="ZERO BACKEND · MIT"
        />

        {f < breakF ? (
          /* 43.73-45.12s: "Shape words." */
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
            }}
          >
            <Extruded3DText text="SHAPE" fontSize={174} material="chrome" depth={14} rotY={-12} absFrame={absFrame} />
            <Extruded3DText text="WORDS." fontSize={164} material="glass" depth={10} rotY={12} absFrame={absFrame} />
          </div>
        ) : f < finalF ? (
          /* 45.12-46.30s: "Break rules." — cracked diagonal split offset */
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
            }}
          >
            <div style={{ transform: `translateX(${-48 * breakP}px) rotate(${-5 * breakP}deg)` }}>
              <Extruded3DText text="BREAK" fontSize={178} material="chrome" depth={14} skewX={-12} absFrame={absFrame} />
            </div>
            <div style={{ width: "86%", height: 4, background: C.acc, transform: "rotate(-4deg)" }} />
            <div style={{ transform: `translateX(${52 * breakP}px) rotate(${4 * breakP}deg)` }}>
              <Extruded3DText text="RULES." fontSize={174} material="ice" depth={12} skewX={12} absFrame={absFrame} />
            </div>
          </div>
        ) : (
          /* 46.30-52.00s: Monumental Chrome TYPECRAFT Lockup & typecraft1.vercel.app CTA */
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "210px 52px 110px 52px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 42,
              textAlign: "center",
              transform: `scale(${interpolate(finalP, [0, 1], [1.26, 1])})`,
            }}
          >
            <div style={{ fontFamily: fMono, fontSize: 19, fontWeight: 700, letterSpacing: "0.30em", color: C.acc }}>
              SHAPE WORDS · BREAK RULES
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <Extruded3DText
                text="TYPECRAFT"
                fontSize={100}
                fontFamily={fDisp}
                material="chrome"
                depth={14}
                rotY={Math.sin(f * 0.05) * 10}
                absFrame={absFrame}
              />
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <StudioPill label="15+ FONTS" style={{ fontSize: 15, padding: "10px 20px" }} />
              <StudioPill label="9 GLSL SHADERS" style={{ fontSize: 15, padding: "10px 20px" }} />
              <StudioPill label="MP4 · GIF · SVG" style={{ fontSize: 15, padding: "10px 20px" }} />
            </div>

            {/* Authentic Typecraft .cta.primary pill (#A9C6FF) */}
            <div
              style={{
                marginTop: 12,
                padding: "24px 68px",
                borderRadius: 999,
                background: C.acc,
                color: C.accInk,
                fontFamily: fDisp,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: "0.14em",
                transform: `scale(${1 + beat * 0.03})`,
                boxShadow: "0 18px 50px rgba(169, 198, 255, 0.28)",
              }}
            >
              START CRAFTING
            </div>

            {/* High-Contrast Studio Domain Bar */}
            <div
              style={{
                width: "100%",
                maxWidth: 920,
                padding: "28px 34px",
                borderRadius: 20,
                background: C.ink,
                color: C.accInk,
                fontFamily: fMono,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: "0.02em",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span>typecraft1.vercel.app</span>
              <span style={{ color: "#2D52A0", fontSize: 40 }}>↗</span>
            </div>

            <div
              style={{
                position: "absolute",
                left: 54,
                right: 54,
                bottom: 64,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: fMono,
                fontSize: 16,
                letterSpacing: "0.18em",
                color: C.faint,
              }}
            >
              <span>GRAB A LETTER. THROW IT.</span>
              <span style={{ color: C.dim }}>BY TEJA PRIYAN</span>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </TransitionRig>
  );
};
