import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import {
  FontsMaterialsScene,
  HookPhysicsScene,
  PhysicsParticleScene,
  SculptWarpScene,
  ShapeBreakCtaScene,
  TimelineExportScene,
} from "./scenes";
import { C, CT, CVO_OFF, cvo } from "./theme";

export type TypecraftReelProps = {
  voiceover?: string;
  music?: string;
  voVolume?: number;
  musicVolume?: number;
};

type Tfx =
  | "drop_bounce"
  | "whip_warp"
  | "grab_fling"
  | "twist_inflate"
  | "liquid_wipe"
  | "font_click"
  | "glass_shatter"
  | "reverse_scrub"
  | "chrome_impact";

// 60 FPS precision SFX cues synced directly to voice pauses, deformers, & transitions
const SFX_CUES: [number, Tfx, number][] = [
  // Seq 01: Flat text rejection + Gravity bounce drop + Whip-Pan Warp #1
  [cvo(1.15), "font_click", 0.56],
  [cvo(2.64), "drop_bounce", 0.68],
  [cvo(3.22), "drop_bounce", 0.50],
  [cvo(6.74), "whip_warp", 0.66],

  // Seq 02: Meet Typecraft -> Grab, Throw, Twist, Inflate, Melt -> Liquid Wipe #2
  [cvo(7.14), "chrome_impact", 0.56],
  [cvo(11.98), "grab_fling", 0.54],
  [cvo(12.90), "whip_warp", 0.52],
  [cvo(13.68), "twist_inflate", 0.56],
  [cvo(14.38), "twist_inflate", 0.58],
  [cvo(15.16), "liquid_wipe", 0.58],
  [cvo(16.60), "liquid_wipe", 0.68],

  // Seq 03: 15 Fonts morph clicks + 5 Shader switches -> Curtain Wipe #3
  [cvo(17.10), "font_click", 0.42],
  [cvo(17.85), "font_click", 0.42],
  [cvo(18.60), "font_click", 0.42],
  [cvo(20.68), "chrome_impact", 0.48],
  [cvo(22.05), "font_click", 0.48],
  [cvo(23.22), "liquid_wipe", 0.46],
  [cvo(23.90), "twist_inflate", 0.46],
  [cvo(24.52), "font_click", 0.50],
  [cvo(25.36), "whip_warp", 0.62],

  // Seq 04: Gravity, Magnet, Orbit, Wind/Chaos -> Shatter & Morph -> Iris Wipe #4
  [cvo(25.72), "drop_bounce", 0.52],
  [cvo(26.94), "grab_fling", 0.52],
  [cvo(27.72), "whip_warp", 0.44],
  [cvo(29.86), "glass_shatter", 0.68],
  [cvo(32.02), "reverse_scrub", 0.54],
  [cvo(34.20), "whip_warp", 0.62],

  // Seq 05: Beat sync + Reverse timeline scrub + 4 export clicks -> 3D Barrel Flip #5
  [cvo(35.74), "reverse_scrub", 0.64],
  [cvo(38.60), "font_click", 0.48],
  [cvo(40.00), "font_click", 0.48],
  [cvo(40.80), "font_click", 0.48],
  [cvo(42.10), "font_click", 0.52],
  [cvo(43.58), "whip_warp", 0.64],

  // Seq 06: Shape words -> Break rules -> Monumental Chrome CTA reveal
  [cvo(43.92), "chrome_impact", 0.60],
  [cvo(45.12), "glass_shatter", 0.64],
  [cvo(46.28), "chrome_impact", 0.78],
];

export const TypecraftReel: React.FC<TypecraftReelProps> = ({
  voiceover = "audio/typecraft_vo.mp3",
  music = "audio/typecraft_music.wav",
  voVolume = 1,
  musicVolume = 0.24,
}) => {
  const absFrame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {music && <Audio src={staticFile(music)} volume={musicVolume} />}
      {voiceover && (
        <Sequence from={CVO_OFF}>
          <Audio src={staticFile(voiceover)} volume={voVolume} />
        </Sequence>
      )}

      {SFX_CUES.map(([at, name, vol], i) => (
        <Sequence key={i} from={Math.max(0, at)} durationInFrames={90}>
          <Audio src={staticFile(`audio/typecraft_sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}

      <Sequence from={CT.hook.s} durationInFrames={CT.hook.d}>
        <HookPhysicsScene absFrame={absFrame} dur={CT.hook.d} />
      </Sequence>
      <Sequence from={CT.sculpt.s} durationInFrames={CT.sculpt.d}>
        <SculptWarpScene absFrame={absFrame} dur={CT.sculpt.d} />
      </Sequence>
      <Sequence from={CT.materials.s} durationInFrames={CT.materials.d}>
        <FontsMaterialsScene absFrame={absFrame} dur={CT.materials.d} />
      </Sequence>
      <Sequence from={CT.physics.s} durationInFrames={CT.physics.d}>
        <PhysicsParticleScene absFrame={absFrame} dur={CT.physics.d} />
      </Sequence>
      <Sequence from={CT.export.s} durationInFrames={CT.export.d}>
        <TimelineExportScene absFrame={absFrame} dur={CT.export.d} />
      </Sequence>
      <Sequence from={CT.cta.s} durationInFrames={CT.cta.d}>
        <ShapeBreakCtaScene absFrame={absFrame} dur={CT.cta.d} />
      </Sequence>
    </AbsoluteFill>
  );
};
