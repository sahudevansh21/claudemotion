"""aegis.pq launch film score + UI sound (original, generated).

Reads scene starts from src/compositions/AegisPQ/film.json; the event times
below are scene-local seconds that mirror the timings in AegisPQ/Film.tsx.
Writes public/aegispq/audio/mix.wav (48 kHz stereo, ~-14 LUFS after limiter).
"""
import json
import pathlib

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

ROOT = pathlib.Path(__file__).resolve().parents[2]
film = json.loads((ROOT / "src/compositions/AegisPQ/film.json").read_text())
SC = {s["id"]: s["start"] for s in film["scenes"]}
SR = 48000
DUR = film["seconds"]
N = int(SR * DUR)
rng = np.random.default_rng(7)


def t_(d):
    return np.arange(int(SR * d)) / SR


def lp(x, f):
    b, a = butter(2, f / (SR / 2), "low")
    return lfilter(b, a, x)


def hp(x, f):
    b, a = butter(2, f / (SR / 2), "high")
    return lfilter(b, a, x)


def env(n, a, r):
    e = np.ones(n)
    na = max(1, int(a * SR))
    e[:na] = np.linspace(0, 1, na)
    e *= np.exp(-np.arange(n) / (r * SR))
    return e


def add(buf, x, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N:
        return
    x = x[: N - i]
    buf[0, i : i + len(x)] += x * gain * (1 - max(0, pan))
    buf[1, i : i + len(x)] += x * gain * (1 + min(0, pan))


def mtof(m):
    return 440 * 2 ** ((m - 69) / 12)


music = np.zeros((2, N))
sfx = np.zeros((2, N))

# ---- harmony: 100 BPM, Am9 - Fmaj7 - C(add9) - G6, one chord per bar
BPM = 100
beat = 60 / BPM
bar = 4 * beat
CHORDS = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 69], [48, 55, 60, 62, 64], [55, 59, 62, 64, 67]]
for k in range(int(DUR / bar) + 1):
    ch = CHORDS[k % 4]
    d = bar + 0.6
    tt = t_(d)
    pad = sum(np.sin(2 * np.pi * mtof(m) * tt + i) + 0.4 * np.sin(2 * np.pi * mtof(m) * 1.003 * tt) for i, m in enumerate(ch))
    pad = lp(pad, 1800) * np.minimum(1, tt / 0.5) * np.minimum(1, (d - tt) / 0.6)
    add(music, pad, k * bar, 0.035, pan=0.15 * ((k % 2) * 2 - 1))
    # sub
    sub = np.sin(2 * np.pi * mtof(ch[0] - 12) * tt) * env(len(tt), 0.01, 1.2)
    add(music, sub, k * bar, 0.16)
    # soft pluck arpeggio on 8ths
    for j in range(8):
        m = ch[(j * 2) % len(ch)] + 12
        tp = t_(0.5)
        pl = (np.sin(2 * np.pi * mtof(m) * tp) + 0.3 * np.sin(4 * np.pi * mtof(m) * tp)) * env(len(tp), 0.003, 0.12)
        add(music, pl, k * bar + j * beat / 2, 0.05, pan=0.35 if j % 2 else -0.35)

# ---- drums (in at "built", out for the wall riser, out at the end card)
def kick():
    tt = t_(0.35)
    f = 50 + 90 * np.exp(-tt * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.001, 0.12)


def hat():
    x = hp(rng.standard_normal(int(0.05 * SR)), 7000)
    return x * env(len(x), 0.0005, 0.012)


def clap():
    x = lp(hp(rng.standard_normal(int(0.2 * SR)), 900), 5000)
    return x * env(len(x), 0.002, 0.06)


drum_on = [(SC["built"], SC["wall"]), (SC["works"], SC["end"])]
step = beat / 2
for i in range(int(DUR / step)):
    at = i * step
    if not any(a <= at < b for a, b in drum_on):
        continue
    if i % 2 == 0:
        add(music, kick(), at, 0.55)
    add(music, hat(), at + (0.012 if i % 2 else 0), 0.10 if i % 2 else 0.06, pan=0.3)
    if i % 8 == 4:
        add(music, clap(), at, 0.22)

# ---- UI sound
def tick():
    x = hp(rng.standard_normal(int(0.02 * SR)), 3000)
    return x * env(len(x), 0.0003, 0.004)


