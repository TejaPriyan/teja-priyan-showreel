// ─────────────────────────────────────────────────────────────
//  TEJAPRIYAN-8B — "Own Your Weights" · 9:16 Reel (1080×1920)
//  100% authentic tokens & typography from tejapriyan-ai-model
// ─────────────────────────────────────────────────────────────
import { loadFont as loadGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { TEJAMODEL_TOTAL_FRAMES } from "./audioData";

export const sansM = loadGrotesk("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
}).fontFamily;

// Load both upright and italic weight "400" (only supported weight for InstrumentSerif)
loadSerif("normal", {
  weights: ["400"],
  subsets: ["latin"],
});
export const serifM = loadSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;

export const monoM = loadMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
}).fontFamily;

/** Exact CSS tokens from TejaPriyan/tejapriyan-ai-model/src/index.css */
export const M = {
  bg: "#0A0908",
  panel: "#14110B",
  panelGlass: "rgba(20, 17, 11, 0.88)",
  raise: "#1B1710",
  codeBg: "#0D0B08",
  codeHeader: "#141110",
  codeText: "#E8C87A",
  ink: "#EDE7DA",
  mute: "#99917E",
  faint: "#5F594C",
  line: "#26211A",
  lineAmber: "rgba(242, 169, 59, 0.38)",
  amber: "#F2A93B",
  ember: "#FF6B35",
  goldDeep: "#B97A1F",
  mint: "#84D492",
  crimson: "#FF6A5E",
};

export const MW = 1080;
export const MH = 1920;
export const MFPS = 30;
export const MTOTAL = TEJAMODEL_TOTAL_FRAMES; // 1572 frames (~52.4s)
export const MVO_OFF = 6; // 0.20s lead-in

/** Seconds in public/audio/tejamodel_vo.mp3 -> absolute composition frame */
export const mvo = (sec: number) => Math.round((sec + MVO_OFF / MFPS) * MFPS);

export type MKey = "hook" | "identity" | "grpo" | "sqllab" | "bench" | "cta";

const starts: [MKey, number][] = [
  ["hook", 0],
  ["identity", mvo(5.23)], // "Meet Teja Priyan 8B..."
  ["grpo", mvo(13.22)],    // "Trained with execution-verified GRPO..."
  ["sqllab", mvo(23.88)],  // "Test it right in your browser's WebAssembly SQL Lab..."
  ["bench", mvo(30.64)],   // "Spider execution accuracy jumps from 42.3 to 57.7%..."
  ["cta", mvo(41.03)],     // "Run ollama run tejapriyan offline..."
];

const OVERLAP = 8;

export const MT = Object.fromEntries(
  starts.map(([k, s], i) => {
    const next = i < starts.length - 1 ? starts[i + 1][1] + OVERLAP : MTOTAL;
    return [k, { s, d: next - s }];
  })
) as Record<MKey, { s: number; d: number }>;

/** Local frame inside scene `k` corresponding to VO second `sec` */
export const mcue = (k: MKey, sec: number) => Math.max(0, mvo(sec) - MT[k].s);
