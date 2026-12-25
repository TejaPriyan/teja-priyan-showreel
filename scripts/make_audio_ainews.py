"""Synthesize editorial breaking-AI-news music bed, tactile HUD SFX, and per-frame FFT telemetry."""

import json
import math
import os
import subprocess
import wave
import numpy as np

SR = 48000
FPS = 30
VO_OFFSET_SEC = 6 / FPS  # 0.20s lead-in

VO_PATH = "public/audio/ainews_vo.mp3"
OUT_MUSIC = "public/audio/ainews_music.wav"
SFX_DIR = "public/audio/ainews_sfx"
TS_OUT = "src/ainews/audioData.ts"


def get_vo_duration() -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            VO_PATH,
        ],
        text=True,
    ).strip()
    return float(out)


def save_wav_stereo(path: str, left: np.ndarray, right: np.ndarray):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    if peak > 0.94:
        scale = 0.94 / peak
        left = left * scale
        right = right * scale
    interleaved = np.empty(left.size * 2, dtype=np.int16)
    interleaved[0::2] = np.clip(left * 32767.0, -32768, 32767).astype(np.int16)
    interleaved[1::2] = np.clip(right * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())


def make_music(music_dur: float):
    rng = np.random.default_rng(202612)
    n = int(music_dur * SR)
    l = np.zeros(n, dtype=np.float64)
    r = np.zeros(n, dtype=np.float64)

    bpm = 124.0
    beat_sec = 60.0 / bpm
    bar_sec = beat_sec * 4.0
    total_beats = int(music_dur / beat_sec)

    # Editorial Intelligence Progression (Am9 -> Fmaj7 -> Cmaj9 -> G6)
    prog = [
        [110.00, 164.81, 220.00, 261.63, 329.63],  # Am9
        [87.31,  174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [65.41,  130.81, 196.00, 246.94, 329.63],  # Cmaj7
        [98.00,  146.83, 196.00, 246.94, 329.63],  # G6
    ]

    num_bars = int(math.ceil(music_dur / bar_sec))
    for b in range(num_bars):
        t0 = b * bar_sec
        i0 = int(t0 * SR)
        i1 = min(n, int((t0 + bar_sec + 0.30) * SR))
        if i0 >= n:
            break
        lt = np.arange(i1 - i0) / SR
        chord = prog[b % len(prog)]

        env = np.minimum(1.0, lt / 0.14) * np.exp(-lt * 0.42)
        tail = max(0, lt.size - int(0.30 * SR))
        if tail < lt.size:
            env[tail:] *= np.linspace(1.0, 0.0, lt.size - tail)

        sig_l = np.zeros_like(lt)
        sig_r = np.zeros_like(lt)
        for idx_f, freq in enumerate(chord):
            tone = (
                0.72 * np.sin(2.0 * np.pi * freq * lt)
                + 0.20 * np.sin(2.0 * np.pi * freq * (1.0 + (idx_f - 2) * 0.0014) * lt + 0.5)
                + 0.08 * np.sin(2.0 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 1.9)
            )
            pan = 0.5 + ((idx_f % 3) - 1) * 0.15
            sig_l += tone * math.sqrt(1.0 - pan) * 0.072
            sig_r += tone * math.sqrt(pan) * 0.072

        l[i0:i1] += sig_l * env
        r[i0:i1] += sig_r * env

        # Urgent driving 16th/8th broadcast bassline
        root = chord[0]
        if root < 65:
            root *= 2.0
        for step in range(8):
            if step in (0, 2, 3, 4, 6, 7):
                ts = t0 + step * (beat_sec * 0.5)
                si0 = int(ts * SR)
                si1 = min(n, si0 + int(0.20 * SR))
                if si0 >= n:
                    continue
                slt = np.arange(si1 - si0) / SR
                senv = np.minimum(1.0, slt / 0.006) * np.exp(-slt * 10.5)
                bass = np.sin(2.0 * np.pi * root * slt) * senv * 0.25
                l[si0:si1] += bass
                r[si0:si1] += bass

    # Tight punchy kick + crisp studio rim + ticking clock hi-hat
    outro_fade_start = max(4.0, music_dur - 1.6)
    for beat in range(total_beats):
        tb = beat * beat_sec
        if tb < 2.2:
            drum_gain = 0.55
        elif tb < outro_fade_start:
            drum_gain = 1.0
        else:
            drum_gain = max(0.0, 1.0 - (tb - outro_fade_start) / 1.4)

        # Kick every beat
        ki0 = int(tb * SR)
        ki1 = min(n, ki0 + int(0.24 * SR))
        if ki0 < n:
            klt = np.arange(ki1 - ki0) / SR
            f_inst = 48.0 + 98.0 * np.exp(-klt * 36.0)
            phase = 2.0 * np.pi * np.cumsum(f_inst) / SR
            kenv = np.minimum(1.0, klt / 0.003) * np.exp(-klt * 13.5)
            kclick = np.sin(2.0 * np.pi * 1550.0 * klt) * np.exp(-klt * 165.0) * 0.14
            kick = (np.sin(phase) * kenv * 0.58 + kclick) * drum_gain
            l[ki0:ki1] += kick
            r[ki0:ki1] += kick

        # Tight rim/clap on beats 2 & 4
        if beat % 2 == 1 and 2.2 <= tb <= outro_fade_start:
            si0 = int(tb * SR)
            si1 = min(n, si0 + int(0.15 * SR))
            if si0 < n:
                slt = np.arange(si1 - si0) / SR
                noise = rng.normal(0.0, 1.0, slt.size)
                body = np.sin(2.0 * np.pi * 225.0 * slt) * np.exp(-slt * 40.0) * 0.20
                snap = (noise - np.roll(noise, 1)) * 0.5 * np.exp(-slt * 30.0) * 0.22
                snare = (body + snap) * drum_gain
                l[si0:si1] += snare * 0.96
                r[si0:si1] += snare * 1.04

        # Subtle crisp news ticker hi-hat every 8th note
        if tb <= outro_fade_start:
            for sub in (0, 2):
                ht = tb + sub * (beat_sec * 0.25)
                hi0 = int(ht * SR)
                hi1 = min(n, hi0 + int(0.05 * SR))
                if hi0 < n:
                    hlt = np.arange(hi1 - hi0) / SR
                    n_hp = rng.normal(0.0, 1.0, hlt.size)
                    n_hp = n_hp - np.roll(n_hp, 1) - 0.3 * np.roll(n_hp, 2)
                    henv = np.exp(-hlt * (75.0 if sub == 0 else 105.0))
                    hat = n_hp * henv * (0.08 if sub == 2 else 0.05) * drum_gain
                    pan = 0.43 if sub == 0 else 0.57
                    l[hi0:hi1] += hat * math.sqrt(1.0 - pan)
                    r[hi0:hi1] += hat * math.sqrt(pan)

        # Clean editorial glass arp plucks on upbeat
        if 3.0 <= tb <= outro_fade_start and beat % 2 == 0:
            chord = prog[int(tb / bar_sec) % len(prog)]
            p_freq = chord[(beat // 2) % len(chord)] * 2.0
            pi0 = int((tb + beat_sec * 0.5) * SR)
            pi1 = min(n, pi0 + int(0.28 * SR))
            if pi0 < n:
                plt = np.arange(pi1 - pi0) / SR
                penv = np.minimum(1.0, plt / 0.004) * np.exp(-plt * 12.0)
                pluck = np.sin(2.0 * np.pi * p_freq * plt) * penv * 0.08
                l[pi0:pi1] += pluck * 1.08
                r[pi0:pi1] += pluck * 0.92

    fade_in = int(0.20 * SR)
    l[:fade_in] *= np.linspace(0.0, 1.0, fade_in)
    r[:fade_in] *= np.linspace(0.0, 1.0, fade_in)
    fade_out = int(1.5 * SR)
    l[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)
    r[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)

    save_wav_stereo(OUT_MUSIC, l * 0.72, r * 0.72)
    print(f"Saved {OUT_MUSIC} ({music_dur:.2f}s)")
    return l * 0.72, r * 0.72


def make_sfx():
    os.makedirs(SFX_DIR, exist_ok=True)
    rng = np.random.default_rng(77)

    def mk(dur: float):
        return np.arange(int(dur * SR), dtype=np.float64) / SR

    # 1. drop.wav — dramatic deep breaking-news impact
    t = mk(0.50)
    f = 74.0 * np.exp(-t * 8.0) + 32.0
    drop = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1.0, t / 0.004) * np.exp(-t * 6.0) * 0.85
    save_wav_stereo(f"{SFX_DIR}/drop.wav", drop, drop)

    # 2. whoosh.wav — crisp transition swoosh
    t = mk(0.28)
    n = rng.normal(0, 1, t.size)
    lp = np.convolve(n, np.ones(16) / 16.0, mode="same")
    env = np.sin(np.pi * np.clip(t / 0.28, 0, 1)) ** 1.4
    whoosh = lp * env * 0.42
    save_wav_stereo(f"{SFX_DIR}/whoosh.wav", whoosh * 1.05, whoosh * 0.95)

    # 3. pop.wav — crisp card badge land
    t = mk(0.09)
    f = 340.0 * np.exp(-t * 45.0) + 180.0
    pop = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 48.0) * 0.55
    save_wav_stereo(f"{SFX_DIR}/pop.wav", pop, pop)

    # 4. swarm.wav — 1,000+ subagent multi-node scatter chime
    t = mk(0.42)
    g = rng.normal(0, 1, t.size)
    hp = g - np.roll(g, 1)
    chord = (
        np.sin(2 * np.pi * 587.33 * t) * 0.16
        + np.sin(2 * np.pi * 880.00 * t) * 0.12
    ) * np.exp(-t * 7.5)
    swarm = hp * np.minimum(1.0, t / 0.02) * np.exp(-t * 6.5) * 0.30 + chord
    save_wav_stereo(f"{SFX_DIR}/swarm.wav", swarm * 1.04, swarm * 0.96)

    # 5. slash.wav — 4X price slash snap
    t = mk(0.24)
    sw = np.sin(2 * np.pi * (1400 * np.exp(-t * 14.0)) * t) * np.exp(-t * 22.0) * 0.38
    clk = np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 130.0) * 0.35
    save_wav_stereo(f"{SFX_DIR}/slash.wav", sw + clk, sw + clk)

    # 6. alert.wav — clean editorial broadcast chord
    t = mk(0.65)
    env = np.minimum(1.0, t / 0.008) * np.exp(-t * 4.5)
    alert = (
        np.sin(2 * np.pi * 523.25 * t) * 0.25
        + np.sin(2 * np.pi * 659.25 * t) * 0.22
        + np.sin(2 * np.pi * 783.99 * t) * 0.18
    ) * env
    save_wav_stereo(f"{SFX_DIR}/alert.wav", alert * 1.03, alert * 0.97)
    print(f"Saved 6 SFX wavs in {SFX_DIR}")


