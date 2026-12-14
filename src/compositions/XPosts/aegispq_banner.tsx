import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../config/theme"; // Inter

/**
 * aegis.pq X header, 1500x500. Matte black, off-white editorial type, one
 * italic-serif word, mono status pill bottom right. Flat: no glow, no 3D.
 * Wordmark kept clear of the bottom-left avatar overlap and the mobile crop.
 */
loadFont({ family: "IBM Plex Mono", url: staticFile("aegispq/ibm-plex-mono-latin-500-normal.woff2"), weight: "500" });
loadFont({ family: "Instrument Serif", url: staticFile("allocra/fonts/InstrumentSerif-Italic-latin.woff2"), weight: "400", style: "italic" });

const FS = 74;
export const AegisPQBanner: React.FC = () => (
  <AbsoluteFill style={{ background: "#000000" }}>
    <Img src={staticFile("aegispq/logo.png")} style={{ position: "absolute", left: 56, top: 48, height: 30, width: (30 * 2976) / 783 }} />
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 14 }}>
      <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: FS, letterSpacing: -FS * 0.045, lineHeight: 1, color: "#EBEBEB", whiteSpace: "nowrap" }}>
        One transaction.{" "}
        <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: "italic", fontWeight: 400, fontSize: FS * 1.14, letterSpacing: "-0.01em" }}>Exposed</span> forever.
      </div>
    </AbsoluteFill>
    <div style={{ position: "absolute", right: 56, bottom: 44, padding: "9px 20px", borderRadius: 999, background: "#0E0E10", border: "1px solid #2E2E34", fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 14, letterSpacing: 2.4, color: "#D4D4DA", whiteSpace: "pre" }}>
      UNAUDITED  ·  TESTNET ONLY  ·  AEGISPQ.VERCEL.APP
    </div>
  </AbsoluteFill>
);
