// ─────────────────────────────────────────────────────────────
//  TYPECRAFT — 1080×1920 · 60 FPS Kinetic Typography Studio
//  100% authentic tokens & font roster from TejaPriyan/Typecraft
//  ZERO voice-signal bars · ZERO recycled templates
// ─────────────────────────────────────────────────────────────
import { loadFont as loadUnbounded } from "@remotion/google-fonts/Unbounded";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadSyne } from "@remotion/google-fonts/Syne";
import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadBungee } from "@remotion/google-fonts/Bungee";
import { loadFont as loadClimateCrisis } from "@remotion/google-fonts/ClimateCrisis";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { TYPECRAFT_FPS, TYPECRAFT_TOTAL_FRAMES } from "./audioData";

export const fDisp = loadUnbounded("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;

export const fUI = loadSpaceGrotesk("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
}).fontFamily;

export const fMono = loadMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
}).fontFamily;

// Curated live font-morph roster directly from Typecraft/src/head.html
export const fAnton = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const fSyne = loadSyne("normal", { weights: ["700", "800"], subsets: ["latin"] }).fontFamily;
export const fFraunces = loadFraunces("normal", { weights: ["700", "800"], subsets: ["latin"] }).fontFamily;
export const fBungee = loadBungee("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const fClimate = loadClimateCrisis("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const fPlayfair = loadPlayfair("normal", { weights: ["700", "800"], subsets: ["latin"] }).fontFamily;

export const FONT_ROSTER: { name: string; family: string; tag: string }[] = [
  { name: "Unbounded", family: fDisp, tag: "DISPLAY · GEOMETRIC" },
  { name: "Anton", family: fAnton, tag: "CONDENSED · IMPACT" },
  { name: "Syne", family: fSyne, tag: "AVANT-GARDE · WIDE" },
  { name: "Fraunces", family: fFraunces, tag: "SOFT SERIF · OPTICAL" },
  { name: "Bungee", family: fBungee, tag: "SIGNAGE · BLOCK" },
  { name: "Climate Crisis", family: fClimate, tag: "EXPERIMENTAL · HEAVY" },
  { name: "Playfair Display", family: fPlayfair, tag: "EDITORIAL · SERIF" },
  { name: "JetBrains Mono", family: fMono, tag: "CODE · MONOSPACE" },
];

/** Exact CSS variables from TejaPriyan/Typecraft/src/head.html */
export const C = {
  bg: "#07080B",
  black: "#000000",
  panel: "rgba(11, 12, 16, 0.78)",
  panelSolid: "#0E1016",
  glass: "rgba(17, 18, 24, 0.88)",
  ink: "#EEF0F5",
  dim: "rgba(238, 240, 245, 0.64)",
  faint: "rgba(238, 240, 245, 0.34)",
  line: "rgba(238, 240, 245, 0.16)",
  lineStrong: "rgba(238, 240, 245, 0.34)",
  acc: "#A9C6FF",          // --acc glacial chrome-blue studio accent
  accInk: "#05070B",       // --acc-ink
  accSoft: "rgba(169, 198, 255, 0.14)",
  chromeMid: "#7A93C4",
  chromeDark: "#242B3A",
  rec: "#FF4D4D",          // --rec live studio record dot
  rubber: "#E8846B",       // warm matte studio elastomer for Rubber shader demo
  ice: "#D9ECFF",          // crystalline ice highlight
};

export const CW = 1080;
export const CH = 1920;
export const CFPS = TYPECRAFT_FPS;            // 60 FPS
export const CTOTAL = TYPECRAFT_TOTAL_FRAMES; // 3120 frames (52.00s)
export const CVO_OFF = 12;                    // 0.20s lead-in @ 60 FPS

/** Seconds in public/audio/typecraft_vo.mp3 -> absolute 60 FPS frame */
export const cvo = (sec: number) => Math.round((sec + CVO_OFF / CFPS) * CFPS);

export type CKey = "hook" | "sculpt" | "materials" | "physics" | "export" | "cta";

/**
 * 20-frame (0.33s @ 60 FPS) transition overlap so every transition
 * (Whip-Pan Warp, Liquid Displacement, Split Curtain, Iris Aperture, 3D Barrel Flip)
 * blends smoothly between outgoing and incoming scenes.
 */
export const TRANS_OVERLAP = 20;

const starts: [CKey, number][] = [
  ["hook", 0],                  // 0.00-6.92s: Forget flat boring typography -> weight, gravity, physics
  ["sculpt", cvo(6.92)],        // 6.92-16.77s: Meet Typecraft -> Grab, Throw, Twist, Inflate, Melt
  ["materials", cvo(16.77)],    // 16.77-25.51s: 15 fonts / drop custom -> Chrome, Glass, Liquid, Rubber, Ice
  ["physics", cvo(25.51)],      // 25.51-34.37s: Gravity, Magnet, Orbit, Wind, Chaos -> Shatter & Morph
  ["export", cvo(34.37)],       // 34.37-43.73s: Beat sync, Reverse timeline scrub -> MP4, GIF, PNG, SVG
  ["cta", cvo(43.73)],          // 43.73-52.00s: Shape words. Break rules. Launch typecraft1.vercel.app
];

export const CT = Object.fromEntries(
  starts.map(([k, s], i) => {
    const next = i < starts.length - 1 ? starts[i + 1][1] + TRANS_OVERLAP : CTOTAL;
    return [k, { s, d: next - s }];
  })
) as Record<CKey, { s: number; d: number }>;

/** Local 60 FPS frame inside scene `k` corresponding to VO second `sec` */
export const ccue = (k: CKey, sec: number) => Math.max(0, cvo(sec) - CT[k].s);

/** Deterministic PRNG safe for parallel headless rendering */
export const crnd = (seed: number) => {
  const x = Math.sin(seed * 91.3458 + 47.231) * 43758.5453;
  return x - Math.floor(x);
};
