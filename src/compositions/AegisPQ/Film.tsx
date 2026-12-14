import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "../../config/theme"; // Inter + JetBrains Mono
import film from "./film.json";

/**
 * aegis.pq launch film — 20 s, 1920x1080 @ 120 fps.
 * Motion grammar copied from the supplied "Widget Studio" film
 * (docs/references/ANALYSIS.md): typed intro + caret, wordmark types on,
 * dark UI cards on a tilted plane under a small heading, "X in. / Y out.",
 * word-by-word headline, input typed + clicked, toggle morphs the preview,
 * wall of cards under depth blur, "Works on ___." carousel, logo + URL pill.
 * Off-white canvas with the brand's dark cards; the reference's blue accent
 * word becomes the brand's italic serif. Figures are from the AegisPQ brief;
 * the address and preimage are illustrative placeholders.
 */
loadFont({ family: "IBM Plex Mono", url: staticFile("aegispq/ibm-plex-mono-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: "IBM Plex Mono", url: staticFile("aegispq/ibm-plex-mono-latin-500-normal.woff2"), weight: "500" });
loadFont({ family: "Instrument Serif", url: staticFile("allocra/fonts/InstrumentSerif-Italic-latin.woff2"), weight: "400", style: "italic" });

const BG = "#F4F4F2";
const INK = "#0E0E10";
const DIM = "#6E6E76";
const CARD = "#0E0E10";
const CB = "#2E2E34";
const CT = "#EBEBEB";
const CD = "#B8B8BE";
const SANS = "Inter, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const MONO = "'IBM Plex Mono', monospace";
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SHADOW = "0 30px 60px rgba(0,0,0,0.16), 0 8px 18px rgba(0,0,0,0.10)";

/* ------------------------------- helpers -------------------------------- */
const useS = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
const ez = (s: number, a: number, d: number, e = OUT) => interpolate(s, [a, a + d], [0, 1], { ...CL, easing: e });
const lerp = (t: number, a: number, b: number) => a + (b - a) * t;
/** blur-in style (t: 0 hidden → 1 shown) */
const bi = (t: number, y = 18): React.CSSProperties => ({ opacity: t, filter: `blur(${(1 - t) * 14}px)`, transform: `translateY(${(1 - t) * y}px)` });
/** "a *b* c" → sans with the starred part in italic serif */
const Rich: React.FC<{ t: string; fs: number }> = ({ t, fs }) => (
  <>
    {t.split("*").map((p, i) =>
      i % 2 ? <span key={i} style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, fontSize: fs * 1.14, letterSpacing: "-0.01em" }}>{p}</span> : <span key={i}>{p}</span>,
    )}
  </>
);

/** Horizontal motion blur (SVG filter; CSS blur can't be directional). */
const HBlur: React.FC<{ id: string; amt: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ id, amt, children, style }) => (
  <div style={{ position: "absolute", inset: 0, filter: amt > 0.2 ? `url(#hb-${id})` : undefined, ...style }}>
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <filter id={`hb-${id}`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={`${amt} 0`} />
      </filter>
    </svg>
    {children}
  </div>
);

const Caret: React.FC<{ s: number; h: number; solid?: boolean; color?: string }> = ({ s, h, solid, color = INK }) => (
  <span style={{ display: "inline-block", width: Math.max(4, h * 0.05), height: h, background: color, marginLeft: h * 0.06, verticalAlign: "middle", opacity: solid || Math.floor(s * 2.4) % 2 === 0 ? 1 : 0 }} />
);
const typed = (t: string, s: number, start: number, cps: number) => t.slice(0, Math.max(0, Math.min(t.length, Math.floor((s - start) * cps))));

/** Cursor driven by [time, x, y] keys; presses dip at click times. */
const Cursor: React.FC<{ s: number; keys: [number, number, number][]; clicks?: number[]; show?: [number, number] }> = ({ s, keys, clicks = [], show = [0, 99] }) => {
  const x = interpolate(s, keys.map((k) => k[0]), keys.map((k) => k[1]), { ...CL, easing: IO });
  const y = interpolate(s, keys.map((k) => k[0]), keys.map((k) => k[2]), { ...CL, easing: IO });
  const press = clicks.reduce((m, c) => Math.max(m, s >= c && s <= c + 0.16 ? Math.sin((Math.PI * (s - c)) / 0.16) : 0), 0);
  const o = ez(s, show[0], 0.15) * (1 - ez(s, show[1], 0.15));
  return (
    <svg width={40} height={40} viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y, opacity: o, transform: `scale(${1 - press * 0.18})`, transformOrigin: "4px 3px", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.25))", zIndex: 50 }}>
      <path d="M4 3 L4 19 L8.6 14.8 L11.6 21 L14.2 19.8 L11.3 13.8 L17.5 13.6 Z" fill={INK} stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  );
};

