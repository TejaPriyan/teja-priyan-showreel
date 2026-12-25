// ─────────────────────────────────────────────────────────────
//  HOPKEY 2.0 — "Hop it across." · 9:16 Vertical Reel (1080×1920)
//  Uses exact website typography (Bricolage Grotesque + JetBrains Mono),
//  exact dark-mode + marigold boarding-pass palette, and exact pause-locked cues.
// ─────────────────────────────────────────────────────────────
import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

export const sansH = loadBricolage("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;

export const monoH = loadMono("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;

// Exact CSS tokens from Hopkey/src/index.css (:root.dark + icon.svg brand cobalt)
export const HK = {
  bg: "#0C1230",
  bgDeep: "#070B20",
  surface: "#151D44",
  surface2: "#1D2757",
  ink: "#E8EDFF",
  muted: "#A3B0DF",
  line: "#34417F",
  cobalt: "#2F4DF5",
  brand: "#8FA1FF",
  brandInk: "#0C1230",
  gold: "#FFCD4A",
  goldIcon: "#FFC83A",
  goldBright: "#FFE07D",
  goldInk: "#2B1F00",
  ok: "#4FD1A5",
  warn: "#FFB454",
  err: "#FF8F86",
};

export const HW = 1080;
export const HH = 1920;
export const HFPS = 30;
export const HVO_OFF = 6; // 0.20s lead-in before voice starts
export const HTOTAL = 1590; // 53.0s (0.2s lead + 51.49s VO + 1.31s hold)

/** seconds in hopkey_vo.mp3 → absolute video frame */
export const hvo = (sec: number) => Math.round((sec + HVO_OFF / HFPS) * HFPS);

export type HKey = "hook" | "brand" | "online" | "drop" | "qr" | "cta";

// Exact silence boundaries measured from public/audio/hopkey_vo.mp3
const starts: [HKey, number][] = [
  ["hook", 0],
  ["brand", hvo(4.32)],
  ["online", hvo(9.22)],
  ["drop", hvo(21.84)],
  ["qr", hvo(34.04)],
  ["cta", hvo(43.42)],
];

export const H_OVERLAP = 11;

export const HT = Object.fromEntries(
  starts.map(([k, s], i) => {
    const next = i < starts.length - 1 ? starts[i + 1][1] + H_OVERLAP : HTOTAL;
    return [k, [s, next - s]];
  })
) as Record<HKey, [number, number]>;

export const hcue = (k: HKey, sec: number) => hvo(sec) - HT[k][0];

