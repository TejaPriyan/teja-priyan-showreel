"""
GLITCHROOM 60 FPS Audio Engine
Generates:
  1. public/audio/glitchroom_music.wav   (49.5s dark Swiss-minimal high-energy 132 BPM pulse score)
  2. public/audio/glitchroom_sfx/*.wav   (8 procedural Web-Audio-inspired SFX)
  3. src/glitchroom/audioData.ts         (2940-frame 60 FPS transient/beat telemetry for camera punch)
"""
import math
import os
import wave
import numpy as np

SR = 48000
FPS = 60
TOTAL_FRAMES = 2940  # 49.00s @ 60 FPS
DUR = 49.5
N = int(SR * DUR)

os.makedirs("public/audio/glitchroom_sfx", exist_ok=True)
os.makedirs("src/glitchroom", exist_ok=True)


def save_wav(path: str, audio: np.ndarray):
    arr = np.asarray(audio, dtype=np.float32)
    if arr.ndim == 1:
        arr = np.stack([arr, arr], axis=1)
    peak = float(np.max(np.abs(arr)))
    if peak > 0.96:
        arr = arr * (0.96 / peak)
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
#  1. MAIN HIGH-ENERGY MINIMAL THRILLER SCORE (132 BPM)
# ─────────────────────────────────────────────────────────────
def build_music():
    rng = np.random.default_rng(404)
    t = np.arange(N, dtype=np.float64) / SR
    bpm = 132.0
    beat_dur = 60.0 / bpm  # ~0.4545s
    sixteenth = beat_dur / 4.0

    L = np.zeros(N, dtype=np.float64)
    R = np.zeros(N, dtype=np.float64)

    # Phase 0 (0.00 - 3.85s): Calm, eerie minimalist room tone + soft glass-sine chord (F# minor)
    calm_env = np.clip(t / 0.5, 0, 1) * np.clip((4.0 - t) / 0.25, 0, 1)
    calm_tone = (
        0.16 * np.sin(2 * math.pi * 185.0 * t)
        + 0.11 * np.sin(2 * math.pi * 277.18 * t)
        + 0.07 * np.sin(2 * math.pi * 369.99 * t + 0.4 * np.sin(2 * math.pi * 0.5 * t))
    ) * calm_env
    L += calm_tone * 0.65
    R += calm_tone * 0.62

    # Dark tense sub drone (enters hard after 3.85s, drops during "Think you can escape?" 42.85-44.30s)
    active = np.where((t >= 3.85) & ~((t >= 42.85) & (t < 44.32)), 1.0, 0.0)
    # Smooth envelope around active gates
    gate = one_pole_lp(active.astype(np.float32), 18.0).astype(np.float64)
    # Fade out cleanly after 48.2s
    tail_fade = np.clip((49.15 - t) / 0.95, 0.0, 1.0)
    gate *= tail_fade

    # Driving 132 BPM sub-bass & industrial clockwork hats/clicks from 3.90s onward
    # Root note progression (D1 -> C1 -> Bb0 -> A0, tight tension)
    roots = [36.71, 36.71, 32.70, 29.14, 36.71, 36.71, 41.20, 32.70]
    kick_step = int(beat_dur * SR)
    six_step = int(sixteenth * SR)

    start_idx = int(3.90 * SR)
    step_num = 0
    pos = start_idx
    while pos < N - kick_step:
        sec = pos / SR
        in_silence_drop = 42.80 <= sec < 44.32
        if not in_silence_drop and sec < 48.20:
            # Tight punchy dry kick on beats
            klen = min(int(0.18 * SR), N - pos)
            kt = np.arange(klen, dtype=np.float64) / SR
            kfreq = 44.0 + 135.0 * np.exp(-kt * 42.0)
            kphase = np.cumsum(2 * math.pi * kfreq / SR)
            kenv = np.exp(-kt * 16.5)
            # Energy scales up after collapse (14.1s) and climax (44.3s)
            k_gain = 0.54 if sec >= 14.1 else 0.42
            if sec >= 44.3:
                k_gain = 0.62
            k_sig = np.tanh(np.sin(kphase) * 1.8) * kenv * k_gain
            L[pos:pos + klen] += k_sig
            R[pos:pos + klen] += k_sig

            # Crisp mechanical snare/rim hit on beats 2 & 4 (step_num % 2 == 1)
            if step_num % 2 == 1 and sec >= 6.8:
                slen = min(int(0.11 * SR), N - pos)
                st = np.arange(slen, dtype=np.float64) / SR
                snoise = rng.standard_normal(slen)
                sbody = np.sin(2 * math.pi * (210.0 * np.exp(-st * 25.0)) * st)
                senv = np.exp(-st * 34.0)
                s_sig = (0.28 * snoise + 0.18 * sbody) * senv
                L[pos:pos + slen] += s_sig * 0.9
                R[pos:pos + slen] += s_sig * 1.05

        pos += kick_step
        step_num += 1

    # 16th-note dark analog arpeggiated bass & clockwork glitch ticks
    pos = start_idx
    s16 = 0
    while pos < N - six_step:
        sec = pos / SR
        in_silence_drop = 42.80 <= sec < 44.32
        if not in_silence_drop and sec < 48.10:
            bar = (s16 // 16) % len(roots)
            root = roots[bar]
            # Accent pattern for high-energy syncopation
            pat = [1.0, 0.4, 0.75, 0.55, 0.9, 0.35, 0.85, 0.6,
                   1.0, 0.45, 0.8, 0.5, 0.95, 0.4, 0.9, 0.7]
            accent = pat[s16 % 16]
            # Octave jumps in higher energy rooms
            mult = 2.0 if (s16 % 4 == 2 and sec >= 14.1) else 1.0
            if s16 % 8 == 7 and sec >= 24.7:
                mult = 3.0  # fifth tension

            blen = min(int(sixteenth * 0.92 * SR), N - pos)
            bt = np.arange(blen, dtype=np.float64) / SR
            bf = root * mult
            # Analog dark pulse wave (sum of 3 harmonics, muted top so voice cuts cleanly)
            bwave = (
                0.70 * np.sin(2 * math.pi * bf * bt)
                + 0.32 * np.sin(2 * math.pi * (bf * 2.0) * bt)
                + 0.16 * np.sin(2 * math.pi * (bf * 3.0) * bt)
            )
            benv = np.minimum(bt / 0.005, 1.0) * np.exp(-bt * 11.5)
            # Sidechain duck on beat 1 of every quarter note
            sc = 0.45 if (s16 % 4 == 0) else 1.0
            bgain = 0.24 * accent * sc * (1.15 if sec >= 18.2 else 0.9)
            pan = -0.18 if (s16 % 2 == 0) else 0.18
            L[pos:pos + blen] += bwave * benv * bgain * (1.0 - pan)
            R[pos:pos + blen] += bwave * benv * bgain * (1.0 + pan)

            # Dry ticking mechanical hi-hat / clock click on off-16ths
            if s16 % 2 == 1 and sec >= 6.9:
                hlen = min(int(0.028 * SR), N - pos)
                ht = np.arange(hlen, dtype=np.float64) / SR
                hnoise = rng.standard_normal(hlen) * np.exp(-ht * 130.0) * (0.09 if s16 % 4 == 3 else 0.05)
                L[pos:pos + hlen] += hnoise * (1.0 + pan)
                R[pos:pos + hlen] += hnoise * (1.0 - pan)

            # Sparse pure-code crystalline synth ping during pure code section (34.0-40.2s)
            if 34.0 <= sec <= 40.2 and s16 % 4 == 2:
                plen = min(int(0.09 * SR), N - pos)
                pt = np.arange(plen, dtype=np.float64) / SR
                pf = [587.33, 659.25, 880.0, 523.25][(s16 // 4) % 4]
                ping = np.sin(2 * math.pi * pf * pt) * np.exp(-pt * 30.0) * 0.11
                L[pos:pos + plen] += ping * (1.0 - pan * 1.4)
                R[pos:pos + plen] += ping * (1.0 + pan * 1.4)

        pos += six_step
        s16 += 1

    # Low ominous floor drone underneath (subtle tension)
    drone = (
        0.09 * np.sin(2 * math.pi * 55.0 * t)
        + 0.04 * np.sin(2 * math.pi * 110.5 * t)
    ) * gate
    L += drone
    R += drone * 0.96

    # Gentle stereo warm saturation & clean headroom
    stereo = np.stack([L, R], axis=1)
    stereo = np.tanh(stereo * 1.05) * 0.86
    save_wav("public/audio/glitchroom_music.wav", stereo)
    return stereo


# ─────────────────────────────────────────────────────────────
#  2. 8 BESPOKE PROCEDURAL SFX (Web Audio API Aesthetic)
# ─────────────────────────────────────────────────────────────
def build_sfx():
    rng = np.random.default_rng(1337)

    # 1) click.wav — crisp mechanical mouse click
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    click = (
        0.85 * np.sin(2 * math.pi * 1900 * t) * np.exp(-t * 280)
        + 0.45 * rng.standard_normal(n) * np.exp(-t * 340)
    )
    save_wav("public/audio/glitchroom_sfx/click.wav", click)

    # 2) shutter.wav — razor-sharp mechanical glitch-shutter slice
    n = int(0.18 * SR)
    t = np.arange(n) / SR
    burst1 = rng.standard_normal(n) * np.exp(-t * 48)
    # Quantized bit-glitch stutter envelope
    chop = ((np.sin(2 * math.pi * 52 * t) > 0).astype(np.float64) * 0.65 + 0.35)
    shutter_l = (0.65 * burst1 * chop + 0.40 * np.sin(2 * math.pi * 115 * t) * np.exp(-t * 32))
    shutter_r = (0.65 * np.roll(burst1, 90) * chop + 0.40 * np.sin(2 * math.pi * 118 * t) * np.exp(-t * 32))
    save_wav("public/audio/glitchroom_sfx/shutter.wav", np.stack([shutter_l, shutter_r], axis=1))

    # 3) zdive.wav — high-speed exponential Z-axis zoom whoosh
    n = int(0.36 * SR)
    t = np.arange(n) / SR
    env = np.sin(math.pi * (t / 0.36)) ** 1.4
    noise = rng.standard_normal(n)
    # Dynamic sweeping resonant tone + filtered air rush
    freq = 90.0 * np.exp(t * 7.2)  # exponential zoom rush upward
    phase = np.cumsum(2 * math.pi * freq / SR)
    rush = one_pole_lp(noise.astype(np.float32), 1400.0).astype(np.float64)
    z_l = (0.48 * rush + 0.35 * np.sin(phase) + 0.35 * np.sin(2 * math.pi * (62 + 120 * t) * t)) * env
    z_r = (0.48 * np.roll(rush, 64) + 0.35 * np.sin(phase + 0.3) + 0.35 * np.sin(2 * math.pi * (64 + 120 * t) * t)) * env
    save_wav("public/audio/glitchroom_sfx/zdive.wav", np.stack([z_l, z_r], axis=1))

    # 4) corrupt.wav — sawtooth bitcrushed glitch buzz (true to js/main.js sawtooth sfx!)
    n = int(0.28 * SR)
    t = np.arange(n) / SR
    f_arr = np.where((t * 28).astype(int) % 2 == 0, 140.0, 295.0)
    ph = np.cumsum(2 * math.pi * f_arr / SR)
    saw = 2.0 * ((ph / (2 * math.pi)) % 1.0) - 1.0
    # Sample-and-hold bitcrush feel
    crushed = np.round(saw * 5.0) / 5.0
    cenv = np.exp(-t * 9.0) * (1.0 - np.exp(-t * 180.0))
    save_wav("public/audio/glitchroom_sfx/corrupt.wav", crushed * cenv * 0.65)

    # 5) eye_sting.wav — unsettling low metallic drone sting for The Observer
    n = int(0.65 * SR)
    t = np.arange(n) / SR
    env = np.minimum(t / 0.08, 1.0) * np.exp(-t * 3.8)
    sting = (
        0.50 * np.sin(2 * math.pi * 116.54 * t)
        + 0.45 * np.sin(2 * math.pi * 123.47 * t)  # semitone dissonance!
        + 0.22 * np.sin(2 * math.pi * 466.16 * t)
    ) * env
    save_wav("public/audio/glitchroom_sfx/eye_sting.wav", sting * 0.72)

    # 6) pad_tone.wav — stark pure-sine memory choir chime (Room 05 / Room 07)
    n = int(0.26 * SR)
    t = np.arange(n) / SR
    env = np.minimum(t / 0.004, 1.0) * np.exp(-t * 14.0)
    pad = (0.72 * np.sin(2 * math.pi * 587.33 * t) + 0.25 * np.sin(2 * math.pi * 1174.66 * t)) * env
    save_wav("public/audio/glitchroom_sfx/pad_tone.wav", pad * 0.75)

    # 7) rewind.wav — reverse tape-scrub zip for Room 08 Rewind
    n = int(0.42 * SR)
    t = np.arange(n) / SR
    freq = 1200.0 * np.exp(-t * 5.2) + 140.0
    ph = np.cumsum(2 * math.pi * freq / SR)
    rev_env = (t / 0.42) ** 1.3 * np.clip((0.42 - t) / 0.04, 0, 1)
    rev = (0.55 * np.sin(ph) + 0.30 * rng.standard_normal(n) * 0.5) * rev_env
    save_wav("public/audio/glitchroom_sfx/rewind.wav", rev * 0.8)

    # 8) slam.wav — deep monochrome sub slam for final GLITCHROOM monolith
    n = int(0.85 * SR)
    t = np.arange(n) / SR
    f_sub = 38.0 + 110.0 * np.exp(-t * 28.0)
    ph = np.cumsum(2 * math.pi * f_sub / SR)
    impact = np.tanh(np.sin(ph) * 2.1) * np.exp(-t * 4.5)
    transient = rng.standard_normal(n) * np.exp(-t * 95.0) * 0.55
    save_wav("public/audio/glitchroom_sfx/slam.wav", (impact * 0.82 + transient))


# ─────────────────────────────────────────────────────────────
#  3. 60 FPS MOTION TELEMETRY (NO AUDIO BARS — PURE CAMERA PULSE)
# ─────────────────────────────────────────────────────────────
def export_telemetry(stereo: np.ndarray):
    mono = 0.5 * (stereo[:, 0] + stereo[:, 1])
    spf = SR // FPS  # 800 samples per frame at 60 FPS
    beats = []
    energies = []
    prev_e = 0.0
    for f in range(TOTAL_FRAMES):
        i0 = f * spf
        chunk = mono[i0:i0 + spf]
        if len(chunk) < spf:
            chunk = np.pad(chunk, (0, spf - len(chunk)))
        rms = float(np.sqrt(np.mean(chunk * chunk)))
        # Low-end punch proxy via short window energy jump
        e = min(1.0, rms * 3.1)
        b = max(0.0, min(1.0, (e - prev_e) * 4.2))
        prev_e = prev_e * 0.78 + e * 0.22
        beats.append(round(b, 3))
        energies.append(round(e, 3))

    ts = f"""// Auto-generated by scripts/make_audio_glitchroom.py (60 FPS camera pulse telemetry)
export const GLITCH_TOTAL_FRAMES = {TOTAL_FRAMES};
export const GLITCH_FPS = {FPS};

const BEATS = {beats};
const ENERGIES = {energies};

export function getGlitchPulse(frame: number): {{ beat: number; energy: number }} {{
  const idx = Math.max(0, Math.min(GLITCH_TOTAL_FRAMES - 1, Math.floor(frame)));
  return {{ beat: BEATS[idx] ?? 0, energy: ENERGIES[idx] ?? 0 }};
}}
"""
    with open("src/glitchroom/audioData.ts", "w", encoding="utf-8") as fh:
        fh.write(ts)


if __name__ == "__main__":
    print("Synthesizing GLITCHROOM 60 FPS score & SFX...")
    st = build_music()
    build_sfx()
    export_telemetry(st)
    print(f"Done: glitchroom_music.wav, 8 SFX WAVs, and audioData.ts ({TOTAL_FRAMES} frames @ {FPS} FPS)")
