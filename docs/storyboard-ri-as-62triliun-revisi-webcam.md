# Storyboard Revisi: RI Bawa Pulang Rp 62,5 Triliun dari AS!
### Versi dengan narasi rekaman sendiri + webcam + grafik explainer-video

---

## 📌 Informasi Video
* **Judul**: RI Bawa Pulang Rp 62,5 Triliun dari AS! Apa Saja 7 Proyek Raksasanya?
* **Durasi target**: 8–10 menit
* **Format**: explainer ekonomi-geopolitik, **16:9 (1920×1080)**
* **Narasi**: **rekaman suara sendiri** (bukan TTS) — timing mengikuti tempo bicara
* **Webcam**: tampil sebagai pembicara, dengan aturan PIP / HERO / HIDDEN di bawah
* **Grafik**: mengikuti kalimat kunci yang diucapkan, bukan timestamp kaku
* **Target penonton**: pelaku usaha, investor muda, pengamat ekonomi-politik, masyarakat umum

---

## 🎥 Aturan Tata Letak Webcam & Grafik

### Zona kanvas
```
┌──────────────────────────────────────────────┐
│  GRAFIK UTAMA / JUDUL                        │
│                                              │
│                                              │
│                                   ┌────────┐ │
│  ┌──────────┐                     │  DATA  │ │
│  │ WEBCAM   │                     │  CARD  │ │
│  │  PIP     │                     └────────┘ │
│  └──────────┘                                │
│            SUBTITLE (maks. 2 baris)          │
└──────────────────────────────────────────────┘
```

### Tiga status webcam
| Status | Ukuran & posisi | Kapan dipakai |
| :--- | :--- | :--- |
| **PIP** (default) | 360×203 px, kiri bawah, jarak 60 px dari tepi, sudut membulat 20 px | Selama kamu menjelaskan konteks/opini; grafik mengisi area kanan-atas |
| **HERO** | 960×540 px (kanan bawah) atau lower-third selebar kanvas | Pembuka, penutup, kalimat opini kuat, transisi antar babak; maks. 6–8 detik |
| **HIDDEN** | Tidak tampil | Saat grafik penuh: angka besar, cutaway teknis, peta, diagram alur, tabel MoU |

### Aturan main
1. **Jangan pernah** menaruh subtitle di atas wajah atau di area webcam.
2. Saat PIP aktif, **grafik utama wajib di area kanan (x ≥ 450 px) atau atas (y ≤ 780 px)**.
3. Angka besar dan animasi teknis → **HIDDEN**, bukan PIP, agar tidak menutupi data.
4. Transisi webcam: *scale + fade* 250–300 ms. Jangan cut mendadak.
5. Kalau wajah tidak diperlukan sebagai reaksi, biarkan PIP; jangan memenuhi layar terus-menerus.
6. Opsional: hapus latar webcam (chroma/segmentation) agar menyatu dengan palet gelap-terang adegan.

### Sinkronisasi grafik dengan narasi
Karena narasi direkam sendiri, grafik dipicu **per frasa kunci**, bukan per detik. Contoh:
* kamu menyebut sebuah angka → grafik angka muncul **saat suku kata terakhir angka** diucapkan;
* kamu menyebut nama mitra → *lower-third* logo muncul 0,3 detik setelahnya;
* kamu mulai menjelaskan mekanisme → cutaway masuk, webcam HIDDEN;
* kamu kembali ke opini (“menurut saya…”) → webcam HERO.

### Audio
* Narasi rekaman = track utama, bersih, tanpa musik di bawah 1 kHz saat bicara.
* Musik latar di bawah −18 dB saat ada suara; SFX hanya pada *hit* grafik (whoosh, stamp, data tick).
* Mastering akhir: **−14 LUFS**, true peak ≤ −1 dBTP.
* Sisakan 0,5 detik hening di akhir tiap adegan untuk napas edit.

---

## 🎨 Palet Gaya Explainer
* **Peta/global:** `geopolitics-chokepoint`, `spotlight-map-flyover`
* **Angka/data:** `kinetic-data-poster`, `realdata-3d-columns`, `wealth-compounding`
* **Teknis/energi:** `industrial-flow-cutaway`, `machine-cutaway-3d`, `exploded-3d`
* **Teknologi/cyber:** `system-arch-iso`, `cyberpunk-glitch`, `llm-transformer-3d`
* **Pertahanan:** `military-toe-cards`, `branch-hardware-3d`
* **Pengetahuan/SDM:** `domain-knowledge-poster`, `clean-vector-explainer`
* **Rangkuman/CTA:** `bento-keynote`, `kinetic-stomp-drums`

