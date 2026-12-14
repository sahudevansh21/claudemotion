# aegis.pq — 20-post X content planner

Built from the AegisPQ handoff brief. Every number below comes from the brief's
"Verified Technical Facts" table, with the labels the brief requires.

**Rules applied to every post**
- No em dashes, no hype words (revolutionize, game-changer, seamless, robust, delve, leverage).
- Each post is under 280 characters (count in brackets; X counts each link as 23).
- Gas figures are always labelled "local Anvil" or "Foundry VM". EIP-8052 savings are always labelled "Draft assumption". FIPS 206 (Falcon) is always called a draft.
- Status line: every product post gets this as the **first reply**, so the main post keeps its room.
  `Status: unaudited, testnet / local devnet only. Not financial advice.`
- Link: use `aegispq.vercel.app` only. The Embarko mirror expires 15 Dec 2026.

**Cadence:** 4 posts a week (Mon to Thu), 9am in your audience's main timezone. Post 1 is already live, so the calendar starts with Post 2.

---

## Calendar

| # | Date | Pillar | Hook | Format |
|---|---|---|---|---|
| 1 | Live | Exposure | One transaction exposes your pubkey | Card (done) |
| 2 | Tue 15 Dec | Launch film | Introducing aegis.pq | Video |
| 3 | Wed 16 Dec | Education | nonce 0 vs nonce 1+ | Split card |
| 4 | Thu 17 Dec | Product: /q-score | A to F grades + CBOM | Card |
| 5 | Mon 21 Dec | EIP-7702 | Delegation is a bridge | Card |
| 6 | Tue 22 Dec | Kill-switch | 35,095 gas panic | Card |
| 7 | Wed 23 Dec | Safe unfreeze | Freeze fast, unfreeze slow | Card |
| 8 | Thu 24 Dec | Product: /vault | Zero external scripts | Card |
| 9 | Mon 28 Dec | Recovery | 2-of-3 Shamir shares | Card |
| 10 | Tue 29 Dec | Gas truth | 3.45M gas, said plainly | Split card |
| 11 | Wed 30 Dec | Standards honesty | FIPS 206 is still a draft | Table card |
| 12 | Thu 31 Dec | Agentic commerce | Rogue quote reverts, Falcon settles | Split card |
| 13 | Mon 04 Jan | Bots + ERC-7579 | Scoped session keys | Card |
| 14 | Tue 05 Jan | Kohaku security | #256 and #408 | Card |
| 15 | Wed 06 Jan | Parametric cover | No self-triggers | Card |
| 16 | Thu 07 Jan | Chain mempool (T4) | ETH mempool vs Base sequencer | Split card |
| 17 | Mon 11 Jan | Hardware gap (T2) | Watch the gap | Card |
| 18 | Tue 12 Jan | Bitcoin scanner (T7) | Read-only bc1 scan | Card |
| 19 | Wed 13 Jan | Who it's for | Risk hygiene, not hype | Card |
| 20 | Thu 14 Jan | Call to test | Run your Q-Score | Wordmark card |

---

## Posts

Each visual line plugs into the brief's standard Nano Banana 3 template:
**Hero** = the two centre lines (*italic* = the serif word), **Pill** = the bottom pill.

### 1 · Exposure · Live
Already posted (260 chars). Visual — Hero: `One transaction.` / `*Exposed* forever.` · Pill: `Q-SCORE AUDIT • FALCON-512 • ~35K GAS PANIC`

### 2 · Launch film · Tue 15 Dec
```text
aegis.pq is a post-quantum upgrade layer for Ethereum and Base smart accounts.

Scan your exposure. Mint Falcon-512 keys in your browser. Arm a kill-switch for ECDSA.

20 seconds, start to finish.

aegispq.vercel.app
```
Attach: the launch film (`brag-output/brag.mp4`, 1920x1080). First reply: status line.

### 3 · Education · Wed 16 Dec
```text
nonce == 0: only your address hash is on-chain.
nonce >= 1: your secp256k1 pubkey is recoverable from that signature. Forever.

One spend changes your risk. Most people don't know which side their wallet is on.

Check yours: aegispq.vercel.app/q-score
```
Visual — split card. Left: `NONCE 0` / `*Hashed.*` Right: `NONCE 1+` / `*Public.*` · Pill: `SECP256K1 • ONE SIGNATURE • PERMANENT`

