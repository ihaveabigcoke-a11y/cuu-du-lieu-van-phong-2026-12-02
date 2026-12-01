import math
import os
import random
import struct
import subprocess
import wave

SAMPLE_RATE = 48000
DURATION_SECONDS = 20.0
TOTAL_FRAMES = int(SAMPLE_RATE * DURATION_SECONDS)
NUM_CHANNELS = 2
SAMPLE_WIDTH = 2  # 16-bit PCM

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
OUTPUT_DIR = os.path.join(PROJECT_ROOT, "public", "audio")
TEMP_WAV_PATH = os.path.join(OUTPUT_DIR, "_temp_night_jellyfish_lofi.wav")
OUTPUT_MP3_PATH = os.path.join(OUTPUT_DIR, "night-jellyfish-lofi.mp3")
FFMPEG_PATH = (
    "C:/Users/ADMIN/Downloads/Product-Lab-Local/Product-Lab-Local/"
    "desktop/tools/ffmpeg/bin/ffmpeg.exe"
)

# Fmaj7 -> Cmaj7 -> Dm7 -> Am7 (each centered in a 5-second slot)
CHORDS = [
    # Fmaj7: F2 (soft), F3, A3, C4, E4
    [(87.307, 0.35), (174.614, 0.85), (220.000, 0.80), (261.626, 0.75), (329.628, 0.70)],
    # Cmaj7: C3, G3, B3, E4, G4
    [(130.813, 0.70), (195.998, 0.85), (246.942, 0.75), (329.628, 0.75), (391.995, 0.55)],
    # Dm7: D3, A3, C4, F4
    [(146.832, 0.75), (220.000, 0.85), (261.626, 0.80), (349.228, 0.70)],
    # Am7: A2, E3, G3, C4, E4
    [(110.000, 0.55), (164.814, 0.80), (195.998, 0.80), (261.626, 0.75), (329.628, 0.65)],
]

CHORD_DURATION = 5.0
CROSSFADE_SECONDS = 0.85


def smooth_step(x: float) -> float:
    if x <= 0.0:
        return 0.0
    if x >= 1.0:
        return 1.0
    return 0.5 - 0.5 * math.cos(math.pi * x)


def chord_envelope(t: float, index: int, total_chords: int) -> float:
    slot_start = index * CHORD_DURATION
    slot_end = slot_start + CHORD_DURATION
    half_cf = CROSSFADE_SECONDS * 0.5

    start = 0.0 if index == 0 else slot_start - half_cf
    end = DURATION_SECONDS if index == total_chords - 1 else slot_end + half_cf

    if t < start or t > end:
        return 0.0

    fade_in_dur = 0.6 if index == 0 else CROSSFADE_SECONDS
    fade_out_dur = 1.0 if index == total_chords - 1 else CROSSFADE_SECONDS

    env = 1.0
    if t - start < fade_in_dur:
        env *= smooth_step((t - start) / fade_in_dur)
    if end - t < fade_out_dur:
        env *= smooth_step((end - t) / fade_out_dur)
    return env


