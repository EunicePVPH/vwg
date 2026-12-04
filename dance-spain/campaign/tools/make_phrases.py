#!/usr/bin/env python3
"""Align hand-written caption lines (one phrase per line) to the speech-recognition word times.
usage: make_phrases.py audio/v2-words.asr.json audio/v2-captions.txt audio/v2-words.json
The recogniser listens to the finished MP3, so the times follow the real audio.
Every caption word must match the next spoken word (ignoring case and punctuation) or the script stops."""
import json, sys, re
src, capf, dst = sys.argv[1:4]
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
raw = [w for w in json.load(open(src))["words"] if w.get("type", "word") == "word"]
lines = [l.strip() for l in open(capf) if l.strip()]
i, phrases = 0, []
for line in lines:
    toks = line.split()
    ws = []
    for tk in toks:
        if i >= len(raw): sys.exit("caption has more words than the voiceover: " + line)
        if norm(tk) != norm(raw[i]["text"]):
            sys.exit("mismatch at word %d: caption '%s' vs spoken '%s' (line: %s)" % (i, tk, raw[i]["text"], line))
        ws.append({"w": tk, "t0": round(raw[i]["start"], 3), "t1": round(raw[i]["end"], 3)}); i += 1
    phrases.append(ws)
if i != len(raw): sys.exit("voiceover has %d words left over after the captions" % (len(raw) - i))
out = []
for k, p in enumerate(phrases):
    t0 = max(0, p[0]["t0"] - 0.05)
    nxt = phrases[k + 1][0]["t0"] - 0.05 if k + 1 < len(phrases) else p[-1]["t1"] + 0.8
    t1 = min(p[-1]["t1"] + 0.40, nxt)
    out.append({"t0": round(t0, 3), "t1": round(t1, 3), "words": p, "text": " ".join(x["w"] for x in p)})
json.dump({"phrases": out}, open(dst, "w"), indent=1)
for p in out: print("%6.2f-%6.2f  %s" % (p["t0"], p["t1"], p["text"]))
