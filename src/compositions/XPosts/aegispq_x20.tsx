import { loadFont } from "@remotion/fonts";
import { Img, staticFile } from "remotion";
import "../../config/theme"; // Inter + JetBrains Mono
import { makeStill } from "./still";

/**
 * aegis.pq — 20 X cards (1920x1080, fps=1, frame N = post N+1), from
 * deliverables/AegisPQ/CONTENT_PLAN.md. Brand system from the handoff brief:
 * matte black, alabaster type, one italic-serif term per headline, a mono
 * stat pill (#0E0E10 / 1px #2E2E34 / IBM Plex Mono). No glow, no 3D.
 */
loadFont({ family: "IBM Plex Mono", url: staticFile("aegispq/ibm-plex-mono-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: "IBM Plex Mono", url: staticFile("aegispq/ibm-plex-mono-latin-500-normal.woff2"), weight: "500" });
loadFont({ family: "Instrument Serif", url: staticFile("allocra/fonts/InstrumentSerif-Italic-latin.woff2"), weight: "400", style: "italic" });

const INK = "#EBEBEB";
const DIM = "#B8B8BE";
const MUTE = "#6E6E76";
const LINE = "#2E2E34";
const CARD = "#0B0B0D";
const SANS = "Inter, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const MONO = "'IBM Plex Mono', monospace";

type Col = { label: string; line: string; sub?: string };
type Card = {
  pillar: string;
  kind: "hero" | "split" | "table" | "logo";
  l1?: string;
  l2?: string;
  mono?: boolean; // l1 set in mono (code)
  cols?: Col[];
  rows?: [string, string, string][];
  pill: string;
  note?: string; // measurement label under the pill
};

const GAS = "Gas measured on local Anvil / Foundry VM";
const CARDS: Card[] = [
  { pillar: "Exposure", kind: "hero", l1: "One transaction.", l2: "*Exposed* forever.", pill: "Q-SCORE AUDIT  •  FALCON-512  •  ~35K GAS PANIC", note: GAS },
  { pillar: "Launch", kind: "logo", l2: "A post-quantum *upgrade layer.*", pill: "Q-SCORE  •  VAULT  •  PANIC  •  NESTORA" },
  { pillar: "Education", kind: "split", cols: [{ label: "nonce == 0", line: "*Hashed.*", sub: "Only the address hash is on-chain" }, { label: "nonce >= 1", line: "*Public.*", sub: "Pubkey recoverable from the signature" }], pill: "SECP256K1  •  ONE SIGNATURE  •  PERMANENT" },
  { pillar: "/q-score", kind: "split", cols: [{ label: "Example scan", line: "Grade C", sub: "62 / 100" }, { label: "Falcon-only account", line: "Grade *A*", sub: "98 / 100" }], pill: "QSCORE-V2.0  •  A–F GRADING  •  CYCLONEDX 1.6 CBOM" },
  { pillar: "EIP-7702", kind: "hero", l1: "7702 bridge ≠", l2: "*Grade A.*", pill: "ROOT KEY STILL SIGNS  •  SWEEP TO FALCON-ONLY" },
  { pillar: "Kill-switch", kind: "hero", l1: "activateQuantumPanic()", mono: true, l2: "ECDSA, *locked.*", pill: "35,095 GAS (LOCAL ANVIL)  •  SINGLE-USE KECCAK  •  ECDSA LOCKED" },
  { pillar: "Safe unfreeze", kind: "hero", l1: "Freeze fast.", l2: "Unfreeze *slow.*", pill: "FREEZE: 35K GAS  •  UNFREEZE: FALCON + 24H TIMELOCK", note: GAS },
  { pillar: "/vault", kind: "hero", l1: "Made in the tab.", l2: "*Kept* there.", pill: "ZERO EXTERNAL SCRIPTS  •  SCRYPT + AES-256-GCM  •  43-ASSET SRI" },
  { pillar: "Recovery", kind: "hero", l1: "Two of three.", l2: "*Recovered.*", pill: "ML-KEM-768 (FIPS 203)  •  2-OF-3 SHAMIR GF(256)" },
  { pillar: "Gas truth", kind: "split", cols: [{ label: "ETHFALCON verify", line: "*3.45M* gas", sub: "3,449,966 avg · Foundry VM" }, { label: "EIP-8052 precompile", line: "*Draft*", sub: "Savings shown as an assumption" }], pill: "MEASURED ON FOUNDRY VM  •  NO ROUNDED-DOWN NUMBERS" },
  { pillar: "Standards", kind: "table", l1: "Standards, *Dec 2026.*", rows: [["FIPS 203", "ML-KEM", "Final"], ["FIPS 204", "ML-DSA", "Final"], ["FIPS 205", "SLH-DSA", "Final"], ["FIPS 206", "FN-DSA / Falcon", "*Draft*"]], pill: "FINAL AUG 2024  •  FIPS 206 SUBMITTED AUG 2025" },
  { pillar: "Agentic commerce", kind: "split", cols: [{ label: "ECDSA quote", line: "*Reverted.*", sub: "Panic mode on" }, { label: "Falcon-512 quote", line: "*Settled.*", sub: "ERC-1271 check passes" }], pill: "ERC-1271  •  USDC ESCROW  •  PANIC MODE" },
  { pillar: "ERC-7579", kind: "hero", l1: "Mode 0x02.", l2: "*Scoped* keys.", pill: "SESSION KEY  •  SPEND CAP  •  TARGET ALLOWLIST" },
  { pillar: "Kohaku", kind: "hero", l1: "Bound.", l2: "*Timelocked.*", pill: "CHAINID + ACCOUNT + NONCE  •  24H ROTATION + GUARDIAN VETO" },
  { pillar: "Parametric cover", kind: "hero", l1: "Self-trigger:", l2: "*Blocked.*", pill: "2-OF-3 ATTESTATION  •  7-DAY WAIT  •  Q-SCORE PRICED" },
  { pillar: "Chain mempool · T4", kind: "split", cols: [{ label: "Ethereum L1", line: "*Public* mempool", sub: "Signed tx visible before inclusion" }, { label: "Base", line: "*Sequencer*", sub: "Single sequencer · ~200ms blocks" }], pill: "T4  •  CHAIN MEMPOOL MODEL  •  /TRADER" },
  { pillar: "Hardware gap · T2", kind: "split", cols: [{ label: "Quantinuum", line: "48", sub: "Logical qubits demonstrated" }, { label: "IBM", line: "200", sub: "Logical qubits planned" }, { label: "Google · Mar 2026", line: "*1,200*", sub: "Logical qubits" }], pill: "T2  •  HARDWARE-GAP METER  •  QUANTUM-MILESTONES.JSON" },
  { pillar: "Bitcoin · T7", kind: "hero", l1: "Read-only.", l2: "*bc1* scan.", pill: "NO KEYS  •  BLOCKSTREAM API  •  BIP-360 DRAFT" },
  { pillar: "Who it's for", kind: "hero", l1: "Risk hygiene.", l2: "Not *hype.*", pill: "FUNDS  •  DAO TREASURIES  •  AGENT DESKS" },
  { pillar: "Call to test", kind: "logo", l2: "Run your *Q-Score.*", pill: "RUN YOUR Q-SCORE  ->" },
];

/** "a *b* c" → sans text with the starred term in italic serif. */
const Rich: React.FC<{ t: string; fs: number }> = ({ t, fs }) => (
  <>
    {t.split("*").map((p, i) =>
      i % 2 ? (
        <span key={i} style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, fontSize: fs * 1.12, letterSpacing: "-0.01em" }}>{p}</span>
      ) : (
        <span key={i}>{p}</span>
      ),
    )}
  </>
);

const Logo: React.FC<{ h: number; style?: React.CSSProperties }> = ({ h, style }) => (
  <Img src={staticFile("aegispq/logo.png")} style={{ height: h, width: (h * 2976) / 783, ...style }} />
);

const Pill: React.FC<{ t: string; top: number }> = ({ t, top }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "#0E0E10", border: `1px solid ${LINE}`, borderRadius: 999, padding: "20px 40px", fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: "#D4D4DA", whiteSpace: "pre" }}>{t}</div>
  </div>
);

