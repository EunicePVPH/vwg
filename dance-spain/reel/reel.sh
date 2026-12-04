#!/usr/bin/env bash
# Rebuild the Dance Spain 2027 promo reel. Needs: python3 + numpy, node + playwright (Chromium), ffmpeg.
# Output: Dance_Spain_2027_Promo_Reel.mp4 (1080x1920, 30 fps, 45 s, H.264 + AAC, about -14 LUFS)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
python3 audio.py build/audio.wav
ffmpeg -y -loglevel error -i build/audio.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 build/audio_norm.wav
node render.js video Dance_Spain_2027_Promo_Reel.mp4 build/audio_norm.wav 30
node render.js stills build/stills 40.2
cp build/stills/t040_2.png Dance_Spain_2027_Reel_final_screen.png
