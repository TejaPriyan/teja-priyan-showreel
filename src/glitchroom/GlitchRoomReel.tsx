import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { GlitchShutter } from "./kit";
import {
  CalmTrapScene,
  CollapseRoomsScene,
  CorruptEngineScene,
  EscapeCtaScene,
  PureCodeEndingsScene,
  RoomsAScene,
  RoomsBScene,
} from "./scenes";
import { G, GT, GVO_OFF, gvo } from "./theme";

export type GlitchRoomReelProps = {
  voiceover?: string;
  music?: string;
  voVolume?: number;
  musicVolume?: number;
};

type Gfx =
  | "click"
  | "shutter"
  | "zdive"
  | "corrupt"
  | "eye_sting"
  | "pad_tone"
  | "rewind"
  | "slam";

// 60 FPS procedural SFX locked to exact voice pauses, Z-axis zoom dives, & glitch-shutters
const SFX_CUES: [number, Gfx, number][] = [
  // Seq 01: Calm Trap -> Click -> First glitch tear -> Z-Dive #1 through [ ENTER ]
  [gvo(3.68), "click", 0.72],
  [gvo(3.75), "shutter", 0.56],
  [gvo(4.24), "corrupt", 0.44],
  [gvo(6.54), "zdive", 0.64],
  [gvo(6.70), "shutter", 0.55],

  // Seq 02: Corruption Engine -> Crash Dialog -> Door -> Z-Dive #2 through #door
  [gvo(10.85), "corrupt", 0.45],
  [gvo(12.45), "shutter", 0.50],
  [gvo(13.15), "click", 0.55],
  [gvo(13.84), "zdive", 0.68],
  [gvo(14.00), "shutter", 0.58],

  // Seq 03: Collapse -> 08 Hidden Rooms -> Z-Dive #3 into Room 02
  [gvo(14.18), "slam", 0.52],
  [gvo(18.02), "zdive", 0.62],
  [gvo(18.18), "shutter", 0.54],

  // Seq 04: Room 02 Windows -> Z-dive -> Room 03 Observer -> Z-dive -> Room 04 Patrol
  [gvo(20.06), "zdive", 0.56],
  [gvo(20.22), "shutter", 0.50],
  [gvo(20.68), "eye_sting", 0.52],
  [gvo(22.60), "zdive", 0.58],
  [gvo(22.76), "shutter", 0.50],
  [gvo(23.62), "click", 0.55],
  [gvo(24.52), "zdive", 0.62],
  [gvo(24.68), "shutter", 0.54],

  // Seq 05: Room 05 Choir -> Room 06 Reflection -> Room 07 Lights -> Room 08 Rewind
  [gvo(25.00), "pad_tone", 0.42],
  [gvo(25.35), "pad_tone", 0.44],
  [gvo(26.20), "zdive", 0.54],
  [gvo(26.36), "shutter", 0.48],
  [gvo(28.64), "zdive", 0.54],
  [gvo(28.80), "shutter", 0.48],
  [gvo(29.25), "pad_tone", 0.38],
  [gvo(29.85), "pad_tone", 0.40],
  [gvo(30.70), "zdive", 0.56],
  [gvo(30.86), "shutter", 0.50],
  [gvo(31.20), "rewind", 0.62],
  [gvo(33.68), "zdive", 0.64],
  [gvo(33.84), "shutter", 0.56],

  // Seq 06: Pure Code -> 7 Endings -> Z-Dive #6
  [gvo(36.15), "corrupt", 0.36],
  [gvo(40.30), "shutter", 0.62],
  [gvo(40.62), "click", 0.44],
  [gvo(41.25), "click", 0.44],
  [gvo(41.88), "click", 0.44],
  [gvo(42.44), "zdive", 0.64],
  [gvo(42.60), "shutter", 0.60],

  // Seq 07: Climax Pause -> Explosive Invert Monolith Reveal
  [gvo(44.20), "shutter", 0.68],
  [gvo(44.24), "slam", 0.78],
];

// Glitch-shutter transition points connecting every Z-dive & major visual cut
const SHUTTERS: [number, number, boolean][] = [
  [gvo(3.72), 10, false],
  [gvo(6.68), 14, true],
  [gvo(12.45), 8, false],
  [gvo(13.98), 14, true],
  [gvo(18.16), 12, true],
  [gvo(20.18), 10, false],
  [gvo(22.72), 10, false],
  [gvo(24.65), 12, true],
  [gvo(26.32), 9, false],
  [gvo(28.76), 9, false],
  [gvo(30.82), 10, false],
  [gvo(33.81), 14, true],
  [gvo(40.28), 12, true],
  [gvo(42.57), 14, true],
  [gvo(44.19), 14, true],
];

export const GlitchRoomReel: React.FC<GlitchRoomReelProps> = ({
  voiceover = "audio/glitchroom_vo.mp3",
  music = "audio/glitchroom_music.wav",
  voVolume = 1,
  musicVolume = 0.24,
}) => {
  const absFrame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: G.black }}>
      {music && <Audio src={staticFile(music)} volume={musicVolume} />}
      {voiceover && (
        <Sequence from={GVO_OFF}>
          <Audio src={staticFile(voiceover)} volume={voVolume} />
        </Sequence>
      )}

      {SFX_CUES.map(([at, name, vol], i) => (
        <Sequence key={i} from={Math.max(0, at)} durationInFrames={90}>
          <Audio src={staticFile(`audio/glitchroom_sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}

      <Sequence from={GT.calm.s} durationInFrames={GT.calm.d}>
        <CalmTrapScene absFrame={absFrame} dur={GT.calm.d} />
      </Sequence>
      <Sequence from={GT.corrupt.s} durationInFrames={GT.corrupt.d}>
        <CorruptEngineScene absFrame={absFrame} dur={GT.corrupt.d} />
      </Sequence>
      <Sequence from={GT.collapse.s} durationInFrames={GT.collapse.d}>
        <CollapseRoomsScene absFrame={absFrame} dur={GT.collapse.d} />
      </Sequence>
      <Sequence from={GT.roomsA.s} durationInFrames={GT.roomsA.d}>
        <RoomsAScene absFrame={absFrame} dur={GT.roomsA.d} />
      </Sequence>
      <Sequence from={GT.roomsB.s} durationInFrames={GT.roomsB.d}>
        <RoomsBScene absFrame={absFrame} dur={GT.roomsB.d} />
      </Sequence>
      <Sequence from={GT.code.s} durationInFrames={GT.code.d}>
        <PureCodeEndingsScene absFrame={absFrame} dur={GT.code.d} />
      </Sequence>
      <Sequence from={GT.cta.s} durationInFrames={GT.cta.d}>
        <EscapeCtaScene absFrame={absFrame} dur={GT.cta.d} />
      </Sequence>

      {/* Razor-sharp Glitch-Shutter cuts layered over every Z-dive seam */}
      {SHUTTERS.map(([at, dur, heavy], idx) => (
        <GlitchShutter key={idx} absFrame={absFrame} at={at} dur={dur} heavy={heavy} />
      ))}
    </AbsoluteFill>
  );
};
