#!/bin/bash
# Rebuild one reel from the footage in footage/ and the audio in audio/.
#   tools/build.sh v1        (or v2, v3, or "all")
# Needs: python3 + numpy + Pillow, node + Playwright (Chromium), ffmpeg.
# Takes about 5 to 10 minutes per reel. Output goes to out/ (finished MP4s, SRT) and out/work/ (parts).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out/work out/music-free
build() {
  r=$1
  echo "== $r: picture"
  python3 -I tools/compose_base.py reels/$r.json out/work/$r-base.mp4 > out/work/$r-base.log
  echo "== $r: text layer"
  mkdir -p out/work/$r-ov
  node tools/overlay_render.js reels/$r.json out/work/$r-ov --shard 0/2 &
  node tools/overlay_render.js reels/$r.json out/work/$r-ov --shard 1/2
  wait
  echo "== $r: sound"
  python3 -I tools/mix_audio.py reels/$r.json out/work/$r
  echo "== $r: assemble"
  python3 -I tools/assemble.py reels/$r.json
  fn=$(python3 -c "import json;print(json.load(open('reels/$r.json'))['filename'])")
  python3 -I tools/make_srt.py reels/$r.json out/$fn.srt
}
# If the voiceover or the captions change, re-align the caption timing first:
#   python3 tools/make_phrases.py audio/v2-words.asr.json audio/v2-captions.txt audio/v2-words.json
if [ "${1:-all}" = "all" ]; then for r in v1 v2 v3; do build $r; done; else build "$1"; fi
