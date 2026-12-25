"""Synthesizes Hopkey 2.0's upbeat futuristic cobalt-tech pulse score (53.2s, 122 BPM, D minor / F major lift)
plus custom tactile UI SFX (keyturn, pop, whoosh, tear, sub, blip, switch, burn, chime) into public/audio/."""
import os
import wave
import numpy as np

SR = 44100
ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "public", "audio")
SFX_DIR = os.path.join(OUT, "hopkey_sfx")
os.makedirs(SFX_DIR, exist_ok=True)
rng = np.random.default_rng(2026)


def write(path, x, peak=0.88):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    m = np.max(np.abs(x)) or 1.0
    data = (x / m * peak * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())


def t_(sec):
    return np.arange(int(sec * SR)) / SR


def lp(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    s = 0.0
    for i in range(len(x)):
        s = (1 - a) * x[i] + a * s
        y[i] = s
    return y


def hp(x, cutoff):
    return x - lp(x, cutoff)


def saw(freq, t):
    ph = freq * t
    return 2.0 * (ph - np.floor(ph + 0.5))


# ───────────────────────── TACTILE HOPKEY SFX ─────────────────────────
def keyturn_sfx():
    """Metallic crisp lock-unlock + marigold shimmer chord."""
    t = t_(0.55)
    click1 = hp(rng.standard_normal(len(t)), 2600) * np.exp(-t * 95) * 0.75
    t2 = np.maximum(0.0, t - 0.09)
    gate2 = (t >= 0.09).astype(np.float64)
    click2 = hp(rng.standard_normal(len(t)), 3400) * np.exp(-t2 * 85) * gate2 * 0.65
    ring = (
        np.sin(2 * np.pi * 880 * t2) * 0.45
        + np.sin(2 * np.pi * 1318.5 * t2) * 0.35
        + np.sin(2 * np.pi * 1760 * t2) * 0.25
    ) * np.exp(-t2 * 8.5) * gate2
    return click1 + click2 + ring * 0.65


def pop_sfx():
    """Tactile neo-brutalist boarding-pass code-cell pop."""
    t = t_(0.085)
    f = 420 + 680 * np.exp(-t * 65)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 42)
    snap = hp(rng.standard_normal(len(t)), 2800) * np.exp(-t * 140) * 0.35
    return tone * 0.8 + snap


def whoosh_sfx():
    """Smooth directional stereo camera whip-pan whoosh."""
    t = t_(0.42)
    n = rng.standard_normal(len(t))
    env = np.where(t < 0.12, (t / 0.12) ** 1.8, np.exp(-(t - 0.12) * 10.5))
    band = hp(lp(n, 3600), 280) * env
    l_pan = np.linspace(1.0, 0.3, len(t))
    r_pan = np.linspace(0.3, 1.0, len(t))
    return np.stack([band * l_pan, band * r_pan], 1)


def tear_sfx():
    """Perforated ticket stub rip + sleek air sweep."""
    t = t_(0.36)
    n = rng.standard_normal(len(t))
    # Perforation micro-pulses (teeth tearing)
    teeth = 0.55 + 0.45 * np.maximum(0.0, np.sin(2 * np.pi * 38 * t))
    env = np.clip(t / 0.03, 0, 1) * np.exp(-t * 8.0)
    rip = hp(lp(n, 5800), 1400) * teeth * env
    return np.stack([rip * np.linspace(0.9, 0.4, len(t)), rip * np.linspace(0.4, 0.9, len(t))], 1)


def sub_sfx():
    """Clean cinematic sub-bass drop for Hero / Finale beats."""
    t = t_(1.2)
    f = 36 + 72 * np.exp(-t * 10.0)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.0)
    punch = lp(rng.standard_normal(len(t)), 850) * np.exp(-t * 28.0) * 0.4
    return sub + punch


def blip_sfx():
    """Crisp QR fountain block scan lock tick."""
    t = t_(0.09)
    return (np.sin(2 * np.pi * 1760 * t) + 0.35 * np.sin(2 * np.pi * 2640 * t)) * np.exp(-t * 52)


