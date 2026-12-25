import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { N, NT, NTOTAL, NVO_OFF, avo } from "./theme";
import { AnthropicN, CtaN, GoogleN, HookN, KlingN, OpenAiN } from "./scenes";

export interface AiNewsReelProps {
  voiceover?: string;
  music?: string;
  voVolume?: number;
  musicVolume?: number;
}

export const AiNewsReel: React.FC<AiNewsReelProps> = ({
  voiceover = "audio/ainews_vo.mp3",
  music = "audio/ainews_music.wav",
  voVolume = 1,
  musicVolume = 0.22,
}) => (
  <AbsoluteFill style={{ backgroundColor: N.bg }}>
    {/* 124 BPM News Underscore */}
    <Audio
      src={staticFile(music)}
      volume={(f) => {
        if (f < 6) return musicVolume * (0.5 + 0.5 * (f / 6));
        if (f > NTOTAL - 45) return musicVolume * Math.max(0.08, (NTOTAL - f) / 45);
        return musicVolume;
      }}
    />

    {/* Verified Neural Narration aligned to NVO_OFF = 6 */}
    <Sequence from={NVO_OFF}>
      <Audio src={staticFile(voiceover)} volume={voVolume} />
    </Sequence>

    {/* Synced Editorial SFX */}
    <Sequence from={4} durationInFrames={20}>
      <Audio src={staticFile("audio/ainews_sfx/drop.wav")} volume={0.34} />
    </Sequence>

    {[NT.anthropic.s, NT.openai.s, NT.google.s, NT.kling.s, NT.cta.s].map((at) => (
      <Sequence key={`wh-${at}`} from={at} durationInFrames={16}>
        <Audio src={staticFile("audio/ainews_sfx/whoosh.wav")} volume={0.3} />
      </Sequence>
    ))}

    {[avo(2.4), avo(2.6), avo(2.8), avo(3.0), avo(26.2), avo(29.0)].map((at) => (
      <Sequence key={`pop-${at}`} from={at} durationInFrames={8}>
        <Audio src={staticFile("audio/ainews_sfx/pop.wav")} volume={0.24} />
      </Sequence>
    ))}

    <Sequence from={avo(9.5)} durationInFrames={24}>
      <Audio src={staticFile("audio/ainews_sfx/swarm.wav")} volume={0.32} />
    </Sequence>

    <Sequence from={avo(18.2)} durationInFrames={16}>
      <Audio src={staticFile("audio/ainews_sfx/slash.wav")} volume={0.3} />
    </Sequence>

    <Sequence from={NT.cta.s + 2} durationInFrames={26}>
      <Audio src={staticFile("audio/ainews_sfx/alert.wav")} volume={0.28} />
    </Sequence>

    {/* Six Pause-Locked News Chapters */}
    <Sequence from={NT.hook.s} durationInFrames={NT.hook.d}>
      <HookN />
    </Sequence>
    <Sequence from={NT.anthropic.s} durationInFrames={NT.anthropic.d}>
      <AnthropicN />
    </Sequence>
    <Sequence from={NT.openai.s} durationInFrames={NT.openai.d}>
      <OpenAiN />
    </Sequence>
    <Sequence from={NT.google.s} durationInFrames={NT.google.d}>
      <GoogleN />
    </Sequence>
    <Sequence from={NT.kling.s} durationInFrames={NT.kling.d}>
      <KlingN />
    </Sequence>
    <Sequence from={NT.cta.s} durationInFrames={NT.cta.d}>
      <CtaN />
    </Sequence>
  </AbsoluteFill>
);