### 4 · Product: /q-score · Thu 17 Dec
```text
Q-Score grades any 0x address A to F.

It reads the nonce, checks contract bytecode for ecrecover (0x01), and exports a CycloneDX 1.6 CBOM your risk committee can file.

Grade A takes a Falcon-only account. No ECDSA owner at all.
```
Visual — Hero: `Grade C (62/100)` vs `Grade *A* (98/100)` side by side · Pill: `QSCORE-V2.0 • A–F GRADING • CYCLONEDX 1.6 CBOM`

### 5 · EIP-7702 · Mon 21 Dec
```text
EIP-7702 delegation is a bridge, not a fix.

The root secp256k1 key still exists and can still sign. That's why Q-Score caps delegated EOAs below Grade A.

The real move: sweep core assets to a Falcon-only account (ecdsaOwner = address(0)).
```
Visual — Hero: `7702 bridge ≠` / `*Grade A.*` · Pill: `ROOT KEY STILL SIGNS • SWEEP TO FALCON-ONLY`

### 6 · Kill-switch · Tue 22 Dec
```text
activateQuantumPanic(preimage)

One Keccak preimage. One transaction. Every 0x00 ECDSA path on the account locks.

35,095 gas on local Anvil. The commitment is single-use, and only a Falcon-signed, timelocked unfreeze opens it again.
```
Visual — Hero: `activateQuantumPanic()` / `ECDSA, *locked.*` · Pill: `35,095 GAS (LOCAL ANVIL) • SINGLE-USE KECCAK • ECDSA LOCKED`

### 7 · Safe unfreeze · Wed 23 Dec
```text
A panic freeze shouldn't be a tomb.

Unfreezing takes a Falcon-512 signature, a 24h timelock and a fresh Keccak commitment. You get the account back. Someone holding your old ECDSA key doesn't.

Freeze fast. Unfreeze slow.
```
Visual — Hero: `Freeze fast.` / `Unfreeze *slow.*` · Pill: `FREEZE: 35K GAS • UNFREEZE: FALCON + 24H TIMELOCK`

### 8 · Product: /vault · Thu 24 Dec
```text
/vault runs entirely in your browser.

Strict CSP (default-src 'self'). A 43-asset SHA-384 SRI manifest. Zero external scripts. scrypt + AES-256-GCM, client-side.

Your keys are made in the tab. They don't leave it.
```
Visual — Hero: `Made in the tab.` / `*Kept* there.` · Pill: `ZERO EXTERNAL SCRIPTS • SCRYPT + AES-256-GCM • 43-ASSET SRI`

### 9 · Recovery · Mon 28 Dec
```text
Losing a post-quantum key is still losing a key.

/vault splits your ML-KEM-768 recovery key into 2-of-3 Shamir shares over GF(256). Any two restore it. One alone reveals nothing.

ML-KEM is FIPS 203. Final since Aug 2024.
```
Visual — Hero: `Two of three.` / `*Recovered.*` · Pill: `ML-KEM-768 (FIPS 203) • 2-OF-3 SHAMIR GF(256)`

### 10 · Gas truth · Tue 29 Dec
```text
Falcon-512 verification on the EVM today: 3,449,966 avg gas (ZKNox ETHFALCON, Foundry VM).

That's expensive. We're not hiding it.

EIP-8052 would add a precompile, but it's a Draft. Any savings we show from it are labeled as an assumption.
```
Visual — split card. Left: `ETHFALCON` / `*3.45M* gas` Right: `EIP-8052` / `*Draft* assumption` · Pill: `MEASURED ON FOUNDRY VM • NO ROUNDED-DOWN NUMBERS`

### 11 · Standards honesty · Wed 30 Dec
```text
Standards check, Dec 2026:

FIPS 203 (ML-KEM): final
FIPS 204 (ML-DSA): final
FIPS 205 (SLH-DSA): final
FIPS 206 (FN-DSA / Falcon): draft

We use Falcon-512. We don't call it a finalized NIST standard, because it isn't one yet.
```
Visual — table card: `FIPS 203 / 204 / 205 — FINAL` · `FIPS 206 — *DRAFT*` · Pill: `FINAL AUG 2024 • FIPS 206 SUBMITTED AUG 2025`

### 12 · Agentic commerce · Thu 31 Dec
```text
What happens to agent commerce when ECDSA is frozen?

NestoraEscrowCommerce checks merchant agent USDC quotes through ERC-1271. In panic mode a rogue ECDSA quote reverts. A Falcon-512 quote settles.

Same escrow. Different signature.
```
Visual — split card. Left: `ECDSA quote` / `*Reverted.*` Right: `Falcon-512` / `*Settled.*` · Pill: `ERC-1271 • USDC ESCROW • PANIC MODE`