def switch_sfx():
    """Crisp hardware toggle click (Airplane Mode ON)."""
    t = t_(0.14)
    c1 = hp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 130) * 0.8
    t2 = np.maximum(0.0, t - 0.045)
    g2 = (t >= 0.045).astype(np.float64)
    tone = np.sin(2 * np.pi * 920 * t2) * np.exp(-t2 * 38) * g2 * 0.6
    return c1 + tone


def burn_sfx():
    """Satisfying ember crackle & vaporize sweep (Burn After Reading)."""
    t = t_(0.72)
    n = rng.standard_normal(len(t))
    env = np.where(t < 0.08, t / 0.08, np.exp(-(t - 0.08) * 4.2))
    whoosh = hp(lp(n, 4200), 600) * env * 0.65
    sparks = (rng.random(len(t)) > 0.996).astype(np.float64) * rng.uniform(0.6, 1.0, len(t))
    crackle = hp(lp(sparks * 6.0, 7500), 2200) * env
    drop = np.sin(2 * np.pi * np.cumsum(380 * np.exp(-t * 5.0)) / SR) * np.exp(-t * 5.5) * 0.35
    return whoosh + crackle + drop


def chime_sfx():
    """Mint-green verification success chord (F-A-C-E)."""
    t = t_(0.65)
    notes = [587.33, 739.99, 880.0, 1174.66]
    out = np.zeros(len(t))
    for i, freq in enumerate(notes):
        off = i * 0.04
        ti = np.maximum(0.0, t - off)
        g = (t >= off).astype(np.float64)
        out += np.sin(2 * np.pi * freq * ti) * np.exp(-ti * 6.5) * g * 0.32
    return out


for name, fn in [
    ("keyturn", keyturn_sfx),
    ("pop", pop_sfx),
    ("whoosh", whoosh_sfx),
    ("tear", tear_sfx),
    ("sub", sub_sfx),
    ("blip", blip_sfx),
    ("switch", switch_sfx),
    ("burn", burn_sfx),
    ("chime", chime_sfx),
]:
    write(os.path.join(SFX_DIR, f"{name}.wav"), fn())
print("hopkey sfx built")

# ───────────────────────── MUSIC (122 BPM, 53.2s, Kinetic Cobalt Pulse) ─────────────────────────
BPM = 122.0
BEAT = 60.0 / BPM
DUR = 53.2
N = int(DUR * SR)
T = np.arange(N) / SR
L = np.zeros(N)
R = np.zeros(N)

NOTE = lambda m: 440.0 * 2.0 ** ((m - 69) / 12.0)
# Uplifting modern product-launch progression: Dm9 -> Bbmaj7 -> Fadd9 -> Csus4
CHORDS = [
    [62, 65, 69, 76],  # Dm9
    [58, 62, 65, 69],  # Bbmaj7
    [65, 69, 72, 79],  # Fadd9
    [60, 65, 67, 72],  # Csus4
]
ROOTS = [38, 34, 41, 36]  # D2, Bb1, F2, C2

DROP = 4.45       # right on "Meet Hopkey."
BREAK_A = 33.90   # brief airy breath on "Zero internet? Flip on airplane mode."
DROP_B = 36.60    # resumes crisp rhythmic pulse on QR fountain stream
FINALE_LIFT = 43.55  # bright climax on "Three ways to move anything."


def add(buf, x, at, g=1.0):
    i = int(at * SR)
    if i >= N:
        return
    j = min(N, i + len(x))
    buf[i:j] += x[: j - i] * g


