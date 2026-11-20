import { Img, staticFile } from "remotion";
import { makeStill } from "./still";
import { Bg, Chip, Mark, SANS, SERIF } from "./aegis";
import data from "./data/aegis_land.json";

/** AegisNet landscape posters, 1920x1080 (fps=1, frame N = poster N+1). Banner system: black stage, silver wave, white Inter, italic serif accent. */
type It = { a: string; k: "big" | "shot" | "poll" | "quote" | "list" | "vs" | "end"; h: string; hi?: string; s?: string; v?: string; items?: string[]; cap: string };
const MONO = "'JetBrains Mono', monospace";
const MUTE = "rgba(255,255,255,0.62)"; const LINE = "rgba(255,255,255,0.2)";
const fitH = (t: string, w: number, hMax: number, fsMax: number) => { for (let fs = fsMax; fs > 40; fs -= 2) { let n = 1, cur = 0; for (const wd of t.split(" ")) { const wl = wd.length * fs * 0.52 + fs * 0.25; if (cur && cur + wl > w) { n++; cur = wl; } else cur += wl; } if (n * fs * 1.04 <= hMax) return fs; } return 40; };
const Hd: React.FC<{ it: It; x: number; y: number; w: number; hMax: number; fsMax?: number; center?: boolean }> = ({ it, x, y, w, hMax, fsMax = 124, center }) => {
  const fs = fitH(it.h, w, hMax, fsMax);
  const parts = it.hi && it.h.includes(it.hi) ? [it.h.split(it.hi)[0], it.hi, it.h.split(it.hi).slice(1).join(it.hi)] : [it.h, "", ""];
  return <div style={{ position: "absolute", left: x, top: y, width: w, fontFamily: SANS, fontWeight: 500, fontSize: fs, lineHeight: 1.04, letterSpacing: -fs * 0.045, color: "#fff", textAlign: center ? "center" : "left" }}>{parts[0]}{parts[1] && <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: "#c9ccd1", letterSpacing: "-0.02em" }}>{parts[1]}</span>}{parts[2]}</div>;
};
const Lab: React.FC<{ t: string }> = ({ t }) => <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: 7, color: MUTE, textTransform: "uppercase", position: "absolute", left: 100, top: 84 }}>{t}</div>;
const Foot: React.FC<{ n: number }> = ({ n }) => <div style={{ fontFamily: MONO, fontSize: 15, letterSpacing: 3, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", position: "absolute", left: 100, right: 100, bottom: 48, display: "flex", justifyContent: "space-between" }}><span>AegisNet · Building on Sepolia testnet · Not financial advice</span><span>{String(n).padStart(2, "0")}/26</span></div>;
const Sub: React.FC<{ t: string; x: number; y: number; w: number; fs?: number }> = ({ t, x, y, w, fs = 38 }) => <div style={{ position: "absolute", left: x, top: y, width: w, fontFamily: SANS, fontSize: fs, color: MUTE, lineHeight: 1.3 }}>{t}</div>;
const flow = (xs: string[]) => <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>{xs.map((t, i) => <span key={t} style={{ display: "contents" }}><Chip>{t}</Chip>{i < xs.length - 1 && <span style={{ color: MUTE, fontSize: 34 }}>→</span>}</span>)}</div>;
const Shot: React.FC<{ id: string; x: number; y: number; w: number; h: number }> = ({ id, x, y, w, h }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 20, overflow: "hidden", border: "1px solid rgba(255,255,255,0.22)", boxShadow: "0 40px 100px rgba(0,0,0,0.65)" }}><Img src={staticFile(`aegis/site/${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: ({ dashboard: "50% 0%", situations: "50% 82%", phases: "50% 72%", contracts: "50% 40%", walkthrough: "50% 22%", benefits: "50% 38%" } as Record<string, string>)[id] ?? "50% 0%" }} /></div>;
const Vis: React.FC<{ v?: string; x: number; y: number; w: number; h: number }> = ({ v, x, y, w, h }) => {
  if (!v) return null; const [k, id] = v.split(":");
  if (k === "shot") return <Shot id={id} x={x} y={y} w={w} h={Math.min(h, w * 0.62)} />;
  const box: React.CSSProperties = { position: "absolute", left: x, top: y, width: w };
  if (k === "mark") return <Mark s={Math.min(w, h, 380)} style={{ position: "absolute", left: x + (w - Math.min(w, h, 380)) / 2, top: y + 40 }} />;
  if (k === "ens") return <div style={{ ...box, top: y + 120, borderRadius: 24, background: "rgba(255,255,255,0.06)", border: `1px solid ${LINE}`, padding: "44px 48px", boxSizing: "border-box" }}><div style={{ fontFamily: MONO, fontSize: 19, letterSpacing: 5, color: MUTE, textTransform: "uppercase" }}>Agent identity · ENS</div><div style={{ fontFamily: MONO, fontSize: 52, color: "#fff", marginTop: 24 }}>agent1.aegisnet.eth</div></div>;
  if (k === "gate") return <div style={{ ...box, top: y + 60 }}>{[["Small trade", "RUNS"], ["Big trade", "WAITS"], ["Rogue trade", "STOPS"]].map(([a, c]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 130, borderBottom: `1px solid ${LINE}` }}><span style={{ fontFamily: SANS, fontSize: 52, color: "#fff" }}>{a}</span><Chip>{c}</Chip></div>)}</div>;
  if (k === "flow") return <div style={{ ...box, top: y + 100 }}>{flow(["≥ $1,000", "Midnight ZK gate", "World ID", "Cleared"])}</div>;
  if (k === "route") return <div style={{ ...box, top: y + 100 }}>{flow(["Agent", "1inch SwapVM", "Uniswap v4", "Onchain"])}</div>;
  if (k === "stack") return <div style={{ ...box, top: y + 60, display: "flex", flexWrap: "wrap", gap: 16 }}>{["ENS", "1inch SwapVM", "Uniswap v4", "World ID", "Midnight ZK gate", "Sepolia"].map((t) => <Chip key={t}>{t}</Chip>)}</div>;
  return null;
};
const Poster: React.FC<{ it: It; n: number }> = ({ it, n }) => {
  const wave = it.k === "big" || it.k === "quote" || it.k === "end";
  return (<>
    <Bg wave={wave ? 800 : false} seed={`l${n}`} />
    {it.k === "end" ? (<>
      <Mark s={200} style={{ position: "absolute", left: 860, top: 200 }} />
      <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 110, color: "#fff", position: "absolute", left: 0, right: 0, top: 440, textAlign: "center" }}>{it.h}</div>
      <Sub t={it.s ?? ""} x={260} y={600} w={1400} fs={46} />
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 4, color: "#fff", position: "absolute", left: 0, right: 0, top: 860, textAlign: "center" }}>aegisnet.solrun.fun · @AegisNets</div>
    </>) : it.k === "quote" ? (<>
      <Lab t={it.a} /><Hd it={it} x={160} y={250} w={1600} hMax={520} fsMax={150} center /><div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 6, color: MUTE, position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", textTransform: "uppercase" }}>{it.s}</div>
    </>) : it.k === "shot" ? (<>
      <Lab t={it.a} /><Hd it={it} x={100} y={170} w={1720} hMax={200} fsMax={110} /><Shot id={it.v!.split(":")[1]} x={100} y={400} w={1720} h={570} />
    </>) : it.k === "poll" ? (<>
      <Lab t={it.a} /><Hd it={it} x={100} y={170} w={1720} hMax={230} fsMax={110} />
      {(it.items ?? []).map((t, i) => <div key={i} style={{ position: "absolute", left: 100 + (i % 2) * 870, top: 470 + Math.floor(i / 2) * 210, width: 850, height: 180, borderRadius: 22, background: "rgba(255,255,255,0.07)", border: `1px solid ${LINE}`, display: "flex", alignItems: "center", gap: 36, padding: "0 44px", boxSizing: "border-box" }}><span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 84, color: "#c9ccd1" }}>{"ABCD"[i]}</span><span style={{ fontFamily: SANS, fontWeight: 500, fontSize: 44, color: "#fff", lineHeight: 1.1 }}>{t.replace(/^[A-D]\s+/, "")}</span></div>)}
      <Sub t={it.s ?? "Reply with A, B, C or D."} x={100} y={910} w={1500} fs={28} />
    </>) : it.k === "list" ? (<>
      <Lab t={it.a} /><Hd it={it} x={100} y={200} w={760} hMax={520} fsMax={110} />{it.s && <Sub t={it.s} x={100} y={760} w={740} fs={34} />}
      {(it.items ?? []).map((t, i, a) => <div key={i} style={{ position: "absolute", left: 980, right: 100, top: 160 + i * (760 / a.length), height: 760 / a.length, borderTop: `1px solid ${LINE}`, display: "flex", alignItems: "center", gap: 30 }}><span style={{ fontFamily: MONO, fontSize: 24, color: MUTE, width: 54 }}>{String(i + 1).padStart(2, "0")}</span><span style={{ fontFamily: SANS, fontSize: 44, color: "#fff", lineHeight: 1.15 }}>{t}</span></div>)}
    </>) : it.k === "vs" ? (<>
      <Lab t={it.a} /><Hd it={it} x={100} y={170} w={1720} hMax={200} fsMax={110} />
      {(it.items ?? []).slice(0, 2).map((r, i) => { const [t, d] = r.split("|"); return <div key={i} style={{ position: "absolute", left: 100 + i * 870, top: 440, width: 850, height: 480, borderRadius: 26, background: i ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)", border: `1px solid ${LINE}`, padding: 56, boxSizing: "border-box" }}><div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 6, color: MUTE, textTransform: "uppercase" }}>{t}</div><div style={{ fontFamily: SANS, fontSize: 58, color: "#fff", marginTop: 30, lineHeight: 1.15 }}>{d}</div></div>; })}
    </>) : (<>
      <Lab t={it.a} /><Hd it={it} x={100} y={200} w={880} hMax={500} fsMax={124} />{it.s && <Sub t={it.s} x={100} y={640} w={820} />}
      <Vis v={it.v} x={1040} y={160} w={780} h={760} />
    </>)}
    <Foot n={n} />
  </>);
};
export const AegisLand = makeStill((data as It[]).map((it, i) => () => <Poster it={it} n={i + 1} />), "#050505", 1920, 1080);
