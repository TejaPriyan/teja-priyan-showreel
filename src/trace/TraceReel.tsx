import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";
import { TT, TTOTAL, TVO_OFF, X, tvo } from "./theme";
import { TraceHUD } from "./kit";
import { AuditT, CTAT, CompareT, FreeT, HookT, LogoT, MapT, TypeT } from "./scenes";

export type TraceReelProps = {
  voiceover: string | null;
  music: string | null;
  voVolume: number;
  musicVolume: number;
};

// Frame-locked dark-tech SFX cues synced to typing, laser scans, odometers & cuts
const TRACE_SFX: [string, number, number][] = [
  ["laser", tvo(2.30), 0.55],
  ["sub", TT.logo[0] + 6, 0.75],
  ["whoosh", TT.type[0] - 4, 0.55],
  // Mechanical keyclicks while typing "https://youtube.com"
  ["key", tvo(9.08), 0.35],
  ["key", tvo(9.22), 0.35],
  ["key", tvo(9.36), 0.35],
  ["key", tvo(9.50), 0.35],
  ["key", tvo(9.64), 0.35],
  ["key", tvo(9.78), 0.35],
  ["key", tvo(9.92), 0.35],
  ["key", tvo(10.06), 0.35],
  ["key", tvo(10.20), 0.35],
  ["sub", tvo(10.68), 0.75],
  ["laser", TT.map[0], 0.45],
  ["blip", TT.map[0] + 22, 0.3],
  ["blip", TT.map[0] + 34, 0.3],
  ["blip", TT.map[0] + 46, 0.3],
  ["whoosh", TT.audit[0] - 4, 0.6],
  ["blip", tvo(21.55), 0.4],
  ["laser", tvo(23.00), 0.45],
  ["blip", tvo(24.25), 0.35],
  ["blip", tvo(25.00), 0.35],
  ["blip", tvo(25.85), 0.35],
  ["whoosh", TT.compare[0] - 4, 0.6],
  ["blip", tvo(30.95), 0.35],
  ["blip", tvo(31.50), 0.35],
  ["laser", TT.free[0], 0.5],
  ["blip", tvo(35.69), 0.4],
  ["blip", tvo(36.52), 0.4],
  ["sub", tvo(37.69), 0.8],
  ["whoosh", TT.cta[0] - 4, 0.6],
  ["sub", tvo(42.55), 0.85],
  ["laser", tvo(42.65), 0.45],
];

export const TraceReel: React.FC<TraceReelProps> = ({ voiceover, music, voVolume, musicVolume }) => {
  const sc = (k: keyof typeof TT, el: (dur: number) => React.ReactNode) => (
    <Sequence key={k} from={TT[k][0]} durationInFrames={TT[k][1]} name={k}>
      {el(TT[k][1])}
    </Sequence>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: X.bg }}>
      {sc("hook", (d) => <HookT dur={d} />)}
      {sc("logo", (d) => <LogoT dur={d} />)}
      {sc("type", (d) => <TypeT dur={d} />)}
      {sc("map", (d) => <MapT dur={d} />)}
      {sc("audit", (d) => <AuditT dur={d} />)}
      {sc("compare", (d) => <CompareT dur={d} />)}
      {sc("free", (d) => <FreeT dur={d} />)}
      {sc("cta", (d) => <CTAT dur={d} />)}
      <TraceHUD />

      {music && (
        <Audio
          src={staticFile(music)}
          volume={(f) => interpolate(f, [0, 10, TTOTAL - 36, TTOTAL], [0, musicVolume, musicVolume, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      )}
      {voiceover && (
        <Sequence from={TVO_OFF}>
          <Audio src={staticFile(voiceover)} volume={voVolume} />
        </Sequence>
      )}
      {TRACE_SFX.map(([file, at, vol], i) => (
        <Sequence key={i} from={Math.max(0, at)} durationInFrames={70}>
          <Audio src={staticFile(`audio/sfx/${file}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