chord_at = lambda s: int((s // (8 * BEAT)) % 4)
beat_pos = (T % BEAT) / BEAT
active_groove = ((T >= DROP) & ~((T >= BREAK_A) & (T < DROP_B)))
pump = np.where(active_groove, 0.48 + 0.52 * np.clip(beat_pos * 2.8, 0, 1) ** 0.85, 1.0)

# 1. Warm lush cobalt-glass chord pad
padL = np.zeros(N)
padR = np.zeros(N)
seg = 8 * BEAT
for k in range(int(DUR / seg) + 1):
    nt = t_(seg + 0.35)
    ch = CHORDS[k % 4]
    xL = sum(0.55 * saw(NOTE(m) * 0.9975, nt) + 0.55 * np.sin(2 * np.pi * NOTE(m) * nt) for m in ch)
    xR = sum(0.55 * saw(NOTE(m) * 1.0025, nt) + 0.55 * np.sin(2 * np.pi * NOTE(m) * nt) for m in ch)
    env = np.clip(nt / 0.28, 0, 1) * np.clip((seg + 0.35 - nt) / 0.35, 0, 1)
    add(padL, xL * env, k * seg)
    add(padR, xR * env, k * seg)
padL = lp(padL, 1450)
padR = lp(padR, 1450)
L += padL * 0.095 * pump
R += padR * 0.095 * pump

# 2. Tight syncopated tech bassline
bass = np.zeros(N)
b = DROP
step = 0
bass_pat = [1.0, 0.0, 0.7, 0.9, 1.0, 0.0, 0.85, 0.5]
while b < DUR - 2.0:
    if not (BREAK_A <= b < DROP_B):
        vel = bass_pat[step % 8]
        if vel > 0:
            r = ROOTS[chord_at(b)]
            nt = t_(BEAT / 4 * 0.95)
            x = (saw(NOTE(r), nt) * 0.45 + np.sin(2 * np.pi * NOTE(r) * nt)) * np.exp(-nt * 7.2) * vel
            add(bass, x, b)
    b += BEAT / 4
    step += 1
bass = lp(bass, 680)
L += bass * 0.42 * pump
R += bass * 0.42 * pump

# 3. Tactile bright glassy key-pluck arpeggio (Hopkey signature sparkle!)
arpL = np.zeros(N)
arpR = np.zeros(N)
arp_pat = [0, 2, 1, 3, 2, 0, 3, 1]
b, k = 9.25, 0
while b < DUR - 2.1:
    ch = CHORDS[chord_at(b)]
    oct_up = 12 if b >= FINALE_LIFT else 0
    m = ch[arp_pat[k % 8]] + oct_up
    nt = t_(BEAT / 2)
    tone = (np.sin(2 * np.pi * NOTE(m) * nt) + 0.3 * np.sin(2 * np.pi * NOTE(m + 12) * nt)) * np.exp(-nt * 16.0)
    gain = 0.13 if b >= FINALE_LIFT else 0.095
    if k % 2 == 0:
        add(arpL, tone, b, gain)
    else:
        add(arpR, tone, b, gain)
    b += BEAT / 2
    k += 1
L += arpL + arpR * 0.35
R += arpR + arpL * 0.35

# 4. Crisp modern electronic drums (punchy kick + offbeat hi-hat + rim snap on 2 & 4)
kt = t_(0.32)
kick = np.sin(2 * np.pi * np.cumsum(46 + 115 * np.exp(-kt * 42)) / SR) * np.exp(-kt * 9.0)
ht = t_(0.045)
hat = hp(rng.standard_normal(len(ht)), 8200) * np.exp(-ht * 80)
st = t_(0.09)
snap = hp(lp(rng.standard_normal(len(st)), 4200), 1100) * np.exp(-st * 42) + np.sin(2 * np.pi * 620 * st) * np.exp(-st * 65) * 0.3

b = DROP
beat_i = 0
while b < DUR - 2.0:
    if not (BREAK_A <= b < DROP_B):
        add(L, kick, b, 0.56)
        add(R, kick, b, 0.56)
        add(L, hat, b + BEAT / 2, 0.11)
        add(R, hat, b + BEAT / 2, 0.14)
        if beat_i % 2 == 1 and b >= 9.25:
            add(L, snap, b, 0.18)
            add(R, snap, b, 0.16)
    b += BEAT
    beat_i += 1

# Stereo dotted-eighth echo + clean fade-in/out
dl = int(BEAT * 0.75 * SR)
L[dl:] += R[:-dl] * 0.13
R[dl:] += L[:-dl] * 0.13

env = np.clip((DUR - T) / 2.0, 0, 1) * np.clip(T / 0.15, 0, 1)
mix = np.stack([L * env, R * env], 1)
mix = np.tanh(mix / (np.max(np.abs(mix)) or 1.0) * 1.38)
write(os.path.join(OUT, "hopkey_music.wav"), mix)
print("hopkey_music.wav done")

