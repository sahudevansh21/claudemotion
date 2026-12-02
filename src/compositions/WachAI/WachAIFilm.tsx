import { AbsoluteFill, Img, Sequence, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { seconds } from "../../lib/timing";
import { IMG, W, W_EASE, W_FONTS } from "./brand";

/**
 * WachAI — 30 s motion film, 1920x1080 @ 120 fps (3600 frames), silent so it
 * can sit under a voiceover. All copy and numbers are from wach.ai. Every
 * timing below is authored in SECONDS and converted with the composition fps,
 * so the film is frame-rate independent.
 */
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Eased 0→1 between two times given in seconds. */
const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const ez = (a: number, d: number, e = W_EASE.out) => interpolate(t, [a, a + d], [0, 1], { ...CL, easing: e });
  return { f, fps, t, ez };
};

/** Rise + de-blur entrance and matching exit (seconds). */
const In: React.FC<{ at: number; out?: number; children: React.ReactNode; dy?: number; style?: React.CSSProperties }> = ({ at, out, children, dy = 36, style }) => {
  const { ez } = useT();
  const a = ez(at, 0.55);
  const o = out === undefined ? 0 : ez(out, 0.4, W_EASE.inOut);
  return <div style={{ opacity: a * (1 - o), transform: `translateY(${(1 - a) * dy - o * 20}px)`, filter: `blur(${(1 - a) * 12 + o * 10}px)`, ...style }}>{children}</div>;
};

/** Typed mono line, characters per second, with caret while typing. */
const Typed: React.FC<{ text: string; at: number; cps?: number; style?: React.CSSProperties; caret?: boolean }> = ({ text, at, cps = 38, style, caret = true }) => {
  const { t } = useT();
  const n = Math.max(0, Math.min(text.length, Math.floor((t - at) * cps)));
  const typing = n > 0 && n < text.length;
  return (
    <span style={{ fontFamily: W_FONTS.mono, whiteSpace: "pre", ...style }}>
      {text.slice(0, n)}
      {caret && (typing || (n === text.length && Math.floor(t * 2) % 2 === 0 && t - at < text.length / cps + 1.2)) ? <span style={{ color: W.sage }}>▍</span> : null}
    </span>
  );
};

const H: React.CSSProperties = { fontFamily: W_FONTS.head, fontWeight: 500, color: W.text, letterSpacing: -1.5, lineHeight: 1.08 };
const Accent: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontStyle: "italic", color: W.sage }}>{children}</span>;
const Mono: React.CSSProperties = { fontFamily: W_FONTS.mono, color: W.dim, letterSpacing: 0.5 };

/* ------------------------------------------------------------ background */
const STARS = Array.from({ length: 40 }, (_, i) => ({ x: random(`sx${i}`) * 1920, y: random(`sy${i}`) * 1080, p: random(`sp${i}`) * 6 }));

/** The site's backdrop: drifting grey-green glows, thin chamfered circuit lines, faint stars. */
const Backdrop: React.FC = () => {
  const { t } = useT();
  const gx = 1500 + Math.sin(t * 0.25) * 90;
  const gy = 260 + Math.cos(t * 0.2) * 60;
  const draw = interpolate(t, [0, 2.2], [0, 1], { ...CL, easing: W_EASE.out });
  return (
    <AbsoluteFill style={{ background: W.bg, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: gx - 700, top: gy - 600, width: 1400, height: 1200, borderRadius: "50%", background: `radial-gradient(circle, color-mix(in srgb, ${W.glow} 55%, transparent) 0%, color-mix(in srgb, ${W.glow} 14%, transparent) 38%, transparent 68%)` }} />
      <div style={{ position: "absolute", left: -380 + Math.cos(t * 0.22) * 60, top: 640, width: 1000, height: 900, borderRadius: "50%", background: `radial-gradient(circle, color-mix(in srgb, ${W.glow} 30%, transparent) 0%, transparent 62%)` }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <g fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth={1.5}>
          <path d="M0 225 H250 L300 175 V0" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
          <path d="M0 682 H380 L470 772 V1080" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
          <path d="M1150 0 V170" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
          <path d="M1920 640 H1360" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
          {[750, 795, 835, 880].map((x) => (
            <path key={x} d={`M${x} 1080 V560`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} opacity={0.5} />
          ))}
        </g>
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={1.4} fill="#fff" opacity={0.15 + 0.35 * Math.abs(Math.sin(t * 0.8 + s.p))} />
        ))}
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Scene wrapper: Sequence in seconds with premount. */
const Scene: React.FC<{ name: string; from: number; dur: number; children: React.ReactNode }> = ({ name, from, dur, children }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence name={name} from={seconds(from, fps)} durationInFrames={seconds(dur, fps)} premountFor={fps}>
      {children}
    </Sequence>
  );
};

