import json, re, difflib, unicodedata

asr = json.load(open("work/narration_asr.json"))
asr_words = []
for s in asr["segments"]:
    for w in s["words"]:
        asr_words.append({"w": w["w"], "start": w["start"], "end": w["end"]})

SCENES = [
 ("S1", "Pembuka", "Di sela-sela KTT G20 di Miami, Florida, Indonesia resmi mencatatkan sejarah baru diplomasi ekonomi. Presiden Prabowo Subianto menyaksikan langsung penandatanganan tujuh nota kesepahaman raksasa antara entitas Indonesia dan Amerika Serikat dengan nilai fantastis: tiga koma empat miliar dolar AS, atau setara enam puluh dua koma lima enam triliun rupiah. Tapi, ke mana saja dana dan teknologi ini akan mengalir? Dan apa dampaknya bagi target pertumbuhan ekonomi delapan hingga sepuluh persen? Mari kita bedah satu per satu."),
 ("S2", "Konteks", "Forum bisnis ini diselenggarakan oleh Kadin Indonesia bekerja sama dengan US ASEAN Business Council. Hubungan dagang kedua negara sedang berada di titik puncak, setelah mencatatkan rekor perdagangan lima puluh satu miliar dolar. Tujuh kesepakatan yang dihasilkan mencakup sektor-sektor paling krusial: mulai dari energi, keamanan siber, kecerdasan buatan, hingga industri pertahanan nasional."),
 ("S3", "Proyek 1", "Proyek terbesar atau anchor project dalam forum ini disepakati oleh Danantara Development Management Fund dan Latitude Energy. Nilainya tak main-main: dua miliar dolar AS atau sekitar tiga puluh enam koma delapan triliun rupiah. Proyek ini fokus pada pengembangan teknologi gasifikasi batu bara dan pembangkit listrik rendah emisi guna menyokong pasokan energi bersih bagi kawasan industri nasional."),
 ("S4", "Proyek 2", "Proyek raksasa kedua datang dari PT Pertamina yang menggandeng perusahaan teknologi energi dunia, Baker Hughes, senilai delapan ratus juta dolar. Kerja sama ini menghadirkan peralatan canggih dan jasa migas mutakhir untuk menahan penurunan produksi alami di sumur-sumur minyak tua Indonesia."),
 ("S5", "Proyek 3-4", "Sektor migas kembali mendapat suntikan modal melalui dua kesepakatan terpisah bersama HighPeak Energy. Danantara Investment Management mengalirkan dua ratus lima puluh juta dolar, sementara PT Energi Mega Persada mengucurkan dua ratus juta dolar. Total empat ratus lima puluh juta dolar ini dialokasikan untuk memperkuat permodalan eksplorasi dan peningkatan produksi minyak dan gas bumi."),
 ("S6", "Proyek 5", "Di pilar pertahanan, Danantara DDMF bekerja sama dengan D&M Holdings, produsen komponen pertahanan ternama Amerika Serikat. Kemitraan bernilai seratus enam puluh tiga juta dolar ini bertujuan membangun fasilitas manufaktur industri pertahanan di Indonesia untuk memperkuat kemandirian alutsista TNI dan integrasi rantai pasok global."),
 ("S7", "Proyek 6", "Menghadapi era ekonomi digital, Danantara DDMF menyalurkan seratus juta dolar bersama Palo Alto Networks. Investasi ini difokuskan pada penguatan infrastruktur keamanan siber, komputasi awan, serta adopsi kecerdasan buatan untuk perlindungan sistem keuangan nasional dan fasilitas kritikal negara."),
 ("S8", "Proyek 7", "Meski nilainya relatif terkecil yakni lima ratus ribu dolar, kemitraan antara Pertamina dan institusi akademis energi ternama dunia, Colorado School of Mines, sangat strategis. Kerja sama ini menjadi kunci transfer teknologi dan peningkatan kualitas SDM riset energi bersih Indonesia."),
 ("S9", "Danantara", "Dari total tiga koma empat miliar dolar, entitas Danantara terlibat dalam empat proyek senilai dua koma tiga lima miliar dolar atau sekitar enam puluh sembilan persen dari total komitmen. Melalui model co-investment dan patient capital, Danantara bertindak sebagai penyerap risiko awal agar investor global makin mantap menanamkan modal jangka panjang hingga pelaksanaan konstruksi dimulai pada dua ribu dua puluh tujuh."),
 ("S10", "Penutup", "Langkah diplomasi di Miami ini membuktikan posisi tawar Indonesia di panggung ekonomi dunia. Menurut kalian, dari tujuh proyek ini, mana yang paling berdampak langsung bagi masyarakat? Tulis pendapatmu di kolom komentar. Jangan lupa like, share, dan subscribe untuk analisis ekonomi-bisnis terbaru lainnya."),
]

def norm(t):
    t = unicodedata.normalize("NFKD", t).lower()
    t = re.sub(r"[^a-z0-9]", "", t)
    return t

asr_tok = [norm(w["w"]) for w in asr_words]
asr_use = [w for w, t in zip(asr_words, asr_tok) if t]
asr_tok = [t for t in asr_tok if t]

flat = []
for sid, title, text in SCENES:
    for w in text.split():
        t = norm(w)
        if t:
            flat.append((sid, title, w, t))
flat_tok = [x[3] for x in flat]

sm = difflib.SequenceMatcher(None, flat_tok, asr_tok, autojunk=False)
map_idx = [None] * len(flat_tok)
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        map_idx[a + k] = b + k