/** aegis.pq wordmark that "types on" glyph by glyph (stops measured from the logo). */
const STOPS = [0.153, 0.305, 0.461, 0.517, 0.655, 0.705, 0.86, 1.0];
const LOGO_AR = 2976 / 783;
const LogoType: React.FC<{ s: number; start: number; step: number; h: number }> = ({ s, start, step, h }) => {
  const n = Math.max(0, Math.min(8, Math.floor((s - start) / step) + 1));
  const frac = n === 0 ? 0 : STOPS[n - 1];
  const w = h * LOGO_AR;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(-10% ${(1 - frac) * 100}% -10% 0)` }}>
        <Img src={staticFile("aegispq/logo-dark.png")} style={{ width: w, height: h }} />
      </div>
      <div style={{ position: "absolute", left: w * frac + h * 0.04, top: h * 0.12 }}>
        <Caret s={s} h={h * 0.78} solid={n > 0 && n < 8} />
      </div>
    </div>
  );
};

/* -------------------------------- cards --------------------------------- */
const DCard: React.FC<{ w: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ w, children, style }) => (
  <div style={{ width: w, boxSizing: "border-box", background: CARD, border: `1px solid ${CB}`, borderRadius: 22, padding: "26px 30px", boxShadow: SHADOW, color: CT, fontFamily: SANS, ...style }}>{children}</div>
);
const Lab: React.FC<{ t: string }> = ({ t }) => <div style={{ fontFamily: MONO, fontSize: 15, letterSpacing: 3, color: CD, textTransform: "uppercase" }}>{t}</div>;
const Chip: React.FC<{ t: string; on?: boolean; style?: React.CSSProperties }> = ({ t, on = true, style }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 999, fontFamily: SANS, fontWeight: 600, fontSize: 18, background: on ? CT : "transparent", color: on ? INK : CD, border: on ? "none" : `1px solid ${CB}`, whiteSpace: "nowrap", ...style }}>{t}</span>
);
const Row: React.FC<{ a: string; b: React.ReactNode }> = ({ a, b }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderTop: `1px solid ${CB}` }}>
    <span style={{ fontFamily: MONO, fontSize: 20, color: CT }}>{a}</span>
    {b}
  </div>
);
const Avatar: React.FC<{ d?: number }> = ({ d = 56 }) => (
  <div style={{ width: d, height: d, borderRadius: d, background: CT, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: d * 0.55, color: INK, marginTop: -d * 0.08 }}>pq</span>
  </div>
);

const QScoreCard: React.FC<{ score: number }> = ({ score }) => (
  <DCard w={520}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Lab t="Q-Score · v2.0" />
      <Chip t={score >= 98 ? "Grade A" : "Scanning"} on={score >= 98} />
    </div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 18 }}>
      <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>{score}</span>
      <span style={{ fontSize: 26, color: CD }}>/ 100</span>
    </div>
    <div style={{ height: 8, borderRadius: 8, background: "#1E1E22", marginTop: 14 }}>
      <div style={{ width: `${score}%`, height: "100%", borderRadius: 8, background: CT }} />
    </div>
    <div style={{ fontSize: 18, color: CD, marginTop: 16 }}>Falcon-only · ecdsaOwner = address(0)</div>
  </DCard>
);
const VaultCard: React.FC = () => (
  <DCard w={520}>
    <Lab t="Client-side PQ vault" />
    <div style={{ marginTop: 16 }}>
      <Row a="Falcon-512" b={<Chip t="Generated" />} />
      <Row a="ML-KEM-768" b={<Chip t="2-of-3 shares" on={false} />} />
      <Row a="scrypt + AES-256-GCM" b={<Chip t="In browser" on={false} />} />
    </div>
  </DCard>
);
const PanicCard: React.FC = () => (
  <DCard w={520}>
    <Lab t="Panic kill-switch" />
    <div style={{ fontFamily: MONO, fontSize: 30, marginTop: 20 }}>activateQuantumPanic()</div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 22 }}>
      <span style={{ fontSize: 20, color: CD }}>35,095 gas · local Anvil</span>
      <Chip t="ECDSA locked" />
    </div>
  </DCard>
);
const EscrowCard: React.FC<{ settled?: boolean }> = ({ settled = true }) => (
  <DCard w={520}>
    <Lab t="Nestora escrow · ERC-1271" />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
      <span style={{ fontSize: 34, fontWeight: 600 }}>USDC quote</span>
      <Chip t={settled ? "Settled" : "Reverted"} on={settled} />
    </div>
    <div style={{ fontSize: 18, color: CD, marginTop: 16 }}>{settled ? "Falcon-512 signature" : "ECDSA signature · panic mode"}</div>
  </DCard>
);
const AccountBar: React.FC<{ name: string; sub: string; chip: string; w?: number }> = ({ name, sub, chip, w = 660 }) => (
  <DCard w={w} style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 18 }}>
    <Avatar />
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 26, fontWeight: 700 }}>{name}</div>
      <div style={{ fontSize: 17, color: CD, marginTop: 4 }}>{sub}</div>
    </div>
    <Chip t={chip} />
  </DCard>
);

/* -------------------------------- scenes -------------------------------- */
const Intro: React.FC = () => {
  const s = useS();
  const out = ez(s, 1.32, 0.28, IO);
  return (
    <AbsoluteFill style={{ background: BG }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 30% 20%, rgba(14,14,16,0.09), transparent 60%), radial-gradient(ellipse at 80% 90%, rgba(14,14,16,0.06), transparent 55%)", opacity: 1 - ez(s, 1.0, 0.6) }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 128, letterSpacing: -4, color: INK, opacity: 1 - out, filter: `blur(${out * 16}px)` }}>
          {typed("Introducing", s, 0.12, 13)}
          <Caret s={s} h={110} solid={s > 0.12 && s < 1.0} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Logo: React.FC = () => {
  const s = useS();
  const out = ez(s, 1.4, 0.4, IO);
  return (
    <AbsoluteFill style={{ background: BG }}>
      <HBlur id="logo" amt={out * 40}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `translateX(${-out * 320}px)`, opacity: 1 - out }}>
          <LogoType s={s} start={0.25} step={0.085} h={150} />
        </AbsoluteFill>
      </HBlur>
    </AbsoluteFill>
  );
};

const DECK = [
  { label: "Q-Score scanner", C: "q" },
  { label: "Client-side vault", C: "v" },
  { label: "Panic kill-switch", C: "p" },
  { label: "Nestora escrow", C: "e" },
];
const Built: React.FC = () => {
  const s = useS();
  const T = [0.15, 0.7, 1.25, 1.8];
  const sp = ez(s, 2.25, 0.5, IO);
  const out = ez(s, 2.8, 0.4, IO);
  const head = ez(s, 0, 0.45);
  const score = Math.round(98 * ez(s, 0.35, 0.7, Easing.out(Easing.cubic)));
  const active = T.filter((t) => s >= t).length - 1;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: "absolute", top: 210, left: 0, right: 0, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 58, letterSpacing: -1.5, color: INK, ...bi(head * (1 - out)) }}>
        Built for your <Rich t="*smart account.*" fs={58} />
      </div>
      <HBlur id="deck" amt={out * 45}>
        <div style={{ position: "absolute", left: 960, top: 590, transform: `translateX(${-out * 900}px) perspective(1800px) rotateX(${lerp(sp, 14, 8)}deg) rotateY(${lerp(sp, -16, -6)}deg) rotateZ(-3deg)`, opacity: 1 - out }}>
          {DECK.map((d, i) => {
            const e = ez(s, T[i], 0.45);
            const depth = T.slice(i + 1).reduce((m, t) => m + ez(s, t, 0.45), 0);
            const scale = lerp(sp, 1 - depth * 0.06, 0.62);
            const x = (i - 1.5) * 420 * sp;
            const y = (1 - e) * 280 - depth * 30 * (1 - sp);
            const op = e * lerp(sp, Math.max(0, 1 - depth * 0.28), 1);
            return (
              <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`, opacity: op, zIndex: i }}>
                {d.C === "q" ? <QScoreCard score={score} /> : d.C === "v" ? <VaultCard /> : d.C === "p" ? <PanicCard /> : <EscrowCard />}
              </div>
            );
          })}
        </div>
      </HBlur>
      {active >= 0 && (
        <div style={{ position: "absolute", top: 830, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: 1 - ez(s, 2.15, 0.2) }}>
          {DECK.map((d, i) => {
            const t = ez(s, T[i] + 0.15, 0.25) * (1 - (i < 3 ? ez(s, T[i + 1] + 0.05, 0.15) : 0));
            return <span key={i} style={{ position: "absolute", transform: "translateX(-50%)", padding: "10px 22px", borderRadius: 999, background: "#fff", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", fontFamily: SANS, fontWeight: 600, fontSize: 22, color: INK, ...bi(t, 8) }}>{d.label}</span>;
          })}
        </div>
      )}
      <Cursor s={s} show={[0.3, 2.6]} clicks={[0.62, 1.17, 1.72, 2.12]} keys={[[0.3, 1350, 900], [0.6, 1150, 600], [1.15, 1120, 560], [1.7, 1160, 590], [2.1, 1130, 560], [2.7, 1500, 980]]} />
    </AbsoluteFill>
  );
};

