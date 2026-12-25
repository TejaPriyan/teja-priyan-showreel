// ─────────────────────────────────────────────────────────────
//  TRACE — "The X-Ray for the Web" · 9:16 Vertical Reel (1080×1920)
//  Every cue maps directly to pauses in public/audio/trace_vo.mp3
// ─────────────────────────────────────────────────────────────
import { loadFont as loadDisplay } from "@remotion/google-fonts/Unbounded";
import { loadFont as loadGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

export const displayT = loadDisplay("normal", { weights: ["600", "800", "900"], subsets: ["latin"] }).fontFamily;
export const groteskT = loadGrotesk("normal", { weights: ["400", "500", "700"], subsets: ["latin"] }).fontFamily;
export const monoT = loadMono("normal", { weights: ["400", "600", "700"], subsets: ["latin"] }).fontFamily;

export const X = {
  bg: "#07090F",
  panel: "#0E121D",
  card: "#121826",
  border: "rgba(148,163,184,0.18)",
  cyan: "#38BDF8",
  laser: "#00F0FF",
  indigo: "#818CF8",
  purple: "#A855F7",
  green: "#22C55E",
  amber: "#F59E0B",
  red: "#F43F5E",
  ytRed: "#FF0033",
  white: "#F8FAFC",
  dim: "rgba(226,232,240,0.62)",
};

export const TW = 1080;
export const TH = 1920;
export const TFPS = 30;
export const TTOTAL = 1410; // 47.0s (45.17s VO + 0.2s lead-in + 1.6s crisp hold)
export const TVO_OFF = 6; // 0.20s lead-in

/** seconds in trace_vo.mp3 → absolute frame */
export const tvo = (sec: number) => Math.round((sec + TVO_OFF / 30) * 30);

export type TKey = "hook" | "logo" | "type" | "map" | "audit" | "compare" | "free" | "cta";

const starts: [TKey, number][] = [
  ["hook", 0],
  ["logo", tvo(4.18)],
  ["type", tvo(6.98)],
  ["map", tvo(11.52)],
  ["audit", tvo(18.46)],
  ["compare", tvo(29.36)],
  ["free", tvo(35.58)],
  ["cta", tvo(40.38)],
];
export const T_OVERLAP = 10;

export const TT = Object.fromEntries(
  starts.map(([k, s], i) => {
    const next = i < starts.length - 1 ? starts[i + 1][1] + T_OVERLAP : TTOTAL;
    return [k, [s, next - s]];
  })
) as Record<TKey, [number, number]>;

export const tcue = (k: TKey, sec: number) => tvo(sec) - TT[k][0];