def click():
    tt = t_(0.06)
    return (np.sin(2 * np.pi * 1900 * tt) * 0.6 + hp(rng.standard_normal(len(tt)), 2500) * 0.4) * env(len(tt), 0.0005, 0.012)


def pop():
    tt = t_(0.18)
    f = 520 + 380 * np.exp(-tt * 40)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.002, 0.05)


def whoosh(d=0.4, up=False):
    n = int(d * SR)
    x = rng.standard_normal(n)
    lo, hi = lp(x, 900), lp(x, 4000)
    m = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    y = hp(lo * (1 - m) + hi * m, 200)
    return y * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5


def chime():
    tt = t_(2.2)
    return sum(np.sin(2 * np.pi * mtof(m) * tt) * a for m, a in [(84, 1), (91, 0.5), (96, 0.3)]) * env(len(tt), 0.002, 0.6)


def riser(d):
    n = int(d * SR)
    x = rng.standard_normal(n)
    m = np.linspace(0, 1, n) ** 2
    return hp(lp(x, 600) * (1 - m) + lp(x, 6000) * m, 300) * m


S = SC
for i in range(11):
    add(sfx, tick(), S["intro"] + 0.12 + i / 13, 0.35, pan=0.1)
add(sfx, whoosh(0.35), S["intro"] + 1.3, 0.22)
for i in range(8):
    add(sfx, tick(), S["logo"] + 0.25 + i * 0.085, 0.4)
add(sfx, whoosh(0.45), S["logo"] + 1.38, 0.3, pan=-0.3)
for t in [0.15, 0.7, 1.25, 1.8]:
    add(sfx, whoosh(0.3, up=True), S["built"] + t, 0.12)
for t in [0.62, 1.17, 1.72, 2.12]:
    add(sfx, click(), S["built"] + t, 0.4)
add(sfx, whoosh(0.5), S["built"] + 2.25, 0.16)
add(sfx, whoosh(0.45), S["built"] + 2.78, 0.3, pan=-0.3)
add(sfx, pop(), S["inout"] + 0.05, 0.35)
add(sfx, whoosh(0.35, up=True), S["inout"] + 0.95, 0.14)
add(sfx, click(), S["inout"] + 1.72, 0.4)
add(sfx, whoosh(0.3), S["inout"] + 1.93, 0.2)
for i in range(4):
    add(sfx, pop(), S["headline"] + 0.08 + i * 0.17, 0.16)
add(sfx, whoosh(0.45), S["headline"] + 1.33, 0.3, pan=-0.3)
for i in range(0, 33, 2):
    add(sfx, tick(), S["panic"] + 0.12 + i / 40, 0.3)
add(sfx, click(), S["panic"] + 1.02, 0.42)
add(sfx, whoosh(0.45, up=True), S["panic"] + 1.3, 0.14)
add(sfx, click(), S["panic"] + 2.55, 0.42)
add(sfx, whoosh(0.3), S["panic"] + 3.13, 0.22)
add(sfx, riser(0.6), S["wall"], 0.12)
add(sfx, pop(), S["wall"] + 0.6, 0.2)
for k in (1, 2, 3):
    add(sfx, whoosh(0.3), S["works"] + k * 0.5 - 0.12, 0.18, pan=-0.4)
add(sfx, whoosh(0.3), S["works"] + 1.73, 0.18)
for i in range(8):
    add(sfx, tick(), S["end"] + 0.1 + i * 0.075, 0.4)
add(sfx, chime(), S["end"] + 0.82, 0.12)
add(sfx, pop(), S["end"] + 1.05, 0.25)

# ---- duck the bed under the end card, mix, limit
fade = np.ones(N)
e0 = int(S["end"] * SR)
fade[e0:] = np.linspace(1, 0.45, N - e0)
fade[-int(0.6 * SR):] *= np.linspace(1, 0, int(0.6 * SR))
mix = music * fade + sfx
mix *= 10 ** (4.2 / 20)
peak = 10 ** (-3.5 / 20)
mix = np.tanh(mix / peak) * peak
# tame inter-sample overs from the sharp ticks, then re-trim the sample peak
mix = np.stack([lp(ch, 14000) for ch in mix])
mix *= peak / max(peak, np.abs(mix).max())
out = ROOT / "public/aegispq/audio/mix.wav"
out.parent.mkdir(parents=True, exist_ok=True)
wavfile.write(out, SR, (mix.T * 32767).astype(np.int16))
print("wrote", out)
