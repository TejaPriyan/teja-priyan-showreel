import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { M, MT, MVO_OFF, mvo } from "./theme";
import { BenchM, CtaM, GrpoM, HookM, IdentityM, SqlLabM } from "./scenes";

export type TejaModelReelProps = {
  voiceover?: string;
  music?: string;
  voVolume?: number;
  musicVolume?: number;
};

type Mfx = "drop" | "whoosh" | "key" | "pass" | "bar_rise" | "resolve";

// Precision SFX cues synced to VO beats and chapter wipes in tejamodel_vo.mp3
const SFX_CUES: [number, Mfx, number][] = [
  // Scene 1: Hook & TEJAPRIYAN-8B letter drop
  [4, "drop", 0.56],
  [mvo(2.0), "key", 0.48],
  [mvo(5.15), "whoosh", 0.52],

  // Scene 2: Qwen3-8B -> LoRA Rank 16 & identity weights
  [mvo(6.2), "key", 0.44],
  [mvo(9.35), "pass", 0.50],
  [mvo(13.14), "whoosh", 0.54],

  // Scene 3: GRPO curve & +1.0 execution reward
  [mvo(13.8), "bar_rise", 0.46],
  [mvo(17.0), "key", 0.42],
  [mvo(20.9), "pass", 0.62],
  [mvo(23.8), "whoosh", 0.54],

  // Scene 4: WebAssembly SQL Lab <think> -> live rows
  [mvo(26.3), "key", 0.42],
  [mvo(27.5), "key", 0.44],
  [mvo(28.6), "pass", 0.60],
  [mvo(30.56), "whoosh", 0.54],

  // Scene 5: Spider benchmarks + retention + 4.7 GB GGUF
  [mvo(31.2), "bar_rise", 0.55],
  [mvo(34.8), "pass", 0.48],
  [mvo(37.6), "drop", 0.52],
  [mvo(40.95), "whoosh", 0.56],

  // Scene 6: ollama run + npx + live sandbox resolve
  [mvo(41.2), "key", 0.46],
  [mvo(43.6), "key", 0.48],
  [mvo(46.1), "resolve", 0.62],
];

export const TejaModelReel: React.FC<TejaModelReelProps> = ({
  voiceover = "audio/tejamodel_vo.mp3",
  music = "audio/tejamodel_music.wav",
  voVolume = 1,
  musicVolume = 0.22,
}) => {
  const absFrame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: M.bg }}>
      {music && <Audio src={staticFile(music)} volume={musicVolume} />}
      {voiceover && (
        <Sequence from={MVO_OFF}>
          <Audio src={staticFile(voiceover)} volume={voVolume} />
        </Sequence>
      )}

      {SFX_CUES.map(([at, name, vol], i) => (
        <Sequence key={i} from={Math.max(0, at)} durationInFrames={60}>
          <Audio src={staticFile(`audio/tejamodel_sfx/${name}.wav`)} volume={vol} />
        </Sequence>
      ))}

      <Sequence from={MT.hook.s} durationInFrames={MT.hook.d}>
        <HookM absFrame={absFrame} dur={MT.hook.d} />
      </Sequence>
      <Sequence from={MT.identity.s} durationInFrames={MT.identity.d}>
        <IdentityM absFrame={absFrame} dur={MT.identity.d} />
      </Sequence>
      <Sequence from={MT.grpo.s} durationInFrames={MT.grpo.d}>
        <GrpoM absFrame={absFrame} dur={MT.grpo.d} />
      </Sequence>
      <Sequence from={MT.sqllab.s} durationInFrames={MT.sqllab.d}>
        <SqlLabM absFrame={absFrame} dur={MT.sqllab.d} />
      </Sequence>
      <Sequence from={MT.bench.s} durationInFrames={MT.bench.d}>
        <BenchM absFrame={absFrame} dur={MT.bench.d} />
      </Sequence>
      <Sequence from={MT.cta.s} durationInFrames={MT.cta.d}>
        <CtaM absFrame={absFrame} dur={MT.cta.d} />
      </Sequence>
    </AbsoluteFill>
  );
};