### 13 · Bots + ERC-7579 · Mon 04 Jan
```text
Your trading bot doesn't need your whole wallet.

The AegisPQ ERC-7579 validator issues mode 0x02 session keys with a per-op spend cap and a target allowlist.

Scoped access for agents, on a validator built for the EIP-8052 / 8141 path.
```
Visual — Hero: `Mode 0x02.` / `*Scoped* keys.` · Pill: `SESSION KEY • SPEND CAP • TARGET ALLOWLIST`

### 14 · Kohaku security · Tue 05 Jan
```text
Two issues from EF's Kohaku tracker, fixed in AegisPQAccount:

#256: every signature binds chainId + account + nonce. No replays across chains or accounts.

#408: key rotation waits 24h, a guardian can cancel it, then a 6h cooldown.
```
Visual — Hero: `Bound.` / `*Timelocked.*` · Pill: `CHAINID + ACCOUNT + NONCE • 24H ROTATION + GUARDIAN VETO`

### 15 · Parametric cover · Wed 06 Jan
```text
Cover you can trigger yourself isn't cover.

SafeFiParametricCover pays out only on 2-of-3 independent oracle attestations, after a waiting period (7 days by default). The insured account can't self-trigger.

Pricing starts from your Q-Score.
```
Visual — Hero: `Self-trigger:` / `*Blocked.*` · Pill: `2-OF-3 ATTESTATION • 7-DAY WAIT • Q-SCORE PRICED`

### 16 · Chain mempool (T4) · Thu 07 Jan
```text
Where your transaction waits matters for quantum risk.

Ethereum L1: a public P2P mempool. Your signed tx, and the pubkey in it, is visible before inclusion.
Base: one sequencer, ~200ms blocks.

The /trader desk models both routes.
```
Visual — split card. Left: `ETH L1` / `*Public* mempool` Right: `Base` / `*Sequencer* canonical` · Pill: `T4 • CHAIN MEMPOOL MODEL • /TRADER`

### 17 · Hardware gap (T2) · Mon 11 Jan
```text
The hardware gap, tracked live in /trader:

Quantinuum: 48 logical qubits demonstrated
IBM: 200 planned
Google: 1,200 logical qubit benchmark (Mar 2026)

Nobody knows the exact date. Watch the gap instead of guessing it.
```
Visual — Hero: `48 demonstrated.` / `*1,200* logical.` · Pill: `T2 • HARDWARE-GAP METER • QUANTUM-MILESTONES.JSON`
> **Check before posting:** the brief calls Google's 1,200 a "Mar 2026 benchmark" in one place and a "target" in another. Confirm which one it is against `data/quantum-milestones.json`, and use the same word in the post and the card.

### 18 · Bitcoin scanner (T7) · Tue 12 Jan
```text
Bitcoin holders, this one's for you.

Paste a bc1 address. The read-only scanner checks P2TR exposure vs fresh P2WPKH via the Blockstream API, and cites BIP-360 (still a Draft).

No keys. No signing. Just a read.
```
Visual — Hero: `Read-only.` / `*bc1* scan.` · Pill: `NO KEYS • BLOCKSTREAM API • BIP-360 DRAFT`

### 19 · Who it's for · Wed 13 Jan
```text
Who is post-quantum tooling for, before anyone can break a key?

Funds and DAO treasuries that need a crypto inventory for their risk committee.
Agent and bot desks that need scoped keys and verifiable escrows.

Risk hygiene, not quantum hype.
```
Visual — Hero: `Risk hygiene.` / `Not *hype.*` · Pill: `FUNDS • DAO TREASURIES • AGENT DESKS`
(This post doesn't name customers or claim paying users, as the brief requires.)

### 20 · Call to test · Thu 14 Jan
```text
Run your Q-Score.

Paste any 0x or bc1 address and get your grade in seconds.

aegispq.vercel.app

Testnet / local devnet only. Unaudited. Not financial advice.
```
Visual — centred `aegis.pq` wordmark, line under it: `Run your *Q-Score.*` · Pill: `RUN YOUR Q-SCORE ->`

---

## Before you post
- Run each draft through `.agent/skills/ig-human` (`humanize.py` + `detect.py`, target HUMAN SCORE >= 70). That skill isn't in this repo, so these drafts haven't been scored.
- Brand note: the live site uses warm amber retro-hardware art. These cards follow the brief's monochrome editorial system. If you want the cards to match the site instead, change the palette in the template once and every card follows.
