#!/bin/bash
# Rebuild the 45 s promo reel on real dance footage.
#   promo45/build.sh
# Needs the raw clips in ../footage (see ../footage/README.md), python3 + numpy + Pillow, node + Playwright, ffmpeg.
# Output: out/Dance-Spain-2027-Promo-Reel-45s-on-footage.mp4 (1080x1920, 30 fps, H.264 + AAC, same soundtrack as the first reel)
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out/work
echo "== picture";   python3 -I tools/compose_base.py promo45/reel.json out/work/p45-base.mp4 > out/work/p45-base.log
echo "== text";      mkdir -p out/work/p45-ov
node promo45/render_text.js out/work/p45-ov --shard 0/3 & node promo45/render_text.js out/work/p45-ov --shard 1/3 & node promo45/render_text.js out/work/p45-ov --shard 2/3; wait
echo "== assemble"
ffmpeg -y -v error -i out/work/p45-base.mp4 -framerate 30 -i out/work/p45-ov/f%05d.png -i promo45/audio/promo-soundtrack.m4a \
  -filter_complex "[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]" -map "[v]" -map 2:a \
  -c:v libx264 -preset medium -crf 18 -maxrate 12M -bufsize 24M -profile:v high -level 4.2 -r 30 -g 60 -c:a copy -t 45 \
  -movflags +faststart -metadata title="Dance Spain 2027 · Promo reel (on real dance footage)" out/Dance-Spain-2027-Promo-Reel-45s-on-footage.mp4
echo done
