#!/usr/bin/env python3
"""Put the picture, the text layer and the sound together into the finished MP4s.
usage: assemble.py reels/v1.json   (expects out/work/<id>-base.mp4, out/work/<id>-ov/f%05d.png, out/work/<id>-mix.wav)
Writes out/<filename>.mp4 and out/music-free/<filename>-NO-MUSIC.mp4 : 1080x1920, 30 fps, H.264 High, AAC 192k."""
import json, subprocess, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
reel = json.load(open(sys.argv[1])); rid = reel["id"]
W = os.path.join(ROOT, "out", "work", rid)
os.makedirs(os.path.join(ROOT, "out", "music-free"), exist_ok=True)
def enc(audio, out):
    cmd = ["ffmpeg", "-y", "-v", "error", "-i", W + "-base.mp4", "-framerate", "30", "-i", W + "-ov/f%05d.png", "-i", audio,
           "-filter_complex", "[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]", "-map", "[v]", "-map", "2:a",
           "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-maxrate", "12M", "-bufsize", "24M", "-profile:v", "high", "-level", "4.2",
           "-r", "30", "-g", "60", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-t", str(reel["duration"]),
           "-movflags", "+faststart", "-metadata", "title=" + "Dance Spain 2027 · " + reel["title"], out]
    subprocess.run(cmd, check=True)
    print("wrote", out, round(os.path.getsize(out) / 1e6, 1), "MB")
enc(W + "-mix.wav", os.path.join(ROOT, "out", reel["filename"] + ".mp4"))
enc(W + "-nomusic.wav", os.path.join(ROOT, "out", "music-free", reel["filename"] + "-NO-MUSIC.mp4"))
