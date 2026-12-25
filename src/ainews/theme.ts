// ─────────────────────────────────────────────────────────────
//  AI NEWS NOV 2026 — "10 Days That Broke AI" · 9:16 Reel
//  Editorial Intelligence Dark Canvas · Pause-locked cues
// ─────────────────────────────────────────────────────────────
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { AINEWS_TOTAL_FRAMES } from "./audioData";

export const displayN = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;

export const sansN = loadGrotesk("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
}).fontFamily;

export const monoN = loadMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
}).fontFamily;

export const N = {
  bg: "#080B10",
  panel: "rgba(15, 20, 30, 0.84)",
  card: "#0F141E",
  ink: "#F4F5F7",
  muted: "#9AA4B2",
  dim: "#5C6675",
  line: "rgba(244, 245, 247, 0.12)",
  line2: "rgba(244, 245, 247, 0.28)",

  // Editorial model lab accents
  breaking: "#EF4444",
  anthropic: "#E07A5F",
  anthropicSoft: "#F4A261",
  openai: "#10B981",
  openaiSoft: "#6EE7B7",
  google: "#3B82F6",
  googleSoft: "#93C5FD",
  qwen: "#8B5CF6",
  kling: "#22D3EE",
  gold: "#F59E0B",
};

export const NW = 1080;
export const NH = 1920;
export const NFPS = 30;
export const NTOTAL = AINEWS_TOTAL_FRAMES; // 1446 frames (~48.2s)
export const NVO_OFF = 6; // 0.20s lead-in

/** Seconds in public/audio/ainews_vo.mp3 -> absolute composition frame */
export const avo = (sec: number) => Math.round((sec + NVO_OFF / NFPS) * NFPS);

export type NKey = "hook" | "anthropic" | "openai" | "google" | "kling" | "cta";

const starts: [NKey, number][] = [
  ["hook", 0],
  ["anthropic", avo(6.6)],  // "First, Anthropic launched Claude Fable 5.2..."
  ["openai", avo(14.5)],    // "Then OpenAI struck back with GPT-6.2 Astra..."
  ["google", avo(22.02)],   // "One day later, Google unveiled Gemini 4 Neon..."
  ["kling", avo(32.0)],     // "Even AI video leaped to 30-second single clips..."
  ["cta", avo(41.48)],      // "Which stack are you building on?..."
];

const OVERLAP = 8;

export const NT = Object.fromEntries(
  starts.map(([k, s], i) => {
    const next = i < starts.length - 1 ? starts[i + 1][1] + OVERLAP : NTOTAL;
    return [k, { s, d: next - s }];
  })
) as Record<NKey, { s: number; d: number }>;

/** Local frame inside scene `k` for VO second `sec` */
export const acue = (k: NKey, sec: number) => Math.max(0, avo(sec) - NT[k].s);