---

## 🎬 Storyboard Per Adegan

### ADEGAN 1 · Opening & Hook (00:00–01:00)
* **Keterangan visual**: Penerbangan kepresidenan, suasana G20 Miami, momen penandatanganan MoU.
* **Teks layar**: `USD 3,4 MILIAR (Rp 62,56 TRILIUN)` · `7 KESEPAKATAN STRATEGIS INDONESIA–AS`
* **VO (rekaman sendiri)**:
  > *"Di sela-sela KTT G20 di Miami, Florida, Indonesia resmi mencatatkan sejarah baru diplomasi ekonomi. Presiden Prabowo Subianto menyaksikan langsung penandatanganan 7 nota kesepahaman raksasa antara entitas Indonesia dan Amerika Serikat dengan nilai fantastis: 3,4 miliar Dolar AS atau setara Rp 62,56 triliun! Tapi, ke mana saja dana dan teknologi ini akan mengalir? Dan apa dampaknya bagi target pertumbuhan ekonomi 8 hingga 10 persen? Mari kita bedah satu per satu!"*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “Di sela-sela KTT G20…” | **HERO** (2–3 dtk), lalu PIP | Globe Miami–Jakarta, pin G20 menyala | `geopolitics-chokepoint` |
| “…sejarah baru diplomasi ekonomi.” | PIP | Headline tipografi: `SEJARAH BARU` | `kinetic-stomp-drums` |
| “Presiden Prabowo menyaksikan…” | PIP | Ilustrasi dokumen MoU + stempel | `vox-halftone` |
| “**3,4 miliar Dolar AS**… **Rp 62,56 triliun!**” | **HIDDEN** | Angka penuh layar, hitung naik, lalu kubus skala kota | `kinetic-data-poster` + `wealth-scale-skyscraper` |
| “Tapi, ke mana saja dana…” | PIP | Tiga ikon sektor bercabang: energi / cyber-AI / pertahanan | `kinetic-data-poster` |
| “target pertumbuhan 8–10 persen” | PIP | Gauge `8–10%` | `wealth-compounding` |

---

### ADEGAN 2 · Latar Belakang & Konteks Forum (01:00–02:15)
* **Keterangan visual**: Grafik perdagangan bilateral RI–AS menembus USD 51 miliar (+20%), logo Kadin & US–ASEAN Business Council, dokumentasi CEO Forum 2026.
* **Teks layar**: `Indonesia–US CEO Forum 2026 | Miami, Florida` · `Nilai Perdagangan Bilateral: USD 51 Miliar (+20%)`
* **VO**:
  > *"Forum bisnis ini diselenggarakan oleh Kadin Indonesia bekerja sama dengan US–ASEAN Business Council. Hubungan dagang kedua negara sedang berada di titik puncak, setelah mencatatkan rekor perdagangan USD 51 miliar. Tujuh kesepakatan yang dihasilkan mencakup sektor-sektor paling krusial: mulai dari energi, keamanan siber, AI, hingga industri pertahanan nasional."*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “Forum bisnis ini diselenggarakan…” | PIP | Grid dua logo: Kadin × US-ASEAN Business Council | `bento-keynote` |
| “Hubungan dagang… **USD 51 miliar**.” | **HIDDEN** | Bar chart naik ke 51, label `+20%` | `kinetic-data-poster` |
| “Tujuh kesepakatan… energi, siber, AI, pertahanan.” | PIP | Ring tujuh sektor berputar | `bento-keynote` |

---

### ADEGAN 3 · Proyek #1: Gasifikasi & Energi Rendah Emisi (02:15–03:30)
* **Keterangan visual**: Kawasan industri 3D, animasi gasifikasi, integrasi CCUS.
* **Teks layar**: `PROYEK 1: Teknologi Gasifikasi & Pembangkit Listrik Rendah Emisi` · `Danantara DDMF x Latitude Energy` · `USD 2.000.000.000 (Rp 36,80 Triliun)`
* **VO**:
  > *"Proyek terbesar atau 'anchor project' dalam forum ini disepakati oleh Danantara Development Management Fund dan Latitude Energy. nilainya tak main-main: 2 miliar Dolar AS atau sekitar Rp 36,8 triliun! Proyek ini fokus pada pengembangan teknologi gasifikasi batu bara dan pembangkit listrik rendah emisi guna menyokong pasokan energi bersih bagi kawasan industri nasional."*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “Proyek terbesar / anchor project…” | PIP | Ikon jangkar menancap di kartu `#1` | `wealth-compounding` |
