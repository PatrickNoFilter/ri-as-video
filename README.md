# RI–AS Rp 62,5 T · Explainer Video (Remotion)

Video explainer 16:9 tentang 7 kesepakatan RI–AS senilai USD 3,4 miliar (≈ Rp 62,56 triliun) di G20 Miami 2026. Visual dibuat dengan **Remotion** (React) + **Three.js** (`@remotion/three`), narasi direkam sendiri, dan webcam disinkronkan ke narasi.

## Struktur

```
src/
  index.ts              entry Remotion
  Root.tsx              registrasi Composition "Scene1"
  Scene1.tsx            komposisi: background + webcam + subtitle + audio
  components/
    Background.tsx      animasi grafis (globe, kartu MoU, angka, sektor, gauge)
    Subtitles.tsx       subtitle karaoke per kata
  data/
    scene1_words.json   kata + timing (hasil ASR yang disejajarkan dengan naskah)
public/
  media/                aset audio/video (tidak di-commit)
  data/                 data subtitle scene
work/                   pipeline & analisis (tidak di-commit)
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

## Pipeline pra-produksi

`pipeline/preprocess.py` menjalankan tahap sebelum lapisan kreatif:

1. **Deteksi durasi narasi** + interval bicara + beat grid (`librosa`).
2. **Sinkronisasi webcam** memakai offset SyncNet (positif = webcam lebih maju).
3. **Musik latar**: loop dengan crossfade 4 dtk, fade-in 1 dtk, fade-out 3 dtk, ducking −9 dB saat narasi, ramp 0,35 dtk.
4. **Manifest** untuk Remotion: `public/data/manifest.json` (durasi, offset, beat, scene, path musik).

```bash
python3 pipeline/preprocess.py \
  --narration assets/narration.wav --music assets/music.m4a \
  --webcam assets/webcam.mkv --alignment work/alignment.json
```

Lapisan kreatif yang dirujuk: **Lemo Opuscar** (gaya film), **video-shotcraft** (resep shot/movement), **Manim** (animasi angka), **librosa** (beat cuts), **Remotion** (render).

Catatan: Manim v0.22.1 terpasang; klip angka dirender dari `manim/deal_numbers.py` (`manim render -qh --fps 30 manim/deal_numbers.py DealNumbers`) lalu dipakai di Scene 1 lewat Remotion.

## Lapisan gaya & shot

- **Style** dari Lemo Opuscar (`vendor/lemo-opuscar`): Scene 1 varian `news` mengikuti aturan `styles/caption-news/STYLE.md` — caption besar sebagai grafis utama, source tag, palet ivory/honey/red, dan angka yang rolling.
- **Movement** dari video-shotcraft (`vendor/video-shotcraft`), diadaptasi ke Remotion:
  - `references/shots/typography/marker-underline-title.md` → `src/shots/MarkerUnderline.tsx`
  - `references/shots/data/gauge-readout-moves.md` → `src/shots/NeedleGauge.tsx`

## Aset

File sumber (webcam `.mkv`, narasi `.wav`, musik) dan hasil render tidak di-commit karena besar. Simpan di `public/media/` sebelum render.
