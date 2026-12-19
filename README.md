# RI–AS Rp 62,5 T · Explainer Video (Remotion)

Video explainer 16:9 tentang 7 kesepakatan RI–AS senilai USD 3,4 miliar (≈ Rp 62,56 triliun) di G20 Miami 2026. Visual dibuat dengan **Remotion** (React) + **Three.js** (`@remotion/three`), narasi direkam sendiri, dan webcam disinkronkan ke narasi.

## Struktur

```
src/
  index.ts              entry Remotion
  Root.tsx              registrasi Composition (Scene1, Scene1Light, Scene1News)
  Scene1.tsx            komposisi: background + webcam + subtitle + audio
  components/
    Background.tsx      animasi grafis (globe, kartu MoU, angka, sektor, gauge)
    Subtitles.tsx       subtitle karaoke per kata
    CaptionNews.tsx     caption gaya caption-news (Lemo)
  shots/
    MarkerUnderline.tsx shot card marker-underline-title (ShotCraft)
    NeedleGauge.tsx     shot card gauge-readout-moves (ShotCraft)
  data/                 timing kata & beat subtitle (input komponen; manifest.json hasil pipeline tidak di-commit)
pipeline/
  run_all.sh            orkestrasi end-to-end
  asr_transcribe.py     ASR offline (faster-whisper)
  align_script.py       naskah ↔ kata ASR → work/alignment.json
  preprocess.py         durasi narasi, sync webcam, musik, beat → manifest
  syncnet_crops.py      crop wajah MediaPipe (opsional, untuk SyncNet)
  syncnet_offset.py     offset webcam via fitur SyncNet (opsional)
  timeline.py           timeline absolut (judul + kartu + scene)
  subtitles.py          ASS karaoke → work/subs.ass
  audio_mix.py          loudnorm, ducking, SFX → work/mix_final.wav
  eval_visual.py        skor estetika CLIP, SSIM/PSNR, statistik frame
manim/
  deal_numbers.py       animasi angka USD 3,4 M → Rp 62,56 T
docs/                   storyboard & naskah narasi (tidak di-commit)
vendor/                 skill library eksternal (tidak di-commit)
public/                 media untuk Remotion (media & data hasil pipeline tidak di-commit)
work/                   artefak runtime pipeline (tidak di-commit)
out/                    hasil render (tidak di-commit)
```

## Render

```bash
npm install
npx remotion render src/index.ts Scene1 out/remotion-scene1.mp4
```

atau studio interaktif:

```bash
npx remotion studio src/index.ts
```

## Sinkronisasi webcam

Audio webcam senyap, jadi timing tidak bisa diambil dari audionya. Metode yang dipakai:

1. Crop wajah dari webcam dengan MediaPipe Face Landmarker.
2. Hitung fitur video dan audio dengan **SyncNet** ([nawta/SyncNet_py309_313](https://github.com/nawta/SyncNet_py309_313), bobot Oxford VGG).
3. Cari offset pada rentang lebar ±10 detik dari matriks jarak fitur.

Hasil pada dua jendela 45 detik: offset **+69 frame (+2,76 dtk)** dan **+70 frame (+2,80 dtk)** pada 25 fps, artinya webcam 2,78 dtk lebih maju daripada narasi. Webcam dipotong 2,78 dtk di awal; sisa narasi di ujung memakai frame terakhir (end screen CTA).

## Subtitle

Timing kata berasal dari ASR offline (`faster-whisper small`, bahasa Indonesia), lalu kata naskah dipetakan ke kata ASR dengan difflib. Teks yang tampil memakai ejaan naskah, timing mengikuti suara. Subtitle ditempatkan sebaris dengan frame webcam (margin kiri 460 px, bawah 100 px) dan menyala per kata.

## Pipeline end-to-end

```bash
chmod +x pipeline/run_all.sh
./pipeline/run_all.sh          # analisis + manifest
./pipeline/run_all.sh render   # analisis + render Scene1News
```

Urutan stage:

| # | Stage | Output |
|---|---|---|
| 0 | `asr_transcribe.py` | `work/narration_asr.json` (kata + timing) |
| 1 | `align_script.py` | `work/alignment.json` (scene, boundary, kata) |
| 2 | `preprocess.py` | `public/data/manifest.json` (durasi, offset, beat, scene) |
| 3 | `timeline.py` | `work/timeline.json` (judul, kartu bab, scene) |
| 4 | `subtitles.py` | `work/subs.ass` |
| 5 | `audio_mix.py` | `work/mix_final.wav` |
| 6 | `remotion render` | `out/*.mp4` |

**Dependensi:** Node 20+, ffmpeg, Python 3.13+ dengan `numpy scipy librosa pillow faster-whisper edge-tts`; opsional `syncnet-python` (+ bobot SyncNet) untuk mengukur offset webcam, dan `manim` untuk klip angka.

Stage sinkronisasi webcam opsional:

```bash
python3 pipeline/syncnet_crops.py    # crop wajah 224x224 dari webcam
python3 pipeline/syncnet_offset.py   # offset lebar +-10 dtk (25 fps)
echo '{"offset_sec": 2.78}' > work/cam_offset.json
```

`preprocess.py` membaca `work/cam_offset.json`; tanpa file itu dipakai offset terukur 2,78 dtk.

Lapisan kreatif: **Lemo Opuscar** (gaya film), **video-shotcraft** (resep shot/movement), **Manim** (animasi angka), **librosa** (beat cuts), **Remotion** (render).

Catatan: Manim v0.22.1 terpasang; klip angka dirender dari `manim/deal_numbers.py` (`manim render -qh --fps 30 manim/deal_numbers.py DealNumbers`).

## Lapisan gaya & shot

- **Style** dari Lemo Opuscar (`vendor/lemo-opuscar`): Scene 1 varian `news` mengikuti aturan `styles/caption-news/STYLE.md` — caption besar sebagai grafis utama, source tag, palet ivory/honey/red, dan angka yang rolling.
- **Movement** dari video-shotcraft (`vendor/video-shotcraft`), diadaptasi ke Remotion:
  - `references/shots/typography/marker-underline-title.md` → `src/shots/MarkerUnderline.tsx`
  - `references/shots/data/gauge-readout-moves.md` → `src/shots/NeedleGauge.tsx`

## Aset

Repo ini hanya berisi pipeline pembuatan video: konten (naskah & storyboard di `docs/`), media besar (webcam `.mkv`, narasi `.wav`, musik) dan artefak hasil pipeline (`public/data/`, `src/data/manifest.json`) tidak di-commit. Simpan media di `public/media/` sebelum render.

Yang tetap di-commit sebagai bagian pipeline: `src/data/scene1_words.json` dan `src/data/scene1_beats.json` (timing kata & beat yang di-import komponen Remotion; saat ini prepared manual/ASR, belum ada generator di repo).