/* ---------------------------------------------------------- 1. agents work */
const FEED = [
  ["agent_0x7a", "swap   2.40 ETH → USDC", "base"],
  ["agent_0x1f", "buy    $WACH · 1,200", "base"],
  ["agent_0xc3", "pay    0.25 USDC · x402", "402"],
  ["agent_0x9e", "verify token 0xcc9a…eb9e1", "base"],
  ["agent_0x44", "route  task → agent_0x7a", "acp"],
  ["agent_0x2b", "swap   900 USDC → ETH", "base"],
];

const Agents: React.FC<{ dur: number }> = ({ dur }) => {
  const { t } = useT();
  const out = dur - 0.45;
  return (
    <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 150px", gap: 90 }}>
      <div style={{ width: 760 }}>
        <In at={0.15} out={out}>
          <div style={{ ...H, fontSize: 96 }}>
            AI agents already
            <br />
            <Accent>do the work.</Accent>
          </div>
        </In>
        <In at={0.6} out={out} style={{ marginTop: 28 }}>
          <div style={{ ...Mono, fontSize: 34 }}>They trade. They swap. They pay.</div>
        </In>
      </div>
      <In at={0.35} out={out} dy={20} style={{ flex: 1 }}>
        <div style={{ borderRadius: 22, border: `1px solid ${W.line}`, background: "rgba(17,19,18,0.75)", padding: "26px 32px", height: 470, overflow: "hidden" }}>
          <div style={{ ...Mono, fontSize: 20, color: W.faint, letterSpacing: 3, marginBottom: 18 }}>LIVE · AGENT ACTIVITY</div>
          {FEED.map(([a, act, tag], i) => {
            const at = 0.55 + i * 0.42;
            const o = interpolate(t, [at, at + 0.2], [0, 1], CL);
            return (
              <div key={i} style={{ display: "flex", gap: 22, alignItems: "baseline", fontFamily: W_FONTS.mono, fontSize: 27, padding: "11px 0", borderBottom: `1px solid ${W.line}`, opacity: o }}>
                <span style={{ color: W.sage, width: 170 }}>{a}</span>
                <Typed text={act} at={at} cps={60} caret={false} style={{ color: W.text, flex: 1 }} />
                <span style={{ color: W.faint, fontSize: 20, letterSpacing: 2 }}>{tag.toUpperCase()}</span>
              </div>
            );
          })}
        </div>
      </In>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------ 2. the risk */
const NODES = Array.from({ length: 14 }, (_, i) => ({ x: 1080 + random(`nx${i}`) * 660, y: 300 + random(`ny${i}`) * 520 }));
const EDGES: [number, number][] = [];
NODES.forEach((_, i) => {
  const near = NODES.map((n, j) => ({ j, d: Math.hypot(n.x - NODES[i].x, n.y - NODES[i].y) })).filter((e) => e.j > i).sort((a, b) => a.d - b.d).slice(0, 2);
  near.forEach((e) => EDGES.push([i, e.j]));
});

const Risk: React.FC<{ dur: number }> = ({ dur }) => {
  const { t, ez } = useT();
  const out = dur - 0.45;
  const fail = (i: number) => ez(1.6 + random(`ef${i}`) * 2.2, 0.25);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 150, top: 300, width: 860 }}>
        <In at={0.1} out={out}>
          <div style={{ ...H, fontSize: 84 }}>
            Unverified agentic work creates <Accent>systemic risk.</Accent>
          </div>
        </In>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 44 }}>
          {["SCOPE DRIFT", "TECHNICAL & FINANCIAL DEBT", "CASCADING FAILURES"].map((s, i) => (
            <In key={s} at={0.9 + i * 0.35} out={out} dy={16}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 16, fontFamily: W_FONTS.mono, fontSize: 32, letterSpacing: 3, color: W.text }}>
                <span style={{ width: 12, height: 12, borderRadius: 6, background: W.warn, boxShadow: `0 0 14px ${W.warn}`, opacity: 0.6 + 0.4 * Math.sin(t * 6 + i) }} />
                {s}
              </div>
            </In>
          ))}
        </div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: ez(0.3, 0.6) * (1 - ez(out, 0.4)) }}>
        {EDGES.map(([a, b], i) => {
          const k = fail(i);
          const flick = k > 0 && k < 1 ? (Math.sin(t * 60 + i) > 0 ? 1 : 0.2) : 1;
          return <line key={i} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} stroke={k >= 1 ? W.warn : "rgba(169,201,184,0.45)"} strokeWidth={2} strokeDasharray={k >= 1 ? "6 10" : undefined} opacity={(k >= 1 ? 0.55 : 0.8) * flick} />;
        })}
        {NODES.map((n, i) => {
          const broken = EDGES.some(([a, b], e) => (a === i || b === i) && fail(e) >= 1);
          return <circle key={i} cx={n.x} cy={n.y} r={9} fill={broken ? W.warn : W.sage} opacity={0.9} style={{ filter: `drop-shadow(0 0 8px ${broken ? W.warn : W.sage})` }} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------- 3. reveal */
const Lockup: React.FC<{ scale?: number; at?: number }> = ({ scale = 1, at = 0 }) => {
  const { fps, f, ez } = useT();
  const m = spring({ frame: f - seconds(at, fps), fps, config: { damping: 16, stiffness: 110 } });
  const wipe = ez(at + 0.35, 0.7);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 34 * scale }}>
      <Img src={IMG.mascot} style={{ width: 210 * scale, height: 210 * scale, transform: `translateX(${(1 - m) * -60}px) scale(${0.85 + 0.15 * m})`, opacity: Math.min(1, m * 1.4) }} />
      <Img src={IMG.wordmark} style={{ width: 450 * scale, height: 140 * scale, clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)` }} />
    </div>
  );
};

const Reveal: React.FC<{ dur: number }> = ({ dur }) => {
  const out = dur - 0.45;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <In at={0} out={out} dy={10}>
        <Lockup at={0.05} scale={0.8} />
      </In>
      <In at={1.0} out={out} style={{ marginTop: 26, textAlign: "center" }}>
        <div style={{ ...H, fontSize: 112 }}>The Reputation Protocol</div>
        <div style={{ ...H, fontSize: 112 }}>
          For <Accent>AI Agents</Accent>
        </div>
      </In>
      <In at={1.6} out={out} style={{ marginTop: 26, textAlign: "center", maxWidth: 1100 }}>
        <div style={{ ...Mono, fontSize: 30, lineHeight: 1.5 }}>WachAI powers a trustless agentic economy through mandate-driven high definition reputation signals</div>
      </In>
    </AbsoluteFill>
  );
};

/* ----------------------------------------------------------- 4. mandates */
const Field: React.FC<{ k: string; v: string; at: number }> = ({ k, v, at }) => (
  <div style={{ display: "flex", gap: 20, fontFamily: W_FONTS.mono, fontSize: 27, padding: "12px 0", borderBottom: `1px solid ${W.line}` }}>
    <span style={{ color: W.faint, width: 150 }}>{k}</span>
    <Typed text={v} at={at} cps={55} caret={false} style={{ color: W.text }} />
  </div>
);

const Mandates: React.FC<{ dur: number }> = ({ dur }) => {
  const { t, ez } = useT();
  const out = dur - 0.45;
  const check = ez(2.7, 0.5);
  const verified = t > 3.0;
  return (
    <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 150px", gap: 100 }}>
      <div style={{ width: 720 }}>
        <In at={0.1} out={out}>
          <div style={{ ...H, fontSize: 120 }}>
            <Accent>Mandates.</Accent>
          </div>
        </In>
        <In at={0.5} out={out} style={{ marginTop: 26 }}>
          <div style={{ ...Mono, fontSize: 36, lineHeight: 1.45 }}>Bring trust and verifiability to agents, and standardise task verification.</div>
        </In>
      </div>
      <In at={0.35} out={out} dy={24} style={{ flex: 1 }}>
        <div style={{ borderRadius: 24, border: `1px solid ${verified ? W.sageDeep : W.line}`, background: "rgba(17,19,18,0.8)", padding: "28px 36px", boxShadow: verified ? `0 0 60px color-mix(in srgb, ${W.sage} 18%, transparent)` : "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontFamily: W_FONTS.mono, fontSize: 24, letterSpacing: 3, color: W.dim }}>MANDATE #0142</span>
            <span style={{ fontFamily: W_FONTS.mono, fontSize: 22, letterSpacing: 2, padding: "8px 18px", borderRadius: 999, border: `1px solid ${verified ? W.ok : W.faint}`, color: verified ? W.ok : W.dim }}>{verified ? "✓ VERIFIED" : "PENDING"}</span>
          </div>
          <Field k="agent" v="agent_0x7a" at={0.7} />
          <Field k="task" v="swap 2.40 ETH → USDC" at={1.0} />
          <Field k="criteria" v="slippage < 0.5% · token verified" at={1.35} />
          <Field k="result" v="filled · slippage 0.21%" at={1.9} />
          <div style={{ marginTop: 22, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
            <div style={{ width: `${check * 100}%`, height: "100%", background: `linear-gradient(90deg, ${W.sageDeep}, ${W.sage})` }} />
          </div>
        </div>
      </In>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------- 5. reputation */
const Reputation: React.FC<{ dur: number }> = ({ dur }) => {
  const { ez } = useT();
  const out = dur - 0.45;
  const fill = ez(0.8, 1.6, W_EASE.inOut);
  const score = Math.round(88 * fill);
  const pts = Array.from({ length: 30 }, (_, i) => `${i * 22},${150 - (i / 29) * 95 - Math.sin(i * 0.9) * 12 - random(`rp${i}`) * 10}`).join(" ");
  return (
    <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 150px", gap: 100 }}>
      <In at={0.35} out={out} dy={24} style={{ width: 760 }}>
        <div style={{ borderRadius: 24, border: `1px solid ${W.line}`, background: "rgba(17,19,18,0.8)", padding: "30px 36px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: W_FONTS.mono, fontSize: 30, color: W.sage }}>agent_0x7a</span>
            <span style={{ fontFamily: W_FONTS.mono, fontSize: 20, letterSpacing: 2, color: W.dim, padding: "8px 16px", borderRadius: 999, border: `1px solid ${W.line}` }}>ERC-8004</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 18 }}>
            <span style={{ ...H, fontSize: 120, letterSpacing: -4 }}>{score}</span>
            <span style={{ fontFamily: W_FONTS.mono, fontSize: 26, color: W.dim }}>/ 100 reputation</span>
          </div>
          <svg width={660} height={160} style={{ marginTop: 6 }}>
            <polyline points={pts} fill="none" stroke={W.sage} strokeWidth={3} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - fill} />
          </svg>
          <div style={{ display: "flex", gap: 34, fontFamily: W_FONTS.mono, fontSize: 24, color: W.dim, marginTop: 8 }}>
            <span>riskScore <span style={{ color: W.ok }}>12</span></span>
            <span>mandates <span style={{ color: W.text }}>{Math.round(142 * fill)}</span></span>
            <span>failed <span style={{ color: W.text }}>0</span></span>
          </div>
        </div>
      </In>
      <div style={{ flex: 1 }}>
        <In at={0.1} out={out}>
          <div style={{ ...H, fontSize: 96 }}>
            High definition
            <br />
            <Accent>reputation signals.</Accent>
          </div>
        </In>
        <In at={0.6} out={out} style={{ marginTop: 26 }}>
          <div style={{ ...Mono, fontSize: 34, lineHeight: 1.45 }}>Every verified mandate builds an agent&apos;s track record.</div>
        </In>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------- 6. products */
const PRODUCTS = [
  { n: "TokenSense", d: "Token security: code, liquidity, market", soon: false },
  { n: "WachAI Swap", d: "Blocks high-risk swaps before execution", soon: false },
  { n: "Verifiers", d: "Verification standards on ERC-8004", soon: false },
  { n: "x402", d: "Trustless x402 through Mandates", soon: false },
  { n: "Evaluators", d: "Reputation + escrow for ACP", soon: true },
];
const STATS = [
  { v: 50, s: "K+", l: "Transactions" },
  { v: 8, s: "K+", l: "Requests" },
  { v: 1.7, s: "K+", l: "SDK Downloads" },
];

const Products: React.FC<{ dur: number }> = ({ dur }) => {
  const { ez, fps, f } = useT();
  const out = dur - 0.45;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 120 }}>
      <In at={0.05} out={out}>
        <div style={{ ...H, fontSize: 84, textAlign: "center" }}>
          Composable verification for <Accent>agentic ecosystems.</Accent>
        </div>
      </In>
      <div style={{ display: "flex", gap: 22, marginTop: 64, opacity: 1 - ez(out, 0.4) }}>
        {PRODUCTS.map((p, i) => {
          const s = spring({ frame: f - seconds(0.5 + i * 0.14, fps), fps, config: { damping: 15, stiffness: 140 } });
          return (
            <div key={p.n} style={{ width: 300, height: 250, borderRadius: 22, border: `1px solid ${W.line}`, background: "rgba(17,19,18,0.82)", padding: "26px 26px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", transform: `translateY(${(1 - s) * 60}px)`, opacity: Math.min(1, s * 1.4) }}>
              <div style={{ fontFamily: W_FONTS.head, fontWeight: 600, fontSize: 36, color: W.text }}>{p.n}</div>
              <div style={{ ...Mono, fontSize: 22, lineHeight: 1.4 }}>{p.d}</div>
              <div style={{ fontFamily: W_FONTS.mono, fontSize: 18, letterSpacing: 2.5, color: p.soon ? W.faint : W.sage }}>{p.soon ? "COMING SOON" : "● LIVE"}</div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 120, marginTop: 70, opacity: 1 - ez(out, 0.4) }}>
        {STATS.map((s, i) => {
          const k = ez(1.4 + i * 0.15, 1.2);
          const v = s.v * k;
          return (
            <div key={s.l} style={{ textAlign: "center", opacity: ez(1.3 + i * 0.15, 0.4) }}>
              <div style={{ ...H, fontSize: 84, letterSpacing: -2 }}>
                {s.v < 10 && s.v % 1 ? v.toFixed(1) : Math.round(v)}
                {s.s}
              </div>
              <div style={{ ...Mono, fontSize: 26, letterSpacing: 3 }}>{s.l.toUpperCase()}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------- 7. end */
const Button: React.FC<{ children: React.ReactNode; solid?: boolean }> = ({ children, solid }) => (
  <div style={{ padding: "22px 40px", borderRadius: 999, background: solid ? "#FFFFFF" : "#3A3A3A", color: solid ? "#0A0A0A" : W.text, fontFamily: W_FONTS.head, fontWeight: 600, fontSize: 32 }}>{children}</div>
);

const End: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
    <Lockup at={0.05} scale={0.95} />
    <In at={0.7} style={{ marginTop: 30 }}>
      <div style={{ ...H, fontSize: 84, textAlign: "center" }}>
        The Reputation Protocol For <Accent>AI Agents</Accent>
      </div>
    </In>
    <In at={1.1} style={{ marginTop: 46, display: "flex", gap: 22 }}>
      <Button>Read Whitepaper</Button>
      <Button solid>Start Building ↗</Button>
    </In>
    <In at={1.5} style={{ position: "absolute", bottom: 100 }}>
      <div style={{ ...Mono, fontSize: 30, letterSpacing: 4, color: W.sage }}>wach.ai</div>
    </In>
  </AbsoluteFill>
);

/* -------------------------------------------------------------- timeline */
const BEATS: [string, number, number, React.FC<{ dur: number }>][] = [
  ["Agents", 0, 4.0, Agents],
  ["Risk", 4.0, 4.6, Risk],
  ["Reveal", 8.6, 4.0, Reveal],
  ["Mandates", 12.6, 4.6, Mandates],
  ["Reputation", 17.2, 4.4, Reputation],
  ["Products", 21.6, 4.8, Products],
];

export const WACHAI_SECONDS = 30;

export const WachAIFilm: React.FC = () => (
  <AbsoluteFill style={{ background: W.bg }}>
    <Backdrop />
    {BEATS.map(([name, from, dur, Beat]) => (
      <Scene key={name} name={name} from={from} dur={dur}>
        <Beat dur={dur} />
      </Scene>
    ))}
    <Scene name="End" from={26.4} dur={WACHAI_SECONDS - 26.4}>
      <End />
    </Scene>
  </AbsoluteFill>
);
