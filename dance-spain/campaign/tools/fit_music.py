#!/usr/bin/env python3
"""Fit a music track to the beat grid a reel is already cut to.

  python3 -I tools/fit_music.py in.mp3 out.mp3 --bpm 120 --first 0.47 --length 36 [--hint 118]

What it does
  1. Finds the track's real tempo and where its beats fall (spectral-flux beat search).
  2. Stretches the track by the tiny amount needed (usually 1-3 %, not audible) so its tempo is exactly --bpm.
  3. Trims the start so the first beat lands at --first seconds, which is the grid in reels/vN.json (beat.bpm, beat.first).
  4. Cuts to --length seconds with a short fade at the end. --skip-beats N cuts N more whole beats from the start,
     so a track that ends with a final chord can finish together with the reel.
Then the picture does not need re-cutting: every cut already sits on that grid.
"""
import argparse, subprocess, sys, wave, os, tempfile
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('inp'); ap.add_argument('out')
ap.add_argument('--bpm', type=float, required=True, help='target tempo (the reel grid)')
ap.add_argument('--first', type=float, required=True, help='target time of the first beat, in seconds')
ap.add_argument('--length', type=float, required=True)
ap.add_argument('--hint', type=float, help='expected tempo of the track (default: --bpm)')
ap.add_argument('--span', type=float, default=0.08, help='search +-this fraction around the hint')
ap.add_argument('--fade', type=float, default=0.5)
ap.add_argument('--skip-beats', type=int, default=0, help='also cut this many whole beats from the start (keeps the grid) so a track with a natural ending finishes with the reel')
ap.add_argument('--report', action='store_true', help='only print tempo and first beat, write nothing')
a = ap.parse_args()

def load_wav(path):
    w = wave.open(path); sr = w.getframerate(); n = w.getnframes()
    x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
    if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    return x, sr

def analyse(path, lo, hi):
    tmp = tempfile.mktemp(suffix='.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', '22050', '-c:a', 'pcm_s16le', tmp], check=True)
    x, sr = load_wav(tmp); os.remove(tmp)
    hop, N = 256, 2048; win = np.hanning(N)
    S = np.log1p(10 * np.array([np.abs(np.fft.rfft(x[i:i + N] * win)) for i in range(0, len(x) - N, hop)]))
    flux = np.maximum(0, np.diff(S, axis=0)).sum(1)
    flux = (flux - flux.mean()) / (flux.std() + 1e-9)
    fps = sr / hop; T = len(flux) / fps
    best = (-9, 0, 0)
    for bpm in np.arange(lo, hi, 0.1):
        P = 60 / bpm
        for ph in np.arange(0, P, 0.01):
            tt = np.arange(ph, T, P); idx = (tt * fps).astype(int); idx = idx[idx < len(flux)]
            s = flux[idx].mean()
            if s > best[0]: best = (s, bpm, ph)
    return best, T

hint = a.hint or a.bpm
(score, bpm, phase), T = analyse(a.inp, hint * (1 - a.span), hint * (1 + a.span))
print('found tempo %.1f BPM, first beat at %.2f s (score %.2f, track %.1f s)' % (bpm, phase, score, T))
if a.report: sys.exit(0)

P = 60 / a.bpm
ph2 = phase * bpm / a.bpm            # first beat position after the stretch (time scales by bpm/target)
trim = (ph2 - a.first) % P + a.skip_beats * P   # seconds to cut from the start so the first beat lands at --first
print('stretch x%.4f, trim %.3f s from the start' % (a.bpm / bpm, trim))
af = 'rubberband=tempo=%.5f:pitch=1:transients=crisp,atrim=start=%.4f,asetpts=PTS-STARTPTS,atrim=end=%.3f,afade=t=out:st=%.3f:d=%.2f' % (
    a.bpm / bpm, trim, a.length, max(0, a.length - a.fade), a.fade)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.inp, '-af', af, '-ar', '44100', '-b:a', '256k', a.out], check=True)
print('wrote', a.out)
