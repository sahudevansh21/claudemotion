import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { W, W_EASE, W_FONTS } from "./brand";

/**
 * Lower-third for the talking-head shot ("Previously DevRel: Cake Wallet ·
 * Homebase"). Transparent background — render as ProRes 4444 and lay it over
 * the footage. Name is a prop so it can be set per render:
 *   npx remotion render WachAILowerThird out/lt.mov --codec=prores --prores-profile=4444 --props='{"name":"Your Name"}'
 */
export const WachAILowerThird: React.FC<{ name: string }> = ({ name }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const V = height > width; // portrait: sit above the phone UI / caption zone
  const t = f / fps;
  const end = durationInFrames / fps;
  const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const bar = interpolate(t, [0.1, 0.6], [0, 1], { ...CL, easing: W_EASE.out });
  const l1 = interpolate(t, [0.35, 0.85], [0, 1], { ...CL, easing: W_EASE.out });
  const l2 = interpolate(t, [0.55, 1.05], [0, 1], { ...CL, easing: W_EASE.out });
  const out = interpolate(t, [end - 0.6, end - 0.1], [0, 1], { ...CL, easing: W_EASE.inOut });
  return (
    <AbsoluteFill style={{ background: "transparent" }}>
      <div style={{ position: "absolute", left: V ? 70 : 110, bottom: V ? 420 : 120, display: "flex", alignItems: "stretch", gap: 24, opacity: 1 - out, transform: `translateY(${out * 16}px)` }}>
        <div style={{ width: 5, borderRadius: 3, background: W.sage, transform: `scaleY(${bar})`, transformOrigin: "bottom" }} />
        <div style={{ padding: "18px 30px 20px", borderRadius: 18, background: "rgba(8,8,8,0.72)", border: `1px solid ${W.line}`, clipPath: `inset(0 ${(1 - bar) * 100}% 0 0 round 18px)` }}>
          <div style={{ fontFamily: W_FONTS.head, fontWeight: 600, fontSize: 50, color: W.text, letterSpacing: -0.5, opacity: l1, transform: `translateY(${(1 - l1) * 14}px)` }}>{name}</div>
          <div style={{ fontFamily: W_FONTS.mono, fontSize: 30, color: W.dim, marginTop: 6, opacity: l2, transform: `translateY(${(1 - l2) * 10}px)` }}>
            Previously DevRel: <span style={{ color: W.sage }}>Cake Wallet · Homebase</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