| “Danantara DDMF dan Latitude Energy…” | PIP | Lockup dua logo, garis menyambung | `bento-keynote` |
| “**2 miliar Dolar AS**… **Rp 36,8 triliun!**” | **HIDDEN** | Angka penuh layar + pecahan `58,8%` dari total MoU | `kinetic-data-poster` |
| “teknologi gasifikasi batu bara…” | **HIDDEN** | Alur: batu bara → gasifikasi → CO₂ ditangkap → listrik | `industrial-flow-cutaway` |
| “…kawasan industri nasional.” | PIP | Cutaway singkat fasilitas + kabel ke kawasan industri | `exploded-3d` |

---

### ADEGAN 4 · Proyek #2: Teknologi Hulu Migas (03:30–04:30)
* **Keterangan visual**: Anjungan lepas pantai Pertamina, peralatan migas modern, metode EOR.
* **Teks layar**: `PROYEK 2: Teknologi Energi & Jasa Hulu Migas` · `PT Pertamina (Persero) x Baker Hughes` · `USD 800.000.000 (Rp 14,72 Triliun)`
* **VO**:
  > *"Proyek raksasa kedua datang dari PT Pertamina (Persero) yang menggandeng perusahaan teknologi energi dunia, Baker Hughes, senilai USD 800 juta. Kerja sama ini menghadirkan peralatan canggih dan jasa migas mutakhir untuk menahan penurunan produksi alami di sumur-sumur minyak tua Indonesia."*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “Proyek raksasa kedua…” | PIP | Kartu `#2` bergeser dari antrean | `kinetic-data-poster` |
| “Pertamina menggandeng Baker Hughes…” | PIP | Dua logo + label `USD 800 juta` | `bento-keynote` |
| “**USD 800 juta**.” | **HIDDEN** | Angka besar `800` + `Rp 14,72 T` | `kinetic-data-poster` |
| “peralatan canggih dan jasa migas…” | **HIDDEN** | Cutaway anjungan lepas pantai | `nautical-diagram-cutaway` |
| “menahan penurunan produksi alami…” | **HIDDEN** | Kurva produksi turun → panah EOR → kurva mendatar | `machine-cutaway-3d` + `engineering-force-diagram` |

---

### ADEGAN 5 · Proyek #3 & #4: Ekspansi Hidrokarbon (04:30–05:45)
* **Keterangan visual**: Peta blok migas, logo Danantara IM, Energi Mega Persada (Bakrie Group), HighPeak Energy.
* **Teks layar**: `PROYEK 3: Danantara IM x HighPeak (USD 250 Juta / Rp 4,60 T)` · `PROYEK 4: Energi Mega Persada x HighPeak (USD 200 Juta / Rp 3,68 T)`
* **VO**:
  > *"Sektor migas kembali mendapat suntikan modal melalui dua kesepakatan terpisah bersama HighPeak Energy, Inc. Danantara Investment Management mengalirkan USD 250 juta, sementara PT Energi Mega Persada Tbk mengucurkan USD 200 juta. Total USD 450 juta ini dialokasikan untuk memperkuat permodalan eksplorasi dan peningkatan produksi minyak dan gas bumi."*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “dua kesepakatan terpisah…” | PIP | Dua jalur cahaya menuju satu logo HighPeak | `magnates-corkboard` |
| “Danantara IM **250 juta**…” | **HIDDEN** | Peta relief + pin blok menyala | `spotlight-map-flyover` |
| “Energi Mega Persada **200 juta**…” | **HIDDEN** | Pin kedua menyala dari arah lain | `spotlight-map-flyover` |
| “**Total USD 450 juta**.” | **HIDDEN** | Dua kolom 3D: 250 vs 200 → total 450 | `realdata-3d-columns` |
| “memperkuat permodalan eksplorasi…” | PIP | Peta kembali, garis investasi masuk ke blok | `spotlight-map-flyover` |

---

### ADEGAN 6 · Proyek #5: Industri Pertahanan (05:45–06:45)
* **Keterangan visual**: Fasilitas manufaktur alutsista, komponen munisi, simbol kerja sama teknologi RI–AS.
* **Teks layar**: `PROYEK 5: Fasilitas Manufaktur Industri Pertahanan` · `Danantara DDMF x D&M Holdings` · `USD 163.000.000 (Rp 3,00 Triliun)`
* **VO**:
  > *"Di pilar pertahanan, Danantara DDMF bekerja sama dengan D&M Holdings—produsen komponen pertahanan ternama Amerika Serikat. Kemitraan bernilai USD 163 juta ini bertujuan membangun fasilitas manufaktur industri pertahanan di Indonesia untuk memperkuat kemandirian alutsista TNI dan integrasi rantai pasok global."*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “Di pilar pertahanan…” | **HERO** (opini, 4 dtk) | Latar: rakitan komponen bergerak lambat | `branch-hardware-3d` |
