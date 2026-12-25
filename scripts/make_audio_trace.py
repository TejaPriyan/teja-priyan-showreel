"""Synthesizes a sleek, minimal 126 BPM dark-tech cinematic pulse score (47s, D minor)
plus surgical X-Ray SFX (laser, sub, whoosh, blip, key) into public/audio/."""
import numpy as np, wave, os

SR = 44100
ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "public", "audio")
os.makedirs(os.path.join(OUT, "sfx"), exist_ok=True)
rng = np.random.default_rng(77)


def write(path, x, peak=0.88):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    m = np.max(np.abs(x)) or 1
    data = (x / m * peak * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())


def t_(sec):
    return np.arange(int(sec * SR)) / SR


def lp(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a) * x[i] + a * s; y[i] = s
    return y


def hp(x, cutoff):
    return x - lp(x, cutoff)


def saw(freq, t):
    ph = freq * t
    return 2 * (ph - np.floor(ph + 0.5))


# ───────────────────────── SFX ─────────────────────────
def laser_sfx():
    t = t_(0.65)
    f = 420 + 2400 * np.exp(-t * 5.5) + 120 * np.sin(2 * np.pi * 18 * t)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5)
    air = hp(lp(rng.standard_normal(len(t)), 4800), 1200) * np.exp(-t * 6.5) * 0.45
    return tone * 0.75 + air


def sub_sfx():
    t = t_(1.35)
    f = 34 + 68 * np.exp(-t * 9)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.8)
    punch = lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 24) * 0.45
    return sub + punch


def whoosh_sfx():
    t = t_(0.50)
    n = rng.standard_normal(len(t))
    env = np.where(t < 0.14, (t / 0.14) ** 2, np.exp(-(t - 0.14) * 9.5))
    band = hp(lp(n, 3200), 320) * env
    return np.stack([band * np.linspace(1, 0.4, len(t)), band * np.linspace(0.4, 1, len(t))], 1)


def blip_sfx():
    t = t_(0.11)
    return (np.sin(2 * np.pi * 1980 * t) + 0.35 * np.sin(2 * np.pi * 2970 * t)) * np.exp(-t * 48)


def key_sfx():
    t = t_(0.045)
    click = hp(rng.standard_normal(len(t)), 2200) * np.exp(-t * 140)
    body = np.sin(2 * np.pi * 420 * t) * np.exp(-t * 110) * 0.45
    return click + body


for name, fn in [("laser", laser_sfx), ("sub", sub_sfx), ("whoosh", whoosh_sfx), ("blip", blip_sfx), ("key", key_sfx)]:
    write(os.path.join(OUT, "sfx", f"{name}.wav"), fn())
print("trace sfx built")

# ───────────────────────── MUSIC (126 BPM, D minor, 47s) ─────────────────────────
BPM = 126; BEAT = 60 / BPM; DUR = 47.0
N = int(DUR * SR); T = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
CHORDS = [[62, 65, 69], [58, 62, 65], [60, 64, 67], [57, 60, 64]]  # Dm Bb C Am
ROOTS = [38, 34, 36, 33]
DROP = 4.3
BUILD = 35.7
FINALE = 37.9


def add(buf, x, at, g=1.0):
    i = int(at * SR)
    if i >= N: return
    j = min(N, i + len(x)); buf[i:j] += x[: j - i] * g


chord_at = lambda s: int((s // (8 * BEAT)) % 4)
beat_pos = (T % BEAT) / BEAT
pump = np.where(T >= DROP, 0.42 + 0.58 * np.clip(beat_pos * 3.0, 0, 1) ** 0.85, 1.0)

# Dark atmospheric detuned synth pad
padL = np.zeros(N); padR = np.zeros(N)
seg = 8 * BEAT
for k in range(int(DUR / seg) + 1):
    nt = t_(seg + 0.3)
    ch = CHORDS[k % 4]
    xL = sum(saw(NOTE(m) * 0.997, nt) + 0.4 * np.sin(2 * np.pi * NOTE(m - 12) * nt) for m in ch)
    xR = sum(saw(NOTE(m) * 1.003, nt) + 0.4 * np.sin(2 * np.pi * NOTE(m - 12) * nt) for m in ch)
    env = np.clip(nt / 0.25, 0, 1) * np.clip((seg + 0.3 - nt) / 0.3, 0, 1)
    add(padL, xL * env, k * seg); add(padR, xR * env, k * seg)
padL = lp(padL, 1200); padR = lp(padR, 1200)
L += padL * 0.11 * pump; R += padR * 0.11 * pump

# Driving 16th-note dark-tech pulsing bass
bass = np.zeros(N)
b = DROP
while b < DUR - 1.8:
    if not (BUILD <= b < FINALE):
        r = ROOTS[chord_at(b)]
        nt = t_(BEAT / 4 * 0.9)
        x = (saw(NOTE(r), nt) * 0.55 + np.sin(2 * np.pi * NOTE(r) * nt)) * np.exp(-nt * 7.5)
        add(bass, x, b)
    b += BEAT / 4
bass = lp(bass, 620)
L += bass * 0.46 * pump; R += bass * 0.46 * pump

# Crisp surgical arpeggio ticks (16ths from Map scene onward)
arpL = np.zeros(N); arpR = np.zeros(N)
pat = [0, 2, 1, 2, 0, 1, 2, 0]
b, k = 7.0, 0
while b < DUR - 2.0:
    ch = CHORDS[chord_at(b)]
    m = ch[pat[k % 8]] + 12
    nt = t_(BEAT / 4)
    x = np.sin(2 * np.pi * NOTE(m) * nt) * np.exp(-nt * 28)
    if k % 2: add(arpL, x, b, 0.11)
    else: add(arpR, x, b, 0.11)
    b += BEAT / 4; k += 1
L += arpL + arpR * 0.4; R += arpR + arpL * 0.4

# Tight electronic kick + surgical hi-hat
kt = t_(0.35)
kick = np.sin(2 * np.pi * np.cumsum(44 + 110 * np.exp(-kt * 40)) / SR) * np.exp(-kt * 8.5)
ht = t_(0.05)
hat = hp(rng.standard_normal(len(ht)), 8500) * np.exp(-ht * 75)
b = DROP
while b < DUR - 2.0:
    if not (BUILD <= b < FINALE):
        add(L, kick, b, 0.62); add(R, kick, b, 0.62)
        add(L, hat, b + BEAT / 2, 0.13); add(R, hat, b + BEAT / 2, 0.16)
    b += BEAT

# Delay tail + clean fade
dl = int(BEAT * 0.75 * SR)
L[dl:] += R[:-dl] * 0.14; R[dl:] += L[:-dl] * 0.14
env = np.clip((DUR - T) / 1.8, 0, 1) * np.clip(T / 0.12, 0, 1)
mix = np.stack([L * env, R * env], 1)
mix = np.tanh(mix / (np.max(np.abs(mix)) or 1) * 1.45)
write(os.path.join(OUT, "trace_music.wav"), mix)
print("trace_music done")
