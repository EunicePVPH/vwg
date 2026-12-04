#!/usr/bin/env python3
"""Write an .srt for a reel. V2/V3: the spoken captions. V1 (no voice): the on-screen words.
usage: make_srt.py reels/v2.json out/Dance-Spain-V2-Beyond-The-Dance-Studio.srt"""
import json, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
reel = json.load(open(sys.argv[1]))
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return "%02d:%02d:%06.3f" % (h, m, s) if False else "%02d:%02d:%02d,%03d" % (h, m, int(s), round((s - int(s)) * 1000) % 1000 if round((s - int(s)) * 1000) < 1000 else 999)
rows = []
if "captionsFile" in reel:
    for p in json.load(open(os.path.join(ROOT, reel["captionsFile"])))["phrases"]:
        rows.append((p["t0"], p["t1"], p["text"]))
else:
    for o in reel["overlays"]:
        if o["type"] == "slab":
            rows.append((o["t"], o["until"], " ".join(l["text"] for l in o["lines"])))
        if o["type"] == "cta":
            rows.append((o["t"], reel["duration"], "DANCE SPAIN\nMARCH 19–27, 2027\nALL LEVELS WELCOME\nPAYMENT PLANS AVAILABLE\nCOMMENT DANCE\nFOR MORE INFORMATION"))
    rows.sort()
with open(sys.argv[2], "w", encoding="utf-8") as f:
    for i, (a, b, txt) in enumerate(rows, 1):
        f.write("%d\n%s --> %s\n%s\n\n" % (i, ts(a), ts(b), txt))
print("wrote", sys.argv[2], len(rows), "cues")