const InOut: React.FC = () => {
  const s = useS();
  const pop = ez(s, 0.05, 0.4, Easing.bezier(0.34, 1.56, 0.64, 1));
  const m = ez(s, 0.95, 0.4, IO);
  const content = ez(s, 1.2, 0.3);
  const out = ez(s, 1.95, 0.25, IO);
  const swap = ez(s, 0.95, 0.25, IO);
  const done = s > 1.78;
  const w = lerp(m, 430, 820);
  const h = lerp(m, 76, 250);
  return (
    <AbsoluteFill style={{ background: BG, opacity: 1 - out, filter: `blur(${out * 12}px)` }}>
      <div style={{ position: "absolute", left: 960 - w / 2, top: 430 - h / 2, width: w, height: h, borderRadius: lerp(m, 38, 24), background: CARD, border: `1px solid ${CB}`, boxShadow: SHADOW, transform: `scale(${pop})`, overflow: "hidden", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 500, fontSize: 30, color: CT, opacity: 1 - m }}>0x7a1f…e09b</div>
        <div style={{ position: "absolute", inset: 0, padding: "30px 34px", opacity: content, color: CT, fontFamily: SANS }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Avatar d={60} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: MONO, fontSize: 26 }}>0x7a1f…e09b</div>
              <div style={{ fontSize: 17, color: CD, marginTop: 4 }}>E2E test account · Falcon-only</div>
            </div>
            <span style={{ fontSize: 54, fontWeight: 700, letterSpacing: -2 }}>Grade <Rich t="*A*" fs={54} /></span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 34 }}>
            <span style={{ fontSize: 22, color: CD }}>98 / 100 · Q-Score v2.0</span>
            <Chip t={done ? "CBOM ✓  CycloneDX 1.6" : "Export CBOM"} on={!done} style={done ? { border: `1px solid ${CT}`, color: CT } : undefined} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 620, left: 0, right: 0, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 64, letterSpacing: -1.6, color: INK }}>
        <div style={{ position: "absolute", left: 0, right: 0, ...bi(ez(s, 0.2, 0.35) * (1 - swap)) }}>Address in.</div>
        <div style={{ position: "absolute", left: 0, right: 0, ...bi(ez(s, 1.05, 0.35)) }}><Rich t="*Grade*" fs={64} /> out.</div>
      </div>
      <Cursor s={s} show={[1.25, 1.95]} clicks={[1.72]} keys={[[1.25, 1450, 820], [1.7, 1250, 490]]} />
    </AbsoluteFill>
  );
};

