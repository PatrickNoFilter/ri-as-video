import json, math

A = json.load(open("work/alignment.json"))
TL = json.load(open("work/timeline.json"))
words = [w for s in A["scenes"] for w in s["words"]]

def to_final(t):
    for seg in TL:
        cam = seg.get("webcam")
        if cam and cam[0] - 1e-6 <= t <= cam[1] + 1e-6:
            return seg["start"] + (t - cam[0])
    # fallback: clamp to nearest narration segment
    best = min((s for s in TL if s.get("webcam")), key=lambda s: min(abs(t - s["webcam"][0]), abs(t - s["webcam"][1])))
    return best["start"] + max(0, min(best["webcam"][1] - best["webcam"][0], t - best["webcam"][0]))

for w in words:
    w["start"] = to_final(w["start"])
    w["end"] = to_final(w["end"])

def ts(t):
    h = int(t // 3600); m = int((t % 3600) // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

def ass_time(t):
    h = int(t // 3600); m = int((t % 3600) // 60); s = int(t % 60); cs = int(round((t - int(t)) * 100))
    if cs == 100: s += 1; cs = 0
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"

def esc(x):
    return x.replace("{", "(").replace("}", ")")

# group words into lines
lines = []
cur = []
for w in words:
    if cur:
        gap = w["start"] - cur[-1]["end"]
        text_len = sum(len(x["text"]) + 1 for x in cur)
        if len(cur) >= 7 or text_len >= 42 or gap > 0.7 or cur[-1]["text"].endswith((".", "!", "?")):
            lines.append(cur); cur = []
    cur.append(w)
if cur: lines.append(cur)

# split into events of max 2 lines
events = []
i = 0
while i < len(lines):
    two = lines[i:i+2]
    events.append(two)
    i += 2

ass = []
ass.append("""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,DejaVu Sans,56,&H00FFFFFF,&H00646464,&H00000000,&H78000000,-1,0,0,0,100,100,1,0,1,3,1,2,460,160,100,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text""")

for idx, ev in enumerate(events):
    flat = [w for line in ev for w in line]
    start = max(0, flat[0]["start"] - 0.05)
    end = flat[-1]["end"] + 0.25
    if idx + 1 < len(events):
        nxt = events[idx + 1][0][0]["start"] - 0.06
        end = min(end, max(start + 0.8, nxt))
    parts = []
    prev_end = flat[0]["start"]
    for k, w in enumerate(flat):
        gap = max(0, w["start"] - prev_end)
        dur = max(0.08, w["end"] - w["start"])
        if gap > 0.02:
            parts.append(f"{{\\k{int(round(gap*100))}}}")
        parts.append(f"{{\\k{int(round(dur*100))}}}{esc(w['text'])} ")
        prev_end = w["end"]
        if k + 1 < len(flat) and any(w is line[-1] for line in ev):
            parts.append("\\N")
    text = "".join(parts).rstrip()
    ass.append(f"Dialogue: 0,{ass_time(start)},{ass_time(end)},Sub,,0,0,0,,{text}")

open("work/subs.ass", "w").write("\n".join(ass) + "\n")
print("events", len(events), "lines", len(lines), "words", len(words))
print("\n".join(ass[-5:])[:800])