def export_fft(music_l: np.ndarray, music_r: np.ndarray, total_frames: int):
    raw = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", VO_PATH, "-f", "f32le", "-ac", "1", "-ar", str(SR), "pipe:1"]
    )
    vo = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    music_mono = 0.5 * (music_l + music_r)

    total_samples = int((total_frames / FPS) * SR) + 4096
    mix = np.zeros(total_samples, dtype=np.float64)
    m_len = min(total_samples, music_mono.size)
    mix[:m_len] += music_mono[:m_len] * 0.35

    vo_start = int(VO_OFFSET_SEC * SR)
    v_len = min(total_samples - vo_start, vo.size)
    if v_len > 0:
        mix[vo_start:vo_start + v_len] += vo[:v_len] * 0.92

    win = 2048
    hann = np.hanning(win)
    freqs = np.fft.rfftfreq(win, 1.0 / SR)
    edges = np.geomspace(45.0, 13500.0, 21)  # 20 logarithmic bands
    masks = []
    for k in range(20):
        m = (freqs >= edges[k]) & (freqs < edges[k + 1])
        if not np.any(m):
            m[int(np.argmin(np.abs(freqs - edges[k])))] = True
        masks.append(m)

    rows = []
    prev_b = np.zeros(20, dtype=np.float64)
    prev_bass = 0.0
    for fr in range(total_frames):
        c = int((fr / FPS) * SR)
        seg = mix[max(0, c - win // 2):max(0, c - win // 2) + win]
        if seg.size < win:
            seg = np.pad(seg, (0, win - seg.size))
        spec = np.abs(np.fft.rfft(seg * hann)) / (win * 0.25)
        raw_b = np.array([np.sqrt(np.mean(spec[m] ** 2)) * (1.0 + 0.16 * (i / 19.0)) for i, m in enumerate(masks)])
        comp = np.clip(np.log1p(raw_b * 18.0) / math.log1p(9.0), 0.0, 1.0)
        sm = np.where(comp > prev_b, comp * 0.85 + prev_b * 0.15, prev_b * 0.72 + comp * 0.28)
        prev_b = sm

        bass = float(np.mean(sm[0:5]))
        mid = float(np.mean(sm[5:13]))
        high = float(np.mean(sm[13:20]))
        energy = float(np.clip(bass * 0.42 + mid * 0.38 + high * 0.20, 0.0, 1.0))
        beat = float(np.clip(max(0.0, (bass - prev_bass) * 3.5 + (bass ** 1.6) * 0.55), 0.0, 1.0))
        prev_bass = bass * 0.65 + prev_bass * 0.35

        rows.append([
            [int(round(bass * 100)), int(round(mid * 100)), int(round(high * 100)), int(round(energy * 100)), int(round(beat * 100))],
            [int(round(float(x) * 100)) for x in sm],
        ])

    os.makedirs(os.path.dirname(TS_OUT), exist_ok=True)
    with open(TS_OUT, "w", encoding="utf-8") as f:
        f.write("// Auto-generated real FFT telemetry for AI News Nov 2026 Reel\n")
        f.write("export type AiAudioRow = [number[], number[]];\n\n")
        f.write(f"export const AINEWS_TOTAL_FRAMES = {total_frames};\n")
        f.write("export const AINEWS_AUDIO_FRAMES: AiAudioRow[] = ")
        json.dump(rows, f, separators=(",", ":"))
        f.write(";\n\n")
        f.write(
            "export const getAiAudio = (frame: number) => {\n"
            "  const i = Math.max(0, Math.min(AINEWS_AUDIO_FRAMES.length - 1, Math.round(frame)));\n"
            "  const [m, bands] = AINEWS_AUDIO_FRAMES[i];\n"
            "  return {\n"
            "    bass: m[0] / 100,\n"
            "    mid: m[1] / 100,\n"
            "    high: m[2] / 100,\n"
            "    energy: m[3] / 100,\n"
            "    beat: m[4] / 100,\n"
            "    bands: bands.map((v) => v / 100),\n"
            "  };\n"
            "};\n"
        )
    print(f"Saved {TS_OUT} ({len(rows)} frames)")


if __name__ == "__main__":
    vo_dur = get_vo_duration()
    total_frames = int(round((vo_dur + 0.20 + 1.55) * FPS))
    music_dur = total_frames / FPS + 0.4
    ml, mr = make_music(music_dur)
    make_sfx()
    export_fft(ml, mr, total_frames)