const Headline: React.FC = () => {
  const s = useS();
  const words = ["A", "post-quantum", "*upgrade", "layer.*"];
  const out = ez(s, 1.35, 0.45, IO);
  return (
    <AbsoluteFill style={{ background: BG }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(14,14,16,0.16) 1.4px, transparent 1.6px)", backgroundSize: "34px 34px", opacity: ez(s, 0, 0.5) * 0.8 * (1 - out) }} />
      <HBlur id="head" amt={out * 40}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `translateX(${-out * 520}px)`, opacity: 1 - out }}>
          <div style={{ display: "flex", gap: 26, alignItems: "baseline", fontFamily: SANS, fontWeight: 600, fontSize: 110, letterSpacing: -3.5, color: INK }}>
            {words.map((w, i) => {
              const it = w.startsWith("*") || w.endsWith("*");
              return <span key={i} style={{ display: "inline-block", ...bi(ez(s, 0.08 + i * 0.17, 0.35), 24), ...(it ? { fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, fontSize: 125, letterSpacing: -1 } : {}) }}>{w.replace(/\*/g, "")}</span>;
            })}
          </div>
        </AbsoluteFill>
      </HBlur>
    </AbsoluteFill>
  );
};

const Panic: React.FC = () => {
  const s = useS();
  const cmd = "activateQuantumPanic(0x9f3c…a71e)";
  const sent = s > 1.05;
  const g = ez(s, 1.3, 0.45, IO);
  const acct = ez(s, 1.6, 0.35);
  const tog = ez(s, 1.95, 0.3);
  const fal = ez(s, 2.58, 0.25, IO);
  const out = ez(s, 3.15, 0.25, IO);
  // input bar → top of grown panel
  const barW = lerp(g, 900, 820);
  const barY = lerp(g, 470, 330);
  const PW = lerp(g, 960, 1120);
  const PH = lerp(g, 140, 600);
  const PY = lerp(g, 470, 595);
  return (
    <AbsoluteFill style={{ background: BG, opacity: 1 - out, filter: `blur(${out * 12}px)` }}>
      <div style={{ position: "absolute", left: 960 - PW / 2, top: PY - PH / 2, width: PW, height: PH, borderRadius: 30, background: "#E8E8E6", opacity: g, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6)" }} />
      {/* toggle (like the reference's 16:9 / 9:16 switch) */}
      <div style={{ position: "absolute", top: 236, left: 0, right: 0, display: "flex", justifyContent: "center", ...bi(tog, 10) }}>
        <div style={{ position: "relative", display: "flex", padding: 6, borderRadius: 999, background: "#fff", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", fontFamily: SANS, fontWeight: 600, fontSize: 20 }}>
          <div style={{ position: "absolute", top: 6, bottom: 6, left: lerp(fal, 6, 186), width: lerp(fal, 180, 200), borderRadius: 999, background: INK }} />
          <span style={{ position: "relative", width: 180, textAlign: "center", padding: "10px 0", color: fal < 0.5 ? "#fff" : DIM }}>ECDSA quote</span>
          <span style={{ position: "relative", width: 200, textAlign: "center", padding: "10px 0", color: fal >= 0.5 ? "#fff" : DIM }}>Falcon-512 quote</span>
        </div>
      </div>
      {/* input */}
      <div style={{ position: "absolute", left: 960 - barW / 2, top: barY - 48, width: barW, height: 96, borderRadius: 18, background: "#fff", border: "1px solid #E0E0DE", boxShadow: "0 10px 30px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", padding: "0 14px 0 30px", boxSizing: "border-box", ...bi(ez(s, 0, 0.3), 12) }}>
        <span style={{ flex: 1, fontFamily: MONO, fontSize: 28, color: INK, whiteSpace: "nowrap", overflow: "hidden" }}>
          {typed(cmd, s, 0.12, 40)}
          {!sent && <Caret s={s} h={32} solid={s < 0.95} />}
        </span>
        <span style={{ padding: "14px 26px", borderRadius: 12, background: INK, color: "#fff", fontFamily: SANS, fontWeight: 600, fontSize: 22, whiteSpace: "nowrap" }}>{sent ? "Sent ✓" : "Send"}</span>
      </div>
      <div style={{ position: "absolute", top: lerp(g, 545, 386), left: 0, right: 0, textAlign: "center", fontFamily: MONO, fontSize: 19, color: DIM, letterSpacing: 1, opacity: ez(s, 1.1, 0.25) }}>35,095 gas · measured on local Anvil</div>
      {/* account + quote */}
      <div style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <div style={bi(acct, 30)}>
          <DCard w={820} style={{ padding: "22px 28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 10 }}>
              <Avatar d={50} />
              <div style={{ flex: 1, fontSize: 26, fontWeight: 700 }}>AegisPQAccount</div>
              <Chip t="Panic mode" on={false} />
            </div>
            <Row a="0x00  ECDSA" b={<Chip t="Locked" on={false} />} />
            <Row a="0x01  Falcon-512" b={<Chip t="Active" />} />
          </DCard>
        </div>
        <div style={{ position: "relative", width: 820, height: 96, ...bi(tog, 20) }}>
          {[false, true].map((settled) => {
            const t = settled ? fal : 1 - fal;
            return (
              <div key={String(settled)} style={{ position: "absolute", inset: 0, opacity: t, filter: `blur(${(1 - t) * 10}px)` }}>
                <DCard w={820} style={{ padding: "22px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 24, fontWeight: 600 }}>USDC quote · <span style={{ color: CD, fontWeight: 400 }}>{settled ? "Falcon-512" : "ECDSA"}</span></span>
                  <Chip t={settled ? "Settled" : "Reverted"} on={settled} />
                </DCard>
              </div>
            );
          })}
        </div>
      </div>
      <Cursor s={s} show={[0.75, 3.0]} clicks={[1.02, 2.55]} keys={[[0.75, 1500, 700], [1.0, 1335, 470], [2.2, 1300, 400], [2.52, 1060, 248], [3.0, 1200, 420]]} />
    </AbsoluteFill>
  );
};

const MINI: [string, string, string][] = [
  ["Q-Score", "98 / 100", "Grade A"], ["0x00 ECDSA", "Locked", "Panic"], ["0x01 Falcon-512", "Active", "Verified"], ["USDC quote", "Settled", "ERC-1271"],
  ["ML-KEM-768", "2-of-3", "Shamir"], ["Panic", "35,095 gas", "Anvil"], ["CBOM", "CycloneDX 1.6", "Export"], ["Session key", "Mode 0x02", "Scoped"],
];
const Wall: React.FC = () => {
  const s = useS();
  const blur = ez(s, 0.45, 0.6);
  const out = ez(s, 1.75, 0.25, IO);
  const cells = Array.from({ length: 80 }, (_, i) => i);
  const W = 10 * 330 + 9 * 26;
  const H = 8 * 132 + 7 * 26;
  return (
    <AbsoluteFill style={{ background: BG, opacity: 1 - out }}>
      <div style={{ position: "absolute", left: 960 - W / 2, top: 540 - H / 2, width: W, height: H, transform: `perspective(2200px) rotateX(30deg) rotateZ(-14deg) scale(${lerp(ez(s, 0, 2.0, Easing.out(Easing.quad)), 1.25, 0.95)})`, filter: `blur(${blur * 7}px)` }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 330px)", gap: 26 }}>
          {cells.map((i) => {
            const [a, b, c] = MINI[Math.floor(random(`w${i}`) * MINI.length)];
            const e = ez(s, random(`d${i}`) * 0.35, 0.4);
            return (
              <div key={i} style={{ padding: 14, borderRadius: 22, background: "#fff", boxShadow: "0 8px 20px rgba(0,0,0,0.06)", opacity: e, transform: `translateY(${(1 - e) * 30}px)` }}>
                <DCard w={302} style={{ padding: "16px 18px", borderRadius: 14, boxShadow: "none" }}>
                  <Lab t={a} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                    <span style={{ fontSize: 24, fontWeight: 700 }}>{b}</span>
                    <Chip t={c} style={{ fontSize: 14, padding: "5px 12px" }} />
                  </div>
                </DCard>
              </div>
            );
          })}
        </div>
      </div>
      <AbsoluteFill style={{ background: BG, opacity: blur * 0.55 }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", fontFamily: SANS, fontWeight: 600, fontSize: 100, letterSpacing: -3.2, color: INK, lineHeight: 1.08 }}>
        <div style={bi(ez(s, 0.6, 0.35) * (1 - out))}>One account.</div>
        <div style={bi(ez(s, 0.85, 0.35) * (1 - out))}><Rich t="*Two* signature paths." fs={100} /></div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const WORKS = [
  { w: "Ethereum.", name: "AegisPQAccount", sub: "Ethereum · smart account", chip: "Falcon-512" },
  { w: "Base.", name: "AegisPQAccount", sub: "Base · smart account", chip: "Falcon-512" },
  { w: "Safe.", name: "AegisERC7579Validator", sub: "Safe · ERC-7579 module", chip: "Mode 0x02" },
  { w: "agent escrows.", name: "NestoraEscrowCommerce", sub: "Agent USDC escrow", chip: "ERC-1271" },
];
const Works: React.FC = () => {
  const s = useS();
  const pos = [1, 2, 3].reduce((m, k) => m + ez(s, k * 0.5 - 0.12, 0.26, IO), 0);
  const out = ez(s, 1.75, 0.25, IO);
  const intro = ez(s, 0, 0.3);
  return (
    <AbsoluteFill style={{ background: BG, opacity: 1 - out, filter: `blur(${out * 12}px)` }}>
      {WORKS.map((it, i) => {
        const d = i - pos;
        const a = Math.min(1, Math.abs(d));
        return (
          <div key={i} style={{ position: "absolute", left: 960 + d * 760, top: 430, transform: `translate(-50%, -50%) scale(${1 - a * 0.16})`, opacity: intro * (1 - a * 0.62), filter: `blur(${a * 4}px)` }}>
            <AccountBar name={it.name} sub={it.sub} chip={it.chip} />
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 600, left: 0, right: 0, display: "flex", justifyContent: "center", fontFamily: SANS, fontWeight: 600, fontSize: 84, letterSpacing: -2.6, color: INK, ...bi(intro) }}>
        <span>Works on&nbsp;</span>
        <span style={{ position: "relative", display: "inline-block", width: 560 }}>
          {WORKS.map((it, i) => {
            const t = Math.max(0, 1 - Math.abs(i - pos) * 1.6);
            return <span key={i} style={{ position: "absolute", left: 0, whiteSpace: "nowrap", opacity: t, filter: `blur(${(1 - t) * 12}px)` }}><Rich t={`*${it.w}*`} fs={84} /></span>;
          })}
        </span>
      </div>
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const s = useS();
  const pill = ez(s, 1.05, 0.4, Easing.bezier(0.34, 1.56, 0.64, 1));
  return (
    <AbsoluteFill style={{ background: BG, justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <div style={{ marginTop: -60 }}>
        <LogoType s={s} start={0.1} step={0.075} h={130} />
      </div>
      <div style={{ marginTop: 44, fontFamily: SANS, fontWeight: 500, fontSize: 36, color: DIM, ...bi(ez(s, 0.8, 0.35)) }}>
        The post-quantum <Rich t="*upgrade layer.*" fs={36} />
      </div>
      <div style={{ marginTop: 26, padding: "12px 26px", borderRadius: 999, background: "#E6E6E4", fontFamily: MONO, fontWeight: 500, fontSize: 24, color: INK, transform: `scale(${pill})`, opacity: Math.min(1, pill) }}>aegispq.vercel.app</div>
      <div style={{ position: "absolute", bottom: 110, fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: DIM, textTransform: "uppercase", opacity: ez(s, 1.2, 0.4) }}>Unaudited · testnet / local devnet only · Not financial advice</div>
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC> = { intro: Intro, logo: Logo, built: Built, inout: InOut, headline: Headline, panic: Panic, wall: Wall, works: Works, end: End };

export const AegisPQFilmBody: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: BG }}>
      {film.scenes.map((sc) => {
        const C = SCENES[sc.id];
        return (
          <Sequence key={sc.id} name={sc.id} from={Math.round(sc.start * fps)} durationInFrames={Math.round(sc.len * fps)} premountFor={fps}>
            <C />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
