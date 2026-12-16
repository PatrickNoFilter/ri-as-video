import json, wave, subprocess, numpy as np, os

TL = json.load(open("work/timeline.json"))
TOTAL = TL[-1]["end"]
SR = 48000
N = int(round(TOTAL * SR))

def read_wav(path):
    with wave.open(path) as w:
        sr, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth()
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    if ch > 1: x = x.reshape(-1, ch)
    else: x = x[:, None]
    assert sr == SR, (path, sr)
    return x

def write_wav(path, x):
    x = np.clip(x, -1, 1)
    y = (x * 32767).astype(np.int16)
    with wave.open(path, "w") as w:
        w.setnchannels(y.shape[1]); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(y.tobytes())

def run(cmd):
    subprocess.run(cmd, check=True)

nar = read_wav("assets/narration.wav")  # mono 48k
if nar.shape[1] == 1: nar = np.repeat(nar, 2, axis=1)

# --- 1. place narration chapters on the final timeline ---
track = np.zeros((N, 2), np.float32)
for seg in TL:
    if not seg.get("webcam"): continue
    a, b = seg["webcam"]
    i0 = int(round(a * SR)); i1 = int(round(b * SR))
    j0 = int(round(seg["start"] * SR))
    n = min(i1 - i0, N - j0)
    track[j0:j0+n] = nar[i0:i0+n]
write_wav("work/narration_track.wav", track)

run(["ffmpeg", "-y", "-v", "error", "-i", "work/narration_track.wav",
     "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "2", "work/narration_norm.wav"])

# --- 2. music loop with 4s crossfade ---
run(["ffmpeg", "-y", "-v", "error", "-i", "assets/music.m4a", "-ar", "48000", "-ac", "2", "work/music.wav"])
music = read_wav("work/music.wav")
fade = 4 * SR
out = music.copy()
while len(out) < N + fade:
    tail = out[-fade:]; nxt = music[:fade]
    w = np.linspace(0, np.pi / 2, fade)[:, None]
    cross = tail * np.cos(w) + nxt * np.sin(w)
    out = np.concatenate([out[:-fade], cross, music[fade:]], axis=0)
out = out[:N]
# fades
fi = int(1 * SR); fo = int(3 * SR)
out[:fi] *= np.linspace(0, 1, fi)[:, None]
out[-fo:] *= np.linspace(1, 0, fo)[:, None]
write_wav("work/music_faded.wav", out)
run(["ffmpeg", "-y", "-v", "error", "-i", "work/music_faded.wav",
     "-af", "loudnorm=I=-18:TP=-2:LRA=11", "-ar", "48000", "-ac", "2", "work/music_norm.wav"])
music = read_wav("work/music_norm.wav")

# --- 3. ducking control (whole scene windows, 0.35s ramps) ---
ctrl = np.ones(N, np.float32)
DUCK = 10 ** (-9 / 20)
R = int(0.35 * SR)
for seg in TL:
    if not seg.get("webcam"): continue
    a = int(round(seg["start"] * SR)); b = int(round(seg["end"] * SR))
    a0 = max(0, a - R); b1 = min(N, b + R)
    # ramp down
    ctrl[a0:a] = np.minimum(ctrl[a0:a], np.linspace(1, DUCK, a - a0))
    ctrl[a:b] = np.minimum(ctrl[a:b], DUCK)
    ctrl[b:b1] = np.minimum(ctrl[b:b1], np.linspace(DUCK, 1, b1 - b))
music_ducked = music * ctrl[:, None]
write_wav("work/music_ducked.wav", music_ducked)

# --- 4. SFX (own synthesis, very low) ---
sfx = np.zeros((N, 2), np.float32)
SFX_SCRIPT = "/home/desktop/Workplace/explainer-video/core/audio/synth_audio.py"
cues = [("stamp", 0.0), ("whoosh", 4.5), ("pop", 9.16), ("chime", 48.98), ("whoosh", 79.85),
        ("stamp", 232.28), ("chime", 283.90)]
for k, (name, at) in enumerate(cues):
    p = f"work/sfx_{k}_{name}.wav"
    run(["python3", SFX_SCRIPT, "--sfx", name, "--out", p])
    s = read_wav(p)
    if s.shape[1] == 1: s = np.repeat(s, 2, axis=1)
    j = int(at * SR); n = min(len(s), N - j)
    sfx[j:j+n] += s[:n] * 0.06
write_wav("work/sfx.wav", sfx)

# --- 5. final mix ---
mix = read_wav("work/narration_norm.wav") + music_ducked + sfx
write_wav("work/mix_raw.wav", mix)
run(["ffmpeg", "-y", "-v", "error", "-i", "work/mix_raw.wav",
     "-af", "loudnorm=I=-15:TP=-1.0:LRA=11", "-ar", "48000", "-ac", "2", "work/mix_final.wav"])

# --- 6. measure ---
import re
def measure(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True)
    txt = r.stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", txt)
    P = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", txt)
    return (I[-1] if I else None), (P[-1] if P else None)

report = {}
for name, p in [("narasi (-16 target)", "work/narration_norm.wav"),
                ("musik (-18 target, ducked)", "work/music_ducked.wav"),
                ("mix final (-14..-16)", "work/mix_final.wav")]:
    report[name] = measure(p)
    print(name, report[name])
json.dump(report, open("work/audio_report.json", "w"), indent=1)
