// ─────────────────────────────────────────────────────────────
//  GLITCHROOM — 1080×1920 · 60 FPS Swiss Brutalist Theme
//  100% authentic tokens from TejaPriyan/GlitchRoom/css/style.css
//  ZERO neon colors · ZERO AI futuristic chrome · ZERO voice bars
// ─────────────────────────────────────────────────────────────
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { GLITCH_FPS, GLITCH_TOTAL_FRAMES } from "./audioData";

export const sansG = loadInter("normal", {
  weights: ["500", "600", "700", "800", "900"],
  subsets: ["latin"],
}).fontFamily;

export const monoG = loadPlexMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
}).fontFamily;

/** Exact CSS variables from TejaPriyan/GlitchRoom/css/style.css */
export const G = {
  paper: "#F6F6F4",           // --bg light (calm landing)
  ink: "#0B0B0B",             // --fg light / --bg dark
  void: "#050505",            // #r4..#r8 pitch-black room bg
  black: "#000000",           // #fin / #crash pure black
  bone: "#F0F0EE",            // --fg dark
  boneDim: "#E9E9E6",         // #r4..#r8 foreground
  mute: "#8A8A84",            // secondary neutral gray
  faint: "#4A4A46",           // hairline muted label
  crimson: "#E0143C",         // --ac (single surgical accent)
  crimsonDark: "#2A0008",     // #r4.cg alert flash
  crimsonVignette: "#1C0A10", // #r6 reflection room center
  crimsonGrid: "rgba(224, 20, 60, 0.22)",
  lineDark: "rgba(240, 240, 238, 0.20)",
  lineLight: "rgba(11, 11, 11, 0.18)",
};

export const GW = 1080;
export const GH = 1920;
export const GFPS = GLITCH_FPS;            // 60 FPS
export const GTOTAL = GLITCH_TOTAL_FRAMES; // 2940 frames (49.00s)
export const GVO_OFF = 12;                 // 0.20s lead-in @ 60 FPS

/** Seconds in public/audio/glitchroom_vo.mp3 -> absolute 60 FPS frame */
export const gvo = (sec: number) => Math.round((sec + GVO_OFF / GFPS) * GFPS);

export type GKey = "calm" | "corrupt" | "collapse" | "roomsA" | "roomsB" | "code" | "cta";

/**
 * Exact pause-locked scene entry timestamps from silencedetect on glitchroom_vo.mp3.
 * Each sequence overlaps the next by DIVE_OVERLAP frames (18f = 0.30s @ 60 FPS)
 * so the outgoing high-speed Z-axis zoom dive hands seamlessly into the incoming dive.
 */
export const DIVE_OVERLAP = 18;

const starts: [GKey, number][] = [
  ["calm", 0],                  // 0.00-6.72s: "It looks like a calm minimal website. Click once..."
  ["corrupt", gvo(6.72)],       // 6.72-14.02s: "Welcome to Glitchroom... Every move, every click corrupts..."
  ["collapse", gvo(14.02)],     // 14.02-18.20s: "Then the page collapses, exposing eight hidden puzzle rooms."
  ["roomsA", gvo(18.20)],       // 18.20-24.69s: Rooms 02 Windows -> 03 Observer -> 04 Patrol
  ["roomsB", gvo(24.69)],       // 24.69-33.85s: Rooms 05 Choir -> 06 Reflection -> 07 Lights -> 08 Rewind
  ["code", gvo(33.85)],         // 33.85-42.61s: Zero external audio / pure code -> 7 distinct endings
  ["cta", gvo(42.61)],          // 42.61-49.00s: "Think you can escape the page? Enter Glitchroom..."
];

export const GT = Object.fromEntries(
  starts.map(([k, s], i) => {
    const next = i < starts.length - 1 ? starts[i + 1][1] + DIVE_OVERLAP : GTOTAL;
    return [k, { s, d: next - s }];
  })
) as Record<GKey, { s: number; d: number }>;

/** Local 60 FPS frame inside scene `k` for VO timestamp `sec` */
export const gcue = (k: GKey, sec: number) => Math.max(0, gvo(sec) - GT[k].s);

/** Deterministic fast pseudo-random (0..1) safe for Remotion parallel rendering */
export const grnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};
