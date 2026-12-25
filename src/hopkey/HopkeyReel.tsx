import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { HK, HT, HVO_OFF, hvo } from "./theme";
import { HopFlash, HopHUD, HopkeyBg } from "./kit";
import { BrandH, CtaH, DropH, HookH, OnlineH, QrH } from "./scenes";

export type HopkeyReelProps = {
  voiceover?: string;
  music?: string;
  voVolume?: number;
  musicVolume?: number;
};

type Hfx = "keyturn" | "pop" | "whoosh" | "tear" | "sub" | "blip" | "switch" | "burn" | "chime";

// Precision-timed tactile SFX cues locked directly to hopkey_vo.mp3 silences & visual beats
const SFX_CUES: [number, Hfx, number][] = [
  // Scene 1: Hook pain bubbles + golden key shatter
  [6, "pop", 0.36],
  [18, "pop", 0.36],
  [30, "pop", 0.36],
  [hvo(2.15), "keyturn", 0.65],
  [hvo(2.22), "whoosh", 0.55],

  // Scene 2: Brand & icon reveal
  [hvo(4.32), "sub", 0.68],
  [hvo(4.54), "keyturn", 0.58],
  [hvo(5.63), "pop", 0.34],
  [hvo(5.85), "pop", 0.34],
  [hvo(6.05), "pop", 0.34],
  [hvo(6.84), "whoosh", 0.42],

  // Scene 3: Online Code — ticket tear + 6 code-cell pops + 4 lanes + blip + resume + done
  [hvo(9.22), "tear", 0.62],
  [hvo(10.34), "pop", 0.42],
  [hvo(10.44), "pop", 0.42],
  [hvo(10.54), "pop", 0.42],
  [hvo(10.74), "pop", 0.42],
  [hvo(10.84), "pop", 0.42],
  [hvo(10.94), "pop", 0.44],
  [hvo(12.02), "whoosh", 0.52],
  [hvo(12.10), "sub", 0.52],
  [hvo(19.05), "blip", 0.48],
  [hvo(20.15), "chime", 0.48],
  [hvo(21.05), "chime", 0.56],

  // Scene 4: Encrypted Link — whip slide + AES lock + #key pop + burn
  [hvo(21.84), "whoosh", 0.58],
  [hvo(23.69), "switch", 0.48],
  [hvo(25.29), "keyturn", 0.56],
  [hvo(30.02), "pop", 0.46],
  [hvo(32.40), "burn", 0.68],

  // Scene 5: Offline QR — whip slide + airplane mode switch + fountain blips + unlock chime
  [hvo(34.04), "whoosh", 0.58],
  [hvo(35.39), "switch", 0.65],
  [hvo(36.85), "blip", 0.28],
  [hvo(37.65), "blip", 0.28],
  [hvo(38.45), "blip", 0.28],
  [hvo(39.25), "blip", 0.28],
  [hvo(40.80), "blip", 0.30],
  [hvo(41.60), "blip", 0.30],
  [hvo(42.65), "chime", 0.58],

  // Scene 6: Climax & CTA — 3 tickets + Fast/Private/Unstoppable + final Hopkey lockup
  [hvo(43.42), "whoosh", 0.56],
  [hvo(45.76), "pop", 0.52],
  [hvo(46.57), "pop", 0.55],
  [hvo(47.31), "sub", 0.72],
  [hvo(48.55), "keyturn", 0.62],
  [hvo(49.20), "chime", 0.45],
];

export const HopkeyReel: React.FC<HopkeyReelProps> = ({
  voiceover = "audio/hopkey_vo.mp3",
  music = "audio/hopkey_music.wav",
  voVolume = 1,
  musicVolume = 0.22,
}) => (
  <AbsoluteFill style={{ background: HK.bg }}>
    <HopkeyBg accent={HK.cobalt} />

    {music && <Audio src={staticFile(music)} volume={musicVolume} />}
    {voiceover && (
      <Sequence from={HVO_OFF}>
        <Audio src={staticFile(voiceover)} volume={voVolume} />
      </Sequence>
    )}

    {SFX_CUES.map(([at, name, vol], i) => (
      <Sequence key={i} from={Math.max(0, at)} durationInFrames={50}>
        <Audio src={staticFile(`audio/hopkey_sfx/${name}.wav`)} volume={vol} />
      </Sequence>
    ))}

    <Sequence from={HT.hook[0]} durationInFrames={HT.hook[1]}><HookH /></Sequence>
    <Sequence from={HT.brand[0]} durationInFrames={HT.brand[1]}><BrandH /></Sequence>
    <Sequence from={HT.online[0]} durationInFrames={HT.online[1]}><OnlineH /></Sequence>
    <Sequence from={HT.drop[0]} durationInFrames={HT.drop[1]}><DropH /></Sequence>
    <Sequence from={HT.qr[0]} durationInFrames={HT.qr[1]}><QrH /></Sequence>
    <Sequence from={HT.cta[0]} durationInFrames={HT.cta[1]}><CtaH /></Sequence>

    {/* Crisp additive beat flashes on major scene transitions */}
    <HopFlash at={hvo(4.32)} color={HK.gold} max={0.34} />
    <HopFlash at={hvo(9.22)} color={HK.gold} max={0.28} />
    <HopFlash at={hvo(21.84)} color={HK.brand} max={0.26} />
    <HopFlash at={hvo(32.40)} color={HK.err} max={0.30} />
    <HopFlash at={hvo(34.04)} color={HK.brand} max={0.26} />
    <HopFlash at={hvo(43.42)} color={HK.gold} max={0.32} />
    <HopFlash at={hvo(47.31)} color={HK.ok} max={0.26} />

    <HopHUD />
  </AbsoluteFill>
);