| “Danantara DDMF x D&M Holdings…” | PIP | Kartu TO&E: komponen, unit, kapasitas | `military-toe-cards` |
| “**USD 163 juta**…” | **HIDDEN** | Angka + `Rp 3,00 T` | `kinetic-data-poster` |
| “membangun fasilitas manufaktur…” | **HIDDEN** | Cutaway fasilitas: lini produksi → gudang → QC | `exploded-3d` |
| “kemandirian alutsista TNI… rantai pasok global.” | PIP | Peta rantai pasok: Indonesia ↔ AS | `geopolitics-chokepoint` |

> Hindari glorifikasi senjata: fokus pada industri, TKDN, transfer teknologi, dan lapangan kerja.

---

### ADEGAN 7 · Proyek #6: Keamanan Siber, Cloud & AI (06:45–07:45)
* **Keterangan visual**: Benteng digital, data center, komputasi awan, algoritma AI.
* **Teks layar**: `PROYEK 6: Keamanan Siber, Cloud & Pemanfaatan AI` · `Danantara DDMF x Palo Alto Networks` · `USD 100.000.000 (Rp 1,84 Triliun)`
* **VO**:
  > *"Menghadapi era ekonomi digital, Danantara DDMF menyalurkan USD 100 juta bersama Palo Alto Networks. Investasi ini difokuskan pada penguatan infrastruktur keamanan siber, komputasi awan, serta adopsi AI untuk perlindungan sistem keuangan nasional dan fasilitas kritikal negara."*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “Menghadapi era ekonomi digital…” | PIP | Grid kota digital menyala | `system-arch-iso` |
| “**USD 100 juta** bersama Palo Alto…” | **HIDDEN** | Angka + logo lockup | `kinetic-data-poster` |
| “keamanan siber, komputasi awan…” | **HIDDEN** | Arsitektur berlapis: data center → cloud → aplikasi | `system-arch-iso` |
| “adopsi AI…” | PIP | Matriks neural berdenyut | `llm-transformer-3d` |
| “perlindungan sistem keuangan nasional…” | **HIDDEN** | Serangan glitch merah → perisai → sistem stabil | `cyberpunk-glitch` |

---

### ADEGAN 8 · Proyek #7: Riset & SDM Energi (07:45–08:30)
* **Keterangan visual**: Laboratorium energi, logo Colorado School of Mines, mahasiswa/peneliti Indonesia.
* **Teks layar**: `PROYEK 7: Riset, Teknologi & Peningkatan Kapasitas SDM` · `PT Pertamina (Persero) x Colorado School of Mines` · `USD 500.000 (Rp 9,20 Miliar)`
* **VO**:
  > *"Meski nilainya relatif terkecil yakni USD 500 ribu, kemitraan antara Pertamina dan institusi akademis energi ternama dunia, Colorado School of Mines, sangat strategis. Kerja sama ini menjadi kunci transfer teknologi dan peningkatan kualitas SDM riset energi bersih Indonesia."*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “nilainya relatif terkecil, **USD 500 ribu**…” | PIP | Timbangan kecil vs proyek lain, lalu zoom ke `500K` | `kinetic-data-poster` |
| “Colorado School of Mines…” | PIP | Peta kampus → garis ke Indonesia | `geopolitics-chokepoint` |
| “transfer teknologi…” | **HIDDEN** | Peta pengetahuan: energi bersih, mineral kritis, SDM | `domain-knowledge-poster` |
| “peningkatan kualitas SDM riset…” | PIP | Alur riset → lab → peneliti → industri | `clean-vector-explainer` |

---

### ADEGAN 9 · Danantara & Prospek 2027 (08:30–09:30)
* **Keterangan visual**: Infografis BPI Danantara (USD 1 T AUM), porsi 69,1%, timeline konstruksi 2027.
* **Teks layar**: `BPI Danantara: Katalis Co-Investment & De-risking` · `Konstruksi Proyek Dimulai: 2027`
* **VO**:
  > *"Dari total USD 3,4 miliar, entitas Danantara terlibat dalam 4 proyek senilai USD 2,35 miliar atau sekitar 69 persen dari total komitmen. Melalui model co-investment dan patient capital, Danantara bertindak sebagai penyerap risiko awal agar investor global makin mantap menanamkan modal jangka panjang hingga pelaksanaan konstruksi dimulai pada 2027."*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “Dari total USD 3,4 miliar…” | PIP | Donut chart mulai berputar | `wealth-compounding` |
