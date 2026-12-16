"""Offline ASR for the narration -> work/narration_asr.json (word timestamps).

  python3 pipeline/asr_transcribe.py [narration.wav] [out.json]

Needs: faster-whisper. Model "small" is downloaded on first run.
"""
import json, sys, wave
import numpy as np
from scipy.signal import resample_poly
from faster_whisper import WhisperModel

src = sys.argv[1] if len(sys.argv) > 1 else "assets/narration.wav"
out = sys.argv[2] if len(sys.argv) > 2 else "work/narration_asr.json"

with wave.open(src) as w:
    sr = w.getframerate()
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
if sr != 16000:
    x = resample_poly(x, 16000, sr).astype(np.float32)

model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe(x, language="id", word_timestamps=True, vad_filter=True)
data = {"language": info.language, "duration": info.duration, "segments": []}
for s in segments:
    data["segments"].append({
        "start": s.start, "end": s.end, "text": s.text,
        "words": [{"w": w.word, "start": w.start, "end": w.end, "p": w.probability} for w in (s.words or [])],
    })
json.dump(data, open(out, "w"), ensure_ascii=False, indent=1)
print("segments", len(data["segments"]), "words", sum(len(s["words"]) for s in data["segments"]), "->", out)