def synthesize_wav(wav_path: str) -> None:
    os.makedirs(os.path.dirname(wav_path), exist_ok=True)
    rng = random.Random(42)

    two_pi = 2.0 * math.pi
    dt = 1.0 / SAMPLE_RATE

    # Precompute per-chord oscillator configurations for fast rendering
    chord_configs = []
    for idx, notes in enumerate(CHORDS):
        voices = []
        for note_idx, (freq, weight) in enumerate(notes):
            # Subtle stereo detune (~ +/- 3.5 cents) and slight pan spread
            detune_l = freq * (2.0 ** (-0.0032))
            detune_r = freq * (2.0 ** (0.0032))
            pan_l = 0.85 if note_idx % 2 == 0 else 1.0
            pan_r = 1.0 if note_idx % 2 == 0 else 0.85
            voices.append(
                (
                    two_pi * detune_l,
                    two_pi * detune_r,
                    weight * pan_l,
                    weight * pan_r,
                    rng.uniform(0.0, two_pi),
                    rng.uniform(0.0, two_pi),
                )
            )
        chord_configs.append((idx, voices))

    # -42 dB linear RMS target for lo-fi vinyl / night room texture
    noise_amp = 10.0 ** (-42.0 / 20.0)  # ~0.00794
    lp_l = 0.0
    lp_r = 0.0
    lp_alpha = 0.18

    chunk_frames = 4096
    pcm_buffer = bytearray()

    lfo_w_l = two_pi * 0.16
    lfo_w_r = two_pi * 0.13
    pad_gain = 0.11

    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(NUM_CHANNELS)
        wf.setsampwidth(SAMPLE_WIDTH)
        wf.setframerate(SAMPLE_RATE)

        for frame_idx in range(TOTAL_FRAMES):
            t = frame_idx * dt
            sample_l = 0.0
            sample_r = 0.0

            for idx, voices in chord_configs:
                env = chord_envelope(t, idx, len(CHORDS))
                if env <= 0.0:
                    continue
                c_l = 0.0
                c_r = 0.0
                for w_l, w_r, amp_l, amp_r, ph0_l, ph0_r in voices:
                    ph_l = w_l * t + ph0_l
                    ph_r = w_r * t + ph0_r
                    # Fundamental sine + very gentle 2nd harmonic
                    osc_l = math.sin(ph_l) + 0.08 * math.sin(2.0 * ph_l)
                    osc_r = math.sin(ph_r) + 0.08 * math.sin(2.0 * ph_r)
                    c_l += osc_l * amp_l
                    c_r += osc_r * amp_r
                sample_l += c_l * env
                sample_r += c_r * env

            # Slow breathing LFO
            lfo_l = 0.84 + 0.16 * math.sin(lfo_w_l * t)
            lfo_r = 0.84 + 0.16 * math.sin(lfo_w_r * t + 0.7)

            sample_l = sample_l * pad_gain * lfo_l
            sample_r = sample_r * pad_gain * lfo_r

            # Gentle night-room / vinyl floor noise (-42 dB)
            white_l = rng.uniform(-1.0, 1.0)
            white_r = rng.uniform(-1.0, 1.0)
            lp_l = lp_l + lp_alpha * (white_l - lp_l)
            lp_r = lp_r + lp_alpha * (white_r - lp_r)
            # Subtle occasional warm vinyl micro-crackle
            crackle_l = rng.uniform(-0.35, 0.35) if rng.random() < 0.0008 else 0.0
            crackle_r = rng.uniform(-0.35, 0.35) if rng.random() < 0.0008 else 0.0

            sample_l += (lp_l * 1.8 + crackle_l) * noise_amp
            sample_r += (lp_r * 1.8 + crackle_r) * noise_amp

            # Soft clip safety & 16-bit conversion
            int_l = max(-32767, min(32767, int(math.tanh(sample_l) * 32767.0)))
            int_r = max(-32767, min(32767, int(math.tanh(sample_r) * 32767.0)))
            pcm_buffer.extend(struct.pack("<hh", int_l, int_r))

            if len(pcm_buffer) >= chunk_frames * 4:
                wf.writeframes(pcm_buffer)
                pcm_buffer.clear()

        if pcm_buffer:
            wf.writeframes(pcm_buffer)


def encode_mp3(wav_path: str, mp3_path: str) -> None:
    audio_filter = (
        "lowpass=f=1800,"
        "highpass=f=70,"
        "afade=t=in:st=0:d=0.6,"
        "afade=t=out:st=18.8:d=1.2,"
        "loudnorm=I=-16:TP=-1.5:LRA=9"
    )
    cmd = [
        FFMPEG_PATH,
        "-y",
        "-i",
        wav_path,
        "-af",
        audio_filter,
        "-ar",
        "48000",
        "-ac",
        "2",
        "-b:a",
        "128k",
        "-codec:a",
        "libmp3lame",
        mp3_path,
    ]
    subprocess.run(cmd, check=True)


def main() -> None:
    try:
        synthesize_wav(TEMP_WAV_PATH)
        encode_mp3(TEMP_WAV_PATH, OUTPUT_MP3_PATH)
    finally:
        if os.path.exists(TEMP_WAV_PATH):
            os.remove(TEMP_WAV_PATH)
    print(f"Generated: {OUTPUT_MP3_PATH}")


if __name__ == "__main__":
    main()