| “4 proyek senilai USD 2,35 miliar…” | **HIDDEN** | Donut berhenti di `69,1%`, label `4/7 proyek` | `kinetic-data-poster` |
| “model co-investment dan patient capital…” | PIP | Diagram: investor → Danantara (penahan risiko) → proyek | `macro-cycle-clock` |
| “penyerap risiko awal…” | **HERO** (opini, 4 dtk) | Latar: gelombang risiko mereda | `wealth-compounding` |
| “konstruksi dimulai **2027**.” | **HIDDEN** | Timeline: 2026 sign → 2027 bangun → operasi | `kinetic-data-poster` |

---

### ADEGAN 10 · Closing, Opini & CTA (09:30–10:00)
* **Keterangan visual**: Rangkuman 7 logo, pertanyaan interaktif, tombol Subscribe/Like.
* **Teks layar**: `Bagaimana Menurut Anda?` · `Tulis di Kolom Komentar!` · `LIKE, SHARE, & SUBSCRIBE`
* **VO**:
  > *"Langkah diplomasi di Miami ini membuktikan posisi tawar Indonesia di panggung ekonomi dunia. Menurut kalian, dari 7 proyek ini, mana yang paling berdampak langsung bagi masyarakat? Tulis pendapatmu di kolom komentar! Jangan lupa Like, Share, dan Subscribe untuk analisis ekonomi-bisnis terbaru lainnya!"*

| Beat narasi | Webcam | Grafik / layar | Gaya |
| :--- | :--- | :--- | :--- |
| “Langkah diplomasi di Miami ini…” | **HERO** (langsung ke kamera) | Latar gelap, teks tipis `MIAMI · 2026` | `vox-halftone` |
| “dari 7 proyek ini, mana yang paling berdampak?” | PIP | Grid 7 logo + nama sektor | `bento-keynote` |
| “Tulis pendapatmu di kolom komentar!” | PIP | Kartu komentar animasi muncul | `kinetic-data-poster` |
| “Like, Share, dan Subscribe…” | PIP → HERO kecil | Tombol CTA berdenyut mengikuti beat | `kinetic-stomp-drums` |

---

## 🗂️ Cue Sheet Grafik (urutan kemunculan)

| # | Pemicu suara | Grafik | Webcam |
| :---: | :--- | :--- | :--- |
| 1 | “G20 di Miami” | Globe + pin | HERO → PIP |
| 2 | “3,4 miliar / 62,56 triliun” | Angka penuh layar | HIDDEN |
| 3 | “USD 51 miliar” | Bar chart + 20% | HIDDEN |
| 4 | “2 miliar / 36,8 triliun” | Angka + 58,8% | HIDDEN |
| 5 | “gasifikasi / CCUS” | Alur industri | HIDDEN |
| 6 | “800 juta / 14,72 triliun” | Angka + cutaway sumur | HIDDEN |
| 7 | “250 juta / 200 juta / 450 juta” | Peta blok + kolom 3D | HIDDEN |
| 8 | “163 juta / 3 triliun” | Angka + fasilitas | HIDDEN |
| 9 | “100 juta / 1,84 triliun” | Arsitektur cloud + glitch | HIDDEN → PIP |
| 10 | “500 ribu / 9,2 miliar” | Peta pengetahuan | PIP → HIDDEN |
| 11 | “4 proyek / 2,35 miliar / 69 persen” | Donut 69,1% | HIDDEN |
| 12 | “konstruksi 2027” | Timeline | HIDDEN |
| 13 | CTA | Grid logo + tombol | PIP → HERO |

---

## 📝 Catatan Produksi
* **Narasi milikmu = sumber timing.** Storyboard ini memberi urutan, bukan durasi kaku; kalau ada kalimat tambahan, sisipkan grafik baru di beat terdekat.
* **PIP jangan menutup data.** Saat grafik butuh seluruh kanvas, pindah ke HIDDEN.
* **Satu pesan per layar.** Maksimal satu angka besar + satu label.
* **Angka rupiah:** narasi memakai **Rp 62,56 triliun**; tabel sumber berjumlah **Rp 62,64 triliun** karena pembulatan baris.
* **Kurs:** asumsi operasional **Rp 18.400/USD** (rentang risiko 18.400–18.515) — sebut sebagai asumsi, bukan kurs resmi.
* **Pembedaan klaim:** fakta dokumen, klaim pemerintah, dan opini/analisis sebaiknya punya gaya teks berbeda (mis. kutipan vs teks miring).
