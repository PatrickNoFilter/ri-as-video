#!/usr/bin/env bash
# End-to-end pre-production + render for the RI-AS explainer.
#   ./pipeline/run_all.sh          # analysis only
#   ./pipeline/run_all.sh render   # analysis + Remotion render (Scene1News)
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p work public/data public/media

# 0) ASR word timestamps (cached)
[ -f work/narration_asr.json ] || python3 pipeline/asr_transcribe.py

# 1) align the written script to the spoken words -> work/alignment.json
python3 pipeline/align_script.py

# 2) narration duration, webcam sync, music bed, beat grid -> public/data/manifest.json
python3 pipeline/preprocess.py

# 3) absolute timeline (title + chapter cards + scenes) -> work/timeline.json
python3 pipeline/timeline.py

# 4) karaoke subtitles -> work/subs.ass
python3 pipeline/subtitles.py

# 5) narration/music/SFX mix (-14..-16 LUFS) -> work/mix_final.wav
python3 pipeline/audio_mix.py

if [ "${1:-}" = "render" ]; then
  npx remotion render src/index.ts Scene1News out/RI-AS-Scene1-news.mp4
fi
echo "done"