def start_of(j):
    v = map_idx[j]
    return v[1] if isinstance(v, tuple) else asr_use[v]["start"]

for i in range(len(map_idx)):
    if map_idx[i] is None:
        lo = next((j for j in range(i - 1, -1, -1) if map_idx[j] is not None), None)
        hi = next((j for j in range(i + 1, len(map_idx)) if map_idx[j] is not None), None)
        if lo is not None and hi is not None:
            frac = (i - lo) / (hi - lo)
            t = start_of(lo) + frac * (start_of(hi) - start_of(lo))
        elif lo is not None:
            t = start_of(lo)
        elif hi is not None:
            t = start_of(hi)
        else:
            t = 0
        map_idx[i] = ("t", t)

words = []
for i, (sid, title, orig, tok) in enumerate(flat):
    st = start_of(i)
    nxt = start_of(i + 1) if i + 1 < len(flat) else st + 0.4
    v = map_idx[i]
    if isinstance(v, int):
        en = asr_use[v]["end"]
    else:
        en = min(nxt, st + 0.45) if nxt > st else st + 0.35
    en = max(en, st + 0.12)
    words.append({"scene": sid, "text": orig, "start": round(st, 3), "end": round(en, 3), "matched": isinstance(v, int)})

# scene ranges from words
scenes = []
for sid, title, _ in SCENES:
    ws = [w for w in words if w["scene"] == sid]
    scenes.append({"id": sid, "title": title, "start": ws[0]["start"], "end": ws[-1]["end"], "words": ws})

for a, b in zip(scenes, scenes[1:]):
    a["boundary_after"] = (a["end"] + b["start"]) / 2

# key windows for webcam fullscreen
KEY_PHRASES = {
 "S1": [["miliar", "dolar"], ["triliun", "rupiah"]],
 "S2": [["lima", "puluh", "satu", "miliar"], ["kecerdasan", "buatan"]],
 "S3": [["dua", "miliar", "dolar"], ["triliun", "rupiah"]],
 "S4": [["delapan", "ratus", "juta", "dolar"]],
 "S5": [["dua", "ratus", "lima", "puluh", "juta"], ["dua", "ratus", "juta", "dolar"], ["empat", "ratus", "lima", "puluh", "juta"]],
 "S6": [["seratus", "enam", "puluh", "tiga", "juta"]],
 "S7": [["seratus", "juta", "dolar"], ["palo", "alto"]],
 "S8": [["lima", "ratus", "ribu", "dolar"]],
 "S9": [["dua", "koma", "tiga", "lima", "miliar"], ["sembilan", "persen"]],
 "S10": [],
}
key_windows = []
for sc in scenes:
    toks = [norm(w["text"]) for w in sc["words"]]
    starts = [w["start"] for w in sc["words"]]
    ends = [w["end"] for w in sc["words"]]
    wins = []
    for phrase in KEY_PHRASES.get(sc["id"], []):
        for i in range(len(toks) - len(phrase) + 1):
            if toks[i:i + len(phrase)] == phrase:
                wins.append((max(sc["start"], starts[i] - 0.8), min(sc["end"], ends[i + len(phrase) - 1] + 1.8)))
                break
    if sc["id"] == "S10":
        wins.append((sc["start"], sc["start"] + 4.0))
        wins.append((max(sc["start"], sc["end"] - 4.5), sc["end"]))
    wins.sort()
    merged = []
    for a, b in wins:
        if merged and a <= merged[-1][1] + 0.5:
            merged[-1] = (merged[-1][0], max(merged[-1][1], b))
        else:
            merged.append((a, b))
    key_windows.append({"scene": sc["id"], "windows": [[round(a, 2), round(b, 2)] for a, b in merged]})

# chapters
CHAPTERS = [
    ("BAB 1", "Pembuka", ["S1"]),
    ("BAB 2", "Konteks", ["S2"]),
    ("BAB 3", "Tujuh Proyek Raksasa", ["S3", "S4", "S5", "S6", "S7", "S8"]),
    ("BAB 4", "Danantara & Penutup", ["S9", "S10"]),
]
by_id = {s["id"]: s for s in scenes}
chapters = []
for cid, ctitle, ids in CHAPTERS:
    first = by_id[ids[0]]; last = by_id[ids[-1]]
    chapters.append({
        "id": cid, "title": ctitle,
        "first_word": first["start"], "last_word": last["end"],
        "start": max(0, first["start"] - 0.5),
        "end": min(asr["duration"], last["end"] + 0.45),
    })
# resolve overlaps at midpoints
for a, b in zip(chapters, chapters[1:]):
    mid = (a["last_word"] + b["first_word"]) / 2
    if a["end"] > b["start"]:
        a["end"] = mid; b["start"] = mid
# last chapter keeps the tail for the CTA end screen
chapters[-1]["end"] = asr["duration"] - 0.05

json.dump({"duration": asr["duration"], "scenes": scenes, "chapters": chapters, "key_windows": key_windows},
          open("work/alignment.json", "w"), ensure_ascii=False, indent=1)

for s in scenes:
    print(f"{s['id']} {s['title']:12s} {s['start']:7.2f} → {s['end']:7.2f} ({s['end']-s['start']:5.1f}s) words={len(s['words'])}")
print("chapters:")
for c in chapters:
    print(f"  {c['id']} {c['title']:22s} {c['start']:7.2f} → {c['end']:7.2f} ({c['end']-c['start']:5.1f}s)")
print("key windows:")
for k in key_windows:
    print(" ", k["scene"], k["windows"])