const Head: React.FC<{ t: string; fs: number; mono?: boolean; color?: string }> = ({ t, fs, mono, color = INK }) => (
  <div style={{ fontFamily: mono ? MONO : SANS, fontWeight: mono ? 500 : 800, fontSize: mono ? fs * 0.62 : fs, lineHeight: 1.02, letterSpacing: mono ? -1 : -fs * 0.045, color, whiteSpace: "nowrap" }}>
    <Rich t={t} fs={fs} />
  </div>
);

const Post: React.FC<{ c: Card; n: number }> = ({ c, n }) => (
  <div style={{ position: "absolute", inset: 0, background: "#000" }}>
    {c.kind !== "logo" && <Logo h={44} style={{ position: "absolute", left: 100, top: 84 }} />}
    <div style={{ position: "absolute", right: 100, top: 92, fontFamily: MONO, fontSize: 20, letterSpacing: 5, color: DIM, textTransform: "uppercase" }}>
      {String(n).padStart(2, "0")} / 20 · {c.pillar}
    </div>

    {c.kind === "hero" && (
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <Head t={c.l1!} fs={168} mono={c.mono} />
        <Head t={c.l2!} fs={168} />
      </div>
    )}

    {c.kind === "logo" && (
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Logo h={210} />
        <div style={{ marginTop: 70 }}>
          <Head t={c.l2!} fs={84} color={DIM} />
        </div>
      </div>
    )}

    {c.kind === "split" && (
      <div style={{ position: "absolute", left: 100, right: 100, top: 230, height: 480, display: "flex" }}>
        {c.cols!.map((col, i) => (
          <div key={i} style={{ flex: 1, borderLeft: i ? `1px solid ${LINE}` : "none", paddingLeft: i ? 70 : 0, paddingRight: 40, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 4, color: DIM, textTransform: "uppercase" }}>{col.label}</div>
            <div style={{ marginTop: 34 }}>
              <Head t={col.line} fs={c.cols!.length > 2 ? 150 : 140} />
            </div>
            {col.sub && <div style={{ marginTop: 34, fontFamily: SANS, fontSize: 36, color: DIM, lineHeight: 1.25 }}>{col.sub}</div>}
          </div>
        ))}
      </div>
    )}

    {c.kind === "table" && (
      <>
        <div style={{ position: "absolute", left: 100, top: 190 }}>
          <Head t={c.l1!} fs={104} />
        </div>
        <div style={{ position: "absolute", left: 100, right: 100, top: 380 }}>
          {c.rows!.map(([a, b, s], i) => (
            <div key={a} style={{ display: "flex", alignItems: "center", height: 98, borderTop: `1px solid ${LINE}`, borderBottom: i === c.rows!.length - 1 ? `1px solid ${LINE}` : "none", background: s.includes("*") ? CARD : "transparent", padding: "0 30px" }}>
              <span style={{ fontFamily: MONO, fontSize: 32, color: INK, width: 300 }}>{a}</span>
              <span style={{ fontFamily: SANS, fontSize: 40, color: DIM, flex: 1 }}>{b}</span>
              <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 44, color: INK }}><Rich t={s} fs={44} /></span>
            </div>
          ))}
        </div>
      </>
    )}

    <Pill t={c.pill} top={c.kind === "table" ? 842 : 810} />
    {c.note && <div style={{ position: "absolute", left: 0, right: 0, top: 910, textAlign: "center", fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: MUTE }}>{c.note}</div>}

    <div style={{ position: "absolute", left: 100, right: 100, bottom: 56, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: MUTE, textTransform: "uppercase" }}>
      <span>aegispq.vercel.app</span>
      <span>Unaudited · testnet / local devnet only · Not financial advice</span>
    </div>
  </div>
);

export const AEGISPQ_X20_COUNT = CARDS.length;
export const AegisPQX20 = makeStill(CARDS.map((c, i) => () => <Post c={c} n={i + 1} />), "#000", 1920, 1080);
