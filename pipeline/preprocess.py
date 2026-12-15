"""Pre-production pipeline: narration duration -> webcam sync -> music bed -> beat grid.

Outputs public/data/manifest.json for the Remotion compositions, plus
public/media/music_bed.wav and public/media/music_duck.wav.

Usage:
  python3 pipeline/preprocess.py \
    --narration assets/narration.wav --music assets/music.m4a \
    --webcam assets/webcam.mkv --alignment work/alignment.json
"""
import argparse, json, os, subprocess, wave
import numpy as np
import librosa

ap = argparse.ArgumentParser()
ap.add_argument("--narration", default="assets/narration.wav")
ap.add_argument("--music", default="assets/music.m4a")
ap.add_argument("--webcam", default="assets/webcam.mkv")
ap.add_argument("--alignment", default="work/alignment.json")
ap.add_argument("--cam-offset", type=float, default=None, help="webcam offset in seconds (positive = webcam ahead)")
ap.add_argument("--out", default="public/data/manifest.json")
ap.add_argument("--media-dir", default="public/media")
args = ap.parse_args()

os.makedirs(os.path.dirname(args.out), exist_ok=True)
os.makedirs(args.media_dir, exist_ok=True)
SR = 48000

# ---------- 1. narration duration + speech activity + beat grid ----------
y, sr = librosa.load(args.narration, sr=SR, mono=True)
dur = len(y) / sr
rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]
times = librosa.frames_to_time(np.arange(len(rms)), sr=sr, hop_length=512)
thr = max(0.008, float(np.percentile(rms, 35)))
active = rms > thr
# merge into intervals, drop gaps shorter than 0.25 s
iv = []
for t, a in zip(times, active):
    if a:
        if iv and t - iv[-1][1] < 0.25:
            iv[-1][1] = float(t)
        else:
            iv.append([float(t), float(t)])
speech = [[round(a, 3), round(b, 3)] for a, b in iv if b - a > 0.15]
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, hop_length=512)
nar_beats = [round(float(x), 3) for x in librosa.frames_to_time(beats, sr=sr, hop_length=512)]

# ---------- 2. webcam sync ----------
cam_offset = args.cam_offset
cam_meta = {"method": "manual", "confidence": None}
if cam_offset is None and os.path.exists("work/cam_offset.json"):
    d = json.load(open("work/cam_offset.json"))
    cam_offset = d["offset_sec"]; cam_meta = d
elif cam_offset is None:
    cam_offset = 2.78
    cam_meta = {"method": "syncnet (measured earlier: +69/+70 frames @25fps)", "confidence": 5.52}
cam_dur = float(subprocess.check_output(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", args.webcam]).strip())

# ---------- 3. music bed: loop with 4 s crossfade, fades, duck control ----------
music_path = os.path.join(args.media_dir, "music_bed.wav")
duck_path = os.path.join(args.media_dir, "music_duck.wav")
if os.path.exists(args.music):
    if not os.path.exists("work/music.wav"):
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", args.music, "-ar", str(SR), "-ac", "2", "work/music.wav"], check=True)
    with wave.open("work/music.wav") as w:
        m = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32).reshape(-1, 2) / 32768
    N = int(round(dur * SR)); fade = 4 * SR
    out = m.copy()
    while len(out) < N + fade:
        wgt = np.linspace(0, np.pi / 2, fade)[:, None]
        out = np.concatenate([out[:-fade], out[-fade:] * np.cos(wgt) + m[:fade] * np.sin(wgt), m[fade:]], axis=0)
    out = out[:N]
    fi, fo = int(1 * SR), int(3 * SR)
    out[:fi] *= np.linspace(0, 1, fi)[:, None]; out[-fo:] *= np.linspace(1, 0, fo)[:, None]
    with wave.open(music_path, "w") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())
    # duck -9 dB during speech, 0.35 s ramps
    ctrl = np.ones(N, np.float32); D = 10 ** (-9 / 20); R = int(0.35 * SR)
    for a, b in speech:
        i0, i1 = int(a * SR), int(b * SR)
        ctrl[max(0, i0 - R):i0] = np.minimum(ctrl[max(0, i0 - R):i0], np.linspace(1, D, i0 - max(0, i0 - R)))
        ctrl[i0:i1] = D
        ctrl[i1:min(N, i1 + R)] = np.minimum(ctrl[i1:min(N, i1 + R)], np.linspace(D, 1, min(N, i1 + R) - i1))
    with wave.open(duck_path, "w") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out * ctrl[:, None], -1, 1) * 32767).astype(np.int16).tobytes())
    music = {"duration": round(len(m) / SR, 3), "bpm": round(float(np.atleast_1d(tempo)[0]), 2), "bed": music_path, "ducked": duck_path}
else:
    music = None

# ---------- 4. scene map (from ASR/script alignment) ----------
scenes = []
if os.path.exists(args.alignment):
    A = json.load(open(args.alignment))
    scenes = [{"id": s["id"], "title": s["title"], "start": round(s["start"], 3), "end": round(s["end"], 3)} for s in A["scenes"]]

manifest = {
    "narration": {"file": args.narration, "duration": round(dur, 3), "speech": speech, "beats": nar_beats,
                  "bpm": round(float(np.atleast_1d(tempo)[0]), 2)},
    "webcam": {"file": args.webcam, "duration": round(cam_dur, 3), "offset": round(cam_offset, 3), **cam_meta},
    "music": music,
    "scenes": scenes,
}
json.dump(manifest, open(args.out, "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: (v if k != "narration" else {kk: vv for kk, vv in v.items() if kk not in ("speech", "beats")}) for k, v in manifest.items()}, indent=1))
print("beats:", len(nar_beats), "speech intervals:", len(speech), "->", args.out)
