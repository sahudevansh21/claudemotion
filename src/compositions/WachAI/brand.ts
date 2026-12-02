import { loadFont } from "@remotion/fonts";
import { Easing, staticFile } from "remotion";

/**
 * WachAI tokens, matched to wach.ai: near-black canvas with soft grey-green
 * glows, Montserrat headlines with an italic sage accent, typewriter mono
 * body copy, and the supplied mascot + pixel wordmark (cropped, unaltered).
 */
loadFont({ family: "Montserrat", url: staticFile("wachai/fonts/Montserrat-Variable-latin.woff2"), weight: "300 800" });
loadFont({ family: "Montserrat", url: staticFile("wachai/fonts/Montserrat-Italic-Variable-latin.woff2"), weight: "300 800", style: "italic" });
loadFont({ family: "Courier Prime", url: staticFile("wachai/fonts/CourierPrime-Regular-latin.woff2"), weight: "400" });
loadFont({ family: "Courier Prime", url: staticFile("wachai/fonts/CourierPrime-Bold-latin.woff2"), weight: "700" });

export const W = {
  bg: "#080808",
  panel: "#111312",
  panelHi: "#181B1A",
  line: "rgba(255,255,255,0.09)",
  text: "#F2F2F0",
  dim: "#A3A6A4",
  faint: "#5C605E",
  sage: "#A9C9B8",
  sageDeep: "#6F8F80",
  glow: "#93ABA2",
  warn: "#D9897C",
  ok: "#8FD1AE",
} as const;

export const W_FONTS = {
  head: "Montserrat, Inter, sans-serif",
  mono: "'Courier Prime', 'Courier New', monospace",
} as const;

export const W_EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.76, 0, 0.24, 1),
} as const;

export const IMG = {
  mascot: staticFile("wachai/img/mascot.png"),
  wordmark: staticFile("wachai/img/wordmark.png"),
};
