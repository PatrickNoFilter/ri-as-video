import json, os, subprocess, math

A = json.load(open("work/alignment.json"))
DUR = A["duration"]
scenes = {s["id"]: s for s in A["scenes"]}
keyw = {k["scene"]: k["windows"] for k in A["key_windows"]}

TITLE_TEXT = "RI Bawa Pulang Rp 62,5 Triliun dari AS!"
CHAPTER_TEXT = {
    "BAB 1": "BAB 1 · Pembuka: Rp 62 Triliun dari Miami",
    "BAB 2": "BAB 2 · Konteks: Rekor Dagang USD 51 Miliar",
    "BAB 3": "BAB 3 · Tujuh Proyek Raksasa: Energi, AI, Pertahanan",
    "BAB 4": "BAB 4 · Danantara & Penutup",
}
GRAPHIC = {"BAB 1": "ch1", "BAB 2": "ch2", "BAB 3": "ch3", "BAB 4": "ch4"}

def clamp(v, lo, hi): return max(lo, min(hi, v))
d_title = clamp(2.5 + 0.05 * len(TITLE_TEXT), 4.5, 6.5)
card_dur = {k: clamp(2.2 + 0.06 * len(v), 3.5, 5.0) for k, v in CHAPTER_TEXT.items()}

timeline = []
t = 0.0

def add(kind, dur, **kw):
    global t
    timeline.append({"kind": kind, "start": round(t, 3), "end": round(t + dur, 3), "duration": round(dur, 3), **kw})
    t += dur

add("title", d_title, graphic="title")
for ch in A["chapters"]:
    cid = ch["id"]
    add("chapter", card_dur[cid], chapter=cid, graphic=GRAPHIC[cid], card_text=CHAPTER_TEXT[cid])
    ch_start, ch_end = ch["start"], ch["end"]
    CH_IDS = {"BAB 1": ["S1"], "BAB 2": ["S2"], "BAB 3": ["S3", "S4", "S5", "S6", "S7", "S8"], "BAB 4": ["S9", "S10"]}
    ids = [scenes[i] for i in CH_IDS[cid]]
    # scene sub-ranges inside chapter
    bounds = [ch_start]
    for s in ids[:-1]:
        bounds.append(max(ch_start, min(ch_end, s.get("boundary_after", s["end"]))))
    bounds.append(ch_end)
    for i, s in enumerate(ids):
        seg_start, seg_end = bounds[i], bounds[i + 1]
        if s["id"] == "S10":
            cut = min(seg_end, s["end"])
            add("scene", seg_start - t + t if False else cut - seg_start, scene="S10", graphic="S10",
                webcam=[round(seg_start, 3), round(cut, 3)], fullscreen=keyw.get("S10", []))
            add("cta", seg_end - cut, graphic="cta", webcam=[round(cut, 3), round(seg_end, 3)], fullscreen=[])
        else:
            add("scene", seg_end - seg_start, scene=s["id"], graphic=s["id"],
                webcam=[round(seg_start, 3), round(seg_end, 3)], fullscreen=keyw.get(s["id"], []))

json.dump(timeline, open("work/timeline.json", "w"), ensure_ascii=False, indent=1)
print(f"total {t:.2f}s  title {d_title:.2f} cards " + " ".join(f"{k}:{v:.2f}" for k, v in card_dur.items()))
for seg in timeline:
    print(f"  {seg['kind']:8s} {seg.get('scene') or seg.get('chapter') or seg['graphic']:6s} {seg['start']:7.2f}-{seg['end']:7.2f} ({seg['duration']:6.2f}s) cam={seg.get('webcam')} full={seg.get('fullscreen')}")
