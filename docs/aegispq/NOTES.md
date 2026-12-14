# aegis.pq — X cards + launch film

## 20 X cards (`AegisPQX20`)
`src/compositions/XPosts/aegispq_x20.tsx`, 1920x1080 design, fps=1, frame N = post N+1.
Rendered at `--scale=2` (3840x2160 PNG) into `deliverables/AegisPQ/cards/`.
Copy and pill text follow `deliverables/AegisPQ/CONTENT_PLAN.md`; brand system from the handoff brief
(matte black, #EBEBEB type, italic-serif accent, #0E0E10 / 1px #2E2E34 IBM Plex Mono pill).
Logo: `public/aegispq/logo.png` (white) and `logo-dark.png`, keyed from the supplied wordmark.

## Launch film (`AegisPQFilm`)
`src/compositions/AegisPQ/{Film.tsx, film.json, AegisPQFilm.tsx}`, 20 s, 1920x1080 @ 120 fps (user request).
Motion grammar: the supplied "Widget Studio" film (`docs/references/ANALYSIS.md`).
Score + UI sound: `python3 scripts/aegispq/generate_audio.py` → `public/aegispq/audio/mix.wav` (~-14.6 LUFS, -3 dBTP).

| Time | Beat |
| --- | --- |
| 0-1.6 | "Introducing" typed with a caret |
| 1.6-3.4 | aegis.pq wordmark types on, exits with motion blur |
| 3.4-6.6 | "Built for your smart account." Q-Score / vault / panic / Nestora cards fan on a tilted plane, spread, exit |
| 6.6-8.8 | "Address in." pill becomes the Q-Score card: "Grade out." (Grade A, 98/100, CBOM export) |
| 8.8-10.6 | "A post-quantum upgrade layer." word by word on a dotted grid |
| 10.6-14.0 | activateQuantumPanic typed + sent (35,095 gas, local Anvil); account shows ECDSA locked / Falcon active; toggle ECDSA → Falcon-512 quote: Reverted → Settled |
| 14.0-16.0 | Wall of cards under depth blur: "One account. Two signature paths." |
| 16.0-18.0 | "Works on Ethereum. / Base. / Safe. / agent escrows." |
| 18.0-20.0 | Wordmark types on, "The post-quantum upgrade layer.", aegispq.vercel.app, status line |

All figures are from the brief. The address (0x7a1f…e09b) and preimage (0x9f3c…a71e) are illustrative placeholders.
