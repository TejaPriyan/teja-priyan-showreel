"""
TYPECRAFT 60 FPS Kinetic Studio Audio Engine
Generates:
  1. public/audio/typecraft_music.wav   (52.5s crisp 126 BPM sculptural studio groove)
  2. public/audio/typecraft_sfx/*.wav   (9 tactile physics, shatter, & warping SFX)
  3. src/typecraft/audioData.ts         (3120-frame 60 FPS beat/energy pulse data — zero equalizer bars)
"""
import math
import os
import wave
import numpy as np

SR = 48000
FPS = 60
TOTAL_FRAMES = 3120  # 52.00s @ 60 FPS
DUR = 52.5
N = int(SR * DUR)

os.makedirs("public/audio/typecraft_sfx", exist_ok=True)
os.makedirs("src/typecraft", exist_ok=True)


def save_wav(path: str, audio: np.ndarray):
    arr = np.asarray(audio, dtype=np.float32)
    if arr.ndim == 1:
        arr = np.stack([arr, arr], axis=1)
    peak = float(np.max(np.abs(arr)))
    if peak > 0.95:
        arr = arr * (0.95 / peak)
    pcm = np.clip(arr * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def one_pole_lp(x: np.ndarray, cutoff_hz: float) -> np.ndarray:
    rc = 1.0 / (2.0 * math.pi * cutoff_hz)
    dt = 1.0 / SR
    alpha = dt / (rc + dt)
    out = np.empty_like(x)
    prev = 0.0
    for i in range(len(x)):
        prev += alpha * (x[i] - prev)
        out[i] = prev
    return out


# ─────────────────────────────────────────────────────────────
#  1. MAIN 126 BPM SCULPTURAL KINETIC STUDIO GROOVE
# ─────────────────────────────────────────────────────────────
def build_music():
    rng = np.random.default_rng(2026)
    t = np.arange(N, dtype=np.float64) / SR
    bpm = 126.0
    beat_dur = 60.0 / bpm  # ~0.4762s
    sixteenth = beat_dur / 4.0

    L = np.zeros(N, dtype=np.float64)
    R = np.zeros(N, dtype=np.float64)

    # Clean glass-studio harmonic chord bed (Am9 -> Fmaj9 -> Cmaj9 -> G6)
    chords = [
        [220.00, 261.63, 329.63, 392.00, 493.88],
        [174.61, 220.00, 261.63, 329.63, 392.00],
        [130.81, 196.00, 246.94, 293.66, 329.63],
        [196.00, 246.94, 293.66, 329.63, 440.00],
    ]
    roots = [55.00, 43.65, 65.41, 49.00]  # A1, F1, C2, G1

    # Soft studio chord pad active from 2.6s onward (pauses briefly 43.9-46.2s for "Shape words. Break rules.")
    bar_dur = beat_dur * 4.0
    for bar_idx in range(int(DUR / bar_dur)):
        b_start = bar_idx * bar_dur
        if b_start < 2.2 or b_start > 50.8:
            continue
        i0 = int(b_start * SR)
        blen = min(int(bar_dur * SR), N - i0)
        if blen <= 0:
            continue
        bt = np.arange(blen, dtype=np.float64) / SR
        env = np.minimum(bt / 0.14, 1.0) * np.minimum((bar_dur - bt) / 0.18, 1.0)
        # Duck during staccato break (43.9-46.2s)
        sec_arr = b_start + bt
        staccato_mask = np.where((sec_arr >= 43.85) & (sec_arr <= 46.25), 0.15, 1.0)
        chord = chords[bar_idx % len(chords)]
        pad_l = np.zeros(blen)
        pad_r = np.zeros(blen)
        for ci, freq in enumerate(chord):
            detune = 1.0 + (ci - 2) * 0.0016
            sig = np.sin(2 * math.pi * freq * bt) * 0.048
            sig2 = np.sin(2 * math.pi * freq * detune * bt + 0.6) * 0.042
            pad_l += sig
            pad_r += sig2
        gain = 0.72 if b_start >= 6.9 else 0.42
        if b_start >= 46.2:
            gain = 0.92
        L[i0:i0 + blen] += pad_l * env * staccato_mask * gain
        R[i0:i0 + blen] += pad_r * env * staccato_mask * gain

    # Tight sculptural 126 BPM groove (kicks, woody/metallic claps, crisp syncopated plucks)
    kick_step = int(beat_dur * SR)
    six_step = int(sixteenth * SR)

    start_idx = int(2.64 * SR)
    pos = start_idx
    bnum = 0
    while pos < N - kick_step:
        sec = pos / SR
        in_break = 43.80 <= sec < 46.25
        if not in_break and sec < 51.0:
            # Punchy tight rubber-sub kick
            klen = min(int(0.17 * SR), N - pos)
            kt = np.arange(klen, dtype=np.float64) / SR
            kf = 48.0 + 145.0 * np.exp(-kt * 44.0)
            kph = np.cumsum(2 * math.pi * kf / SR)
            kenv = np.exp(-kt * 16.0)
            kgain = 0.44 if sec < 6.8 else (0.58 if sec >= 46.2 else 0.52)
            ksig = np.tanh(np.sin(kph) * 1.65) * kenv * kgain
            L[pos:pos + klen] += ksig
            R[pos:pos + klen] += ksig

            # Crisp metallic studio rim/snap on beats 2 & 4 (from 6.9s onward)
            if bnum % 2 == 1 and sec >= 6.8:
                slen = min(int(0.095 * SR), N - pos)
                st = np.arange(slen, dtype=np.float64) / SR
                snap = (
                    0.26 * rng.standard_normal(slen) * np.exp(-st * 48.0)
                    + 0.22 * np.sin(2 * math.pi * 880.0 * st) * np.exp(-st * 65.0)
                )
                L[pos:pos + slen] += snap * 0.92
                R[pos:pos + slen] += snap * 1.04

        pos += kick_step
        bnum += 1

    # Syncopated glassy pluck & bouncy kinetic bass (from 6.85s onward)
    pos = int(6.85 * SR)
    s16 = 0
    arp_notes = [440.0, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 392.0]
    while pos < N - six_step:
        sec = pos / SR
        in_break = 43.80 <= sec < 46.25
        if not in_break and sec < 50.8:
            bar = (s16 // 16) % len(roots)
            root = roots[bar]
            # Syncopated rubber-bass pattern (future-garage bounce!)
            bass_pat = [0.0, 0.0, 0.85, 0.0, 0.0, 0.70, 0.0, 0.90,
                        0.0, 0.0, 0.80, 0.55, 0.0, 0.75, 0.65, 0.0]
            b_vel = bass_pat[s16 % 16]
            if b_vel > 0:
                blen = min(int(sixteenth * 1.35 * SR), N - pos)
                bt = np.arange(blen, dtype=np.float64) / SR
                bf = root * (2.0 if s16 % 8 == 7 else 1.0)
                bw = 0.72 * np.sin(2 * math.pi * bf * bt) + 0.28 * np.sin(2 * math.pi * bf * 2.0 * bt)
                benv = np.minimum(bt / 0.005, 1.0) * np.exp(-bt * 12.0)
                L[pos:pos + blen] += bw * benv * 0.30 * b_vel
                R[pos:pos + blen] += bw * benv * 0.30 * b_vel

            # Crisp glassy kinetic marimba/chrome pluck on off-16ths
            pluck_pat = [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0]
            if pluck_pat[s16 % 16]:
                plen = min(int(0.11 * SR), N - pos)
                pt = np.arange(plen, dtype=np.float64) / SR
                pf = arp_notes[(s16 + bar * 2) % len(arp_notes)]
                # Glassy FM bell-pluck
                mod = np.sin(2 * math.pi * (pf * 2.0) * pt) * 1.2 * np.exp(-pt * 32.0)
                pluck = np.sin(2 * math.pi * pf * pt + mod) * np.exp(-pt * 24.0) * 0.13
                pan = -0.28 if (s16 % 2 == 0) else 0.28
                L[pos:pos + plen] += pluck * (1.0 - pan)
                R[pos:pos + plen] += pluck * (1.0 + pan)

            # Fine crisp studio hi-hat shuffle
            if s16 % 2 == 1:
                hlen = min(int(0.025 * SR), N - pos)
                ht = np.arange(hlen, dtype=np.float64) / SR
                hat = rng.standard_normal(hlen) * np.exp(-ht * 150.0) * (0.08 if s16 % 4 == 3 else 0.04)
                L[pos:pos + hlen] += hat * 1.1
                R[pos:pos + hlen] += hat * 0.9

        pos += six_step
        s16 += 1

    # Clean fade-out tail (51.0s -> 52.3s)
    fade_out = np.clip((52.2 - t) / 1.2, 0.0, 1.0)
    stereo = np.stack([L * fade_out, R * fade_out], axis=1)
    stereo = np.tanh(stereo * 1.05) * 0.86
    save_wav("public/audio/typecraft_music.wav", stereo)
    return stereo


# ─────────────────────────────────────────────────────────────
#  2. 9 BESPOKE TACTILE PHYSICS & WARPING SFX
# ─────────────────────────────────────────────────────────────
def build_sfx():
    rng = np.random.default_rng(777)

    # 1) drop_bounce.wav — physical gravity drop + double elastic bounce
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    sig = np.zeros(n)
    for t0, f0, g in [(0.0, 160.0, 0.85), (0.20, 210.0, 0.52), (0.34, 260.0, 0.30)]:
        i0 = int(t0 * SR)
        bl = min(int(0.16 * SR), n - i0)
        bt = np.arange(bl) / SR
        bf = f0 * np.exp(-bt * 12.0) + 46.0
        ph = np.cumsum(2 * math.pi * bf / SR)
        sig[i0:i0 + bl] += np.tanh(np.sin(ph) * 1.9) * np.exp(-bt * 19.0) * g
    save_wav("public/audio/typecraft_sfx/drop_bounce.wav", sig)

    # 2) whip_warp.wav — high-speed horizontal whip-pan velocity swoosh
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    env = np.sin(math.pi * t / 0.32) ** 1.3
    ns = one_pole_lp(rng.standard_normal(n).astype(np.float32), 1800.0).astype(np.float64)
    freq = 120.0 * np.exp(t * 7.8)
    ph = np.cumsum(2 * math.pi * freq / SR)
    wl = (0.55 * ns + 0.35 * np.sin(ph)) * env
    wr = (0.55 * np.roll(ns, 75) + 0.35 * np.sin(ph + 0.4)) * env
    save_wav("public/audio/typecraft_sfx/whip_warp.wav", np.stack([wl, wr], axis=1))

    # 3) grab_fling.wav — rubbery tactile grab + slingshot fling zip
    n = int(0.24 * SR)
    t = np.arange(n) / SR
    f_arr = 220.0 + 780.0 * (t / 0.24) ** 1.8
    ph = np.cumsum(2 * math.pi * f_arr / SR)
    env = np.minimum(t / 0.008, 1.0) * np.exp(-t * 10.5)
    save_wav("public/audio/typecraft_sfx/grab_fling.wav", np.sin(ph) * env * 0.8)

    # 4) twist_inflate.wav — resonant elastic swell / bulge pitch bend
    n = int(0.30 * SR)
    t = np.arange(n) / SR
    f_arr = 140.0 + 360.0 * np.sin(math.pi * t / 0.30)
    ph = np.cumsum(2 * math.pi * f_arr / SR)
    env = np.sin(math.pi * t / 0.30)
    save_wav("public/audio/typecraft_sfx/twist_inflate.wav", (0.7 * np.sin(ph) + 0.3 * np.sin(ph * 2)) * env * 0.78)

    # 5) liquid_wipe.wav — silky filtered fluid displacement ripple
    n = int(0.42 * SR)
    t = np.arange(n) / SR
    env = np.sin(math.pi * t / 0.42) ** 1.2
    wobble = 260.0 + 190.0 * np.sin(2 * math.pi * 11.0 * t) + 340.0 * (t / 0.42)
    ph = np.cumsum(2 * math.pi * wobble / SR)
    ns = one_pole_lp(rng.standard_normal(n).astype(np.float32), 1100.0).astype(np.float64)
    ll = (0.45 * np.sin(ph) + 0.42 * ns) * env
    lr = (0.45 * np.sin(ph + 0.8) + 0.42 * np.roll(ns, 110)) * env
    save_wav("public/audio/typecraft_sfx/liquid_wipe.wav", np.stack([ll, lr], axis=1))

    # 6) font_click.wav — razor-crisp mechanical letterpress foundry snap
    n = int(0.07 * SR)
    t = np.arange(n) / SR
    click = (
        0.75 * np.sin(2 * math.pi * 1450 * t) * np.exp(-t * 190)
        + 0.45 * np.sin(2 * math.pi * 520 * t) * np.exp(-t * 120)
        + 0.30 * rng.standard_normal(n) * np.exp(-t * 260)
    )
    save_wav("public/audio/typecraft_sfx/font_click.wav", click)

    # 7) glass_shatter.wav — sparkling crystalline particle shatter burst
    n = int(0.48 * SR)
    t = np.arange(n) / SR
    sh_l = np.zeros(n)
    sh_r = np.zeros(n)
    # 12 staggered bright glass-shard pings + crisp burst
    for k in range(12):
        delay = int(rng.uniform(0.0, 0.14) * SR)
        plen = min(int(0.22 * SR), n - delay)
        if plen <= 0:
            continue
        pt = np.arange(plen) / SR
        pf = rng.uniform(1600.0, 5200.0)
        shard = np.sin(2 * math.pi * pf * pt) * np.exp(-pt * rng.uniform(16.0, 32.0)) * 0.22
        pan = rng.uniform(-0.7, 0.7)
        sh_l[delay:delay + plen] += shard * (1.0 - pan)
        sh_r[delay:delay + plen] += shard * (1.0 + pan)
    burst = rng.standard_normal(n) * np.exp(-t * 42.0) * 0.42
    save_wav("public/audio/typecraft_sfx/glass_shatter.wav", np.stack([sh_l + burst, sh_r + burst], axis=1))

    # 8) reverse_scrub.wav — sleek reverse timeline scrub zip
    n = int(0.46 * SR)
    t = np.arange(n) / SR
    freq = 1400.0 * np.exp(-t * 4.5) + 180.0
    ph = np.cumsum(2 * math.pi * freq / SR)
    env = (t / 0.46) ** 1.35 * np.clip((0.46 - t) / 0.04, 0, 1)
    save_wav("public/audio/typecraft_sfx/reverse_scrub.wav", (0.62 * np.sin(ph) + 0.25 * np.sin(ph * 1.5)) * env * 0.8)

    # 9) chrome_impact.wav — monumental studio sub-drop + bright metallic harmonic ring
    n = int(0.95 * SR)
    t = np.arange(n) / SR
    fsub = 42.0 + 120.0 * np.exp(-t * 26.0)
    ph = np.cumsum(2 * math.pi * fsub / SR)
    sub = np.tanh(np.sin(ph) * 2.0) * np.exp(-t * 3.8) * 0.78
    shimmer = (
        0.18 * np.sin(2 * math.pi * 440.0 * t)
        + 0.14 * np.sin(2 * math.pi * 659.25 * t)
        + 0.10 * np.sin(2 * math.pi * 880.0 * t)
    ) * np.exp(-t * 3.2)
    save_wav("public/audio/typecraft_sfx/chrome_impact.wav", sub + shimmer)


# ─────────────────────────────────────────────────────────────
#  3. 60 FPS PULSE TELEMETRY (FOR BEAT-SYNCED PHYSICS — NO EQ BARS!)
# ─────────────────────────────────────────────────────────────
def export_telemetry(stereo: np.ndarray):
    mono = 0.5 * (stereo[:, 0] + stereo[:, 1])
    spf = SR // FPS  # 800 samples per frame @ 60 FPS
    beats = []
    energies = []
    prev_e = 0.0
    for f in range(TOTAL_FRAMES):
        i0 = f * spf
        chunk = mono[i0:i0 + spf]
        if len(chunk) < spf:
            chunk = np.pad(chunk, (0, spf - len(chunk)))
        rms = float(np.sqrt(np.mean(chunk * chunk)))
        e = min(1.0, rms * 3.2)
        b = max(0.0, min(1.0, (e - prev_e) * 4.5))
        prev_e = prev_e * 0.76 + e * 0.24
        beats.append(round(b, 3))
        energies.append(round(e, 3))

    ts = f"""// Auto-generated by scripts/make_audio_typecraft.py (60 FPS physics beat pulse)
export const TYPECRAFT_TOTAL_FRAMES = {TOTAL_FRAMES};
export const TYPECRAFT_FPS = {FPS};

const BEATS = {beats};
const ENERGIES = {energies};

export function getTypecraftPulse(frame: number): {{ beat: number; energy: number }} {{
  const idx = Math.max(0, Math.min(TYPECRAFT_TOTAL_FRAMES - 1, Math.floor(frame)));
  return {{ beat: BEATS[idx] ?? 0, energy: ENERGIES[idx] ?? 0 }};
}}
"""
    with open("src/typecraft/audioData.ts", "w", encoding="utf-8") as fh:
        fh.write(ts)


if __name__ == "__main__":
    print("Synthesizing TYPECRAFT 60 FPS studio score & tactile physics SFX...")
    st = build_music()
    build_sfx()
    export_telemetry(st)
    print(f"Done: typecraft_music.wav, 9 SFX WAVs, and audioData.ts ({TOTAL_FRAMES} frames @ {FPS} FPS)")
