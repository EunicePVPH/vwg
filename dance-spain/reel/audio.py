#!/usr/bin/env python3
"""Dance Spain 2027 promo reel: original music and effects, synthesised from scratch (numpy only, no samples).

Style: Latin dance-party. Four-on-the-floor kick, palmas and snare on 2 and 4, shakers, congas, cowbell,
a punchy bass, bright brass stabs and a brass hook. No piano, no keys, no pads.

120 BPM, so one beat = 0.5 s and one bar = 2 s. Every visual hit in web/reel.js lands on this grid.
Chords (one per bar): Am - F - C - G in the groove sections, C - G - Am - F in the finale.
Output: audio.wav (stereo, 44.1 kHz). reel.sh then loudness-normalises it when encoding.
Usage: python3 audio.py out.wav
"""
import sys
import wave
from functools import lru_cache

import numpy as np

SR = 44100
DUR = 45.0
BEAT = 0.5
EIGHTH = BEAT / 2
N = int(SR * DUR)
rng = np.random.default_rng(2027)

LAYERS = {k: (np.zeros(N), np.zeros(N)) for k in ('kick', 'drums', 'bass', 'tonal', 'fx')}
KICKS = []  # kick times, used to duck the bass and brass so the kick punches through


def add(layer, t, x, gain=1.0, pan=0.0):
    i = int(round(t * SR))
    if i >= N or i < 0:
        return
    n = min(len(x), N - i)
    a = (pan + 1) * np.pi / 4
    L, R = LAYERS[layer]
    L[i:i + n] += x[:n] * gain * np.cos(a)
    R[i:i + n] += x[:n] * gain * np.sin(a)


def env_exp(n, k):
    return np.exp(-np.arange(n) / SR * k)


def bandpass(x, lo, hi):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def between(t, a, b):
    return a - 1e-6 <= t < b - 1e-6


# ---------------------------------------------------------------- drums and percussion
def kick(amp=1.0, dur=0.42):
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = 48 + 150 * np.exp(-t * 34)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8.5)
    click = rng.standard_normal(n) * np.exp(-t * 380) * 0.2
    return amp * np.tanh(1.4 * (body + click)) / np.tanh(1.4)


def palma(amp=1.0):
    """flamenco hand clap: three tiny noise bursts, band-limited"""
    n = int(SR * 0.22)
    out = np.zeros(n)
    for off, g in ((0.0, 1.0), (0.011, 0.8), (0.023, 0.6)):
        i = int(off * SR)
        m = n - i
        burst = bandpass(rng.standard_normal(m), 900, 4800) * np.exp(-np.arange(m) / SR * 38)
        out[i:] += burst * g
    return amp * out / (np.max(np.abs(out)) + 1e-9) * 0.9


def snare(amp=1.0):
    n = int(SR * 0.28)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 28)
    nz = bandpass(rng.standard_normal(n), 1200, 9000) * np.exp(-t * 22)
    return amp * (0.5 * tone + 0.8 * nz)


def hat(amp=1.0, dur=0.07):
    n = int(SR * dur)
    return amp * bandpass(rng.standard_normal(n), 6500, 16000) * env_exp(n, 70) * 0.8


def open_hat(amp=1.0):
    n = int(SR * 0.2)
    t = np.arange(n) / SR
    return amp * bandpass(rng.standard_normal(n), 6000, 16000) * np.exp(-t * 17) * np.minimum(1, t / 0.003) * 0.7


def shaker(amp=1.0):
    n = int(SR * 0.09)
    t = np.arange(n) / SR
    return amp * bandpass(rng.standard_normal(n), 4500, 14000) * np.minimum(1, t / 0.009) * np.exp(-t * 42) * 0.9


def castanet(amp=1.0):
    n = int(SR * 0.09)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * 2900 * t) * np.exp(-t * 85) + 0.6 * np.sin(2 * np.pi * 4300 * t) * np.exp(-t * 120)
    return amp * (tone * 0.6 + bandpass(rng.standard_normal(n), 3000, 9000) * np.exp(-t * 110) * 0.5)


def stomp(amp=1.0):
    """zapateado foot stamp: wooden thump"""
    n = int(SR * 0.2)
    t = np.arange(n) / SR
    thump = np.sin(2 * np.pi * (95 + 60 * np.exp(-t * 40)) * t) * np.exp(-t * 20)
    knock = bandpass(rng.standard_normal(n), 500, 2800) * np.exp(-t * 60) * 0.7
    return amp * (thump * 1.1 + knock)


def clave(amp=1.0):
    n = int(SR * 0.12)
    t = np.arange(n) / SR
    return amp * np.sin(2 * np.pi * 2450 * t) * np.exp(-t * 55) * 0.7


def conga(amp=1.0, f0=190, slap=0.25):
    n = int(SR * 0.24)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * (f0 + 40 * np.exp(-t * 30)) * t) * np.exp(-t * 16)
    skin = bandpass(rng.standard_normal(n), 800, 3500) * np.exp(-t * 90) * slap
    return amp * (tone + skin)


def cowbell(amp=1.0):
    n = int(SR * 0.3)
    t = np.arange(n) / SR
    sq = lambda f: np.sign(np.sin(2 * np.pi * f * t))
    y = bandpass(0.6 * sq(562) + 0.6 * sq(845), 450, 4200)
    e = 0.65 * np.exp(-t * 34) + 0.35 * np.exp(-t * 9)
    return amp * y * e * np.minimum(1, t / 0.0015) * 0.8


def crash(amp=1.0, dur=1.8):
    n = int(SR * dur)
    t = np.arange(n) / SR
    return amp * bandpass(rng.standard_normal(n), 3000, 16000) * np.exp(-t * 3.0) * np.minimum(1, t / 0.002) * 0.7


def whistle(f0=2500, f1=2900, dur=0.3, trill=28, amp=1.0):
    """samba party whistle: a sine with a fast trill and a little breath"""
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = np.linspace(f0, f1, n) * (1 + 0.018 * np.sin(2 * np.pi * trill * t))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.25 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    breath = bandpass(rng.standard_normal(n), 2000, 6000) * 0.12
    e = np.minimum(1, t / 0.012) * np.minimum(1, (dur - t) / 0.03)
    return amp * (y + breath) * e * 0.5


# ---------------------------------------------------------------- tonal: bass and brass
def bass(freq, dur=0.3, amp=1.0):
    """punchy plucked synth bass: bright harmonics that fade quickly plus a solid low sine"""
    n = int(SR * dur)
    t = np.arange(n) / SR
    y = 1.0 * np.sin(2 * np.pi * freq * t)
    for k in range(2, 9):
        y += (0.9 / k) * np.exp(-t * (7 + 4 * k)) * np.sin(2 * np.pi * k * freq * t)
    env = np.minimum(1, t / 0.004) * np.exp(-t * 2.6) * np.minimum(1, (n - np.arange(n)) / (0.02 * SR))
    return amp * y * env * 0.7


@lru_cache(maxsize=None)
def horn(freq, dur=0.18, attack=0.012, decay=3.0, vib=0.0):
    """synth brass: three slightly detuned saw-like voices, a bright 'blat' at the start, then mellower"""
    n = int(SR * (dur + 0.05))
    t = np.arange(n) / SR
    y = np.zeros(n)
    for det in (-0.004, 0.0, 0.004):
        f = freq * (1 + det)
        inst = f * (1 + vib * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.25))
        ph = 2 * np.pi * np.cumsum(inst) / SR
        K = max(1, min(14, int(15000 / f)))
        for k in range(1, K + 1):
            w = 1.0 / k ** 0.85
            if k >= 3:
                w *= 0.45 + 0.55 * np.exp(-t * 12)
            y += w * np.sin(k * ph + 0.7 * k)
    env = np.minimum(1, t / attack) * np.where(t < dur, 1.0, np.exp(-(t - dur) * 80)) * np.exp(-t * decay)
    return y * env / 3.0 * 0.5


def riser(dur, amp=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    nz = rng.standard_normal(n)
    out = np.zeros(n)
    for lo, hi, a, b in ((300, 900, 0.0, 0.45), (900, 3000, 0.25, 0.8), (3000, 9000, 0.55, 1.0), (7000, 16000, 0.75, 1.0)):
        e = np.clip((t / dur - a) / max(1e-6, (b - a)), 0, 1) ** 2
        out += bandpass(nz, lo, hi) * e
    tone = np.sin(2 * np.pi * np.cumsum(120 * (2 ** (3 * t / dur))) / SR) * 0.25 * (t / dur) ** 2
    return amp * (out / (np.max(np.abs(out)) + 1e-9) * 0.7 + tone) * (t / dur) ** 1.4


def whoosh(dur=0.3, amp=1.0, up=True):
    n = int(SR * dur)
    t = np.arange(n) / SR
    x = bandpass(rng.standard_normal(n), 400, 7000)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    if not up:
        e = e[::-1]
    return amp * x / (np.max(np.abs(x)) + 1e-9) * e * 0.6


def impact(amp=1.0):
    n = int(SR * 2.2)
    t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * (38 + 90 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    return amp * (boom + 0.6 * bandpass(rng.standard_normal(n), 2500, 15000) * np.exp(-t * 2.4))


# ---------------------------------------------------------------- harmony
AM = dict(root=55.00, tri=[midi(64), midi(69), midi(72)])    # A minor: E4 A4 C5
F_ = dict(root=43.65, tri=[midi(65), midi(69), midi(72)])    # F      : F4 A4 C5
C_ = dict(root=65.41, tri=[midi(64), midi(67), midi(72)])    # C      : E4 G4 C5
G_ = dict(root=49.00, tri=[midi(62), midi(67), midi(71)])    # G      : D4 G4 B4

SECTIONS = [  # (start, end, chords: one every 2 s)
    (0, 4, [AM, F_]), (4, 12, [AM, F_, C_, G_]), (12, 18, [AM]), (18, 26, [AM, F_, C_, G_]),
    (26, 28, [F_]), (28, 30, [G_]), (30, 32, [AM]), (32, 34, [F_]),
    (34, 42, [C_, G_, AM, F_]), (42, 45, [C_, G_]),
]


def chord_at(t):
    for a, b, ch in SECTIONS:
        if between(t, a, b):
            return ch[int((t - a) // 2) % len(ch)]
    return SECTIONS[-1][2][0]


def stab(t, ch, dur=0.16, gain=1.0, pan=0.2):
    for f in ch['tri']:
        add('tonal', t, horn(float(f), dur), gain=gain * 0.30, pan=pan)
    add('tonal', t, horn(float(ch['root'] * 4), dur), gain=gain * 0.30, pan=pan)


# the brass hook: one bar per chord, positions in eighth notes (1 eighth = 0.25 s), (position, midi, length)
RIFF = [
    [(0, 76, 1), (1, 76, 1), (3, 79, 1), (4, 81, 2), (7, 79, 1)],        # Am: E E G A G
    [(0, 77, 1), (1, 77, 1), (3, 81, 1), (4, 79, 2), (7, 77, 1)],        # F : F F A G F
    [(0, 76, 1), (1, 76, 1), (3, 79, 1), (4, 84, 2), (7, 79, 1)],        # C : E E G C G
    [(0, 74, 1), (1, 74, 1), (3, 79, 1), (4, 79, 1), (5, 76, 1), (6, 74, 2)],  # G : D D G G E D
]


def play_riff(t0, bars, gain=1.0):
    for b in range(bars):
        for pos, m, ln in RIFF[b % 4]:
            t = t0 + b * 2 * BEAT * 2 + pos * EIGHTH
            d = ln * EIGHTH - 0.03
            f = float(midi(m))
            add('tonal', t, horn(f, d, 0.015, 1.4, 0.007 if ln >= 2 else 0.0), gain=gain * 0.55, pan=0.0)
            add('tonal', t, horn(f * 2, d, 0.015, 2.0, 0.0), gain=gain * 0.14, pan=0.1)


# ---------------------------------------------------------------- arrangement
GROOVE = [(4, 12), (18, 26), (30, 45)]


def in_groove(t):
    return any(between(t, a, b) for a, b in GROOVE)


beats = np.arange(0, DUR, BEAT)

# --- kick (every beat; sparse in the style-demo and spotlight moments so the visuals can breathe)
def K(t, amp, gain):
    add('kick', t, kick(amp), gain=gain)
    KICKS.append(t)


for t in beats:
    if between(t, 0, 12):
        K(t, 1.0, 0.85)
    elif between(t, 12, 14):
        if abs(t - 12) < 1e-6 or abs(t - 13) < 1e-6 or abs(t - 13.5) < 1e-6:
            K(t, 1.0, 0.9)
    elif between(t, 14, 15):
        pass                                           # flamenco: stamps instead
    elif between(t, 15, 16):
        if abs(t - 15) < 1e-6:
            K(t, 1.0, 0.9)
    elif between(t, 16, 18):
        if abs(t - 16) < 1e-6:
            K(t, 0.9, 0.85)
    elif between(t, 18, 26):
        K(t, 1.0, 0.85)
    elif between(t, 26, 30):
        if (t / BEAT) % 2 == 0:
            K(t, 1.0, 0.9)
    elif between(t, 30, 33.5):
        K(t, 1.0, 0.9)
    elif between(t, 33.5, 34.0):
        pass
    else:
        K(t, 1.05, 0.95)
K(15.75, 0.8, 0.75)       # hip hop syncopated kicks
K(15.25, 0.7, 0.65)

# --- claps (palmas) and snare on beats 2 and 4, plus a little push on the "and" of 4
for bar in range(0, 23):
    t0 = bar * 4 * BEAT
    for b_ in (1, 3):
        t = t0 + b_ * BEAT
        if between(t, 12, 18) or between(t, 26, 28):
            continue
        add('drums', t, palma(1.0), gain=0.55, pan=0.1)
        if in_groove(t):
            add('drums', t, snare(1.0), gain=0.34, pan=0.0)
        if between(t, 28, 30):
            pass
    if in_groove(t0 + 3.5 * BEAT) or between(t0, 0, 4) and t0 >= 2:
        add('drums', t0 + 3.5 * BEAT, palma(0.7), gain=0.33, pan=-0.2)
add('drums', 13.0, palma(1.0), gain=0.7)
add('drums', 13.5, palma(1.0), gain=0.7)
add('drums', 15.5, snare(1.0), gain=0.65)             # hip hop backbeat
add('drums', 15.5, palma(1.0), gain=0.5)

# --- shakers (sixteenths with an accent on the off-beat) keep everything moving
for t in np.arange(2, 45, EIGHTH / 2):
    if between(t, 12, 18):
        continue
    if between(t, 26, 28):                              # spotlight: just eighths
        if abs(((t / EIGHTH) % 1)) > 1e-6 and abs(((t / EIGHTH) % 1) - 1) > 1e-6:
            continue
    k16 = int(round((t % BEAT) / (EIGHTH / 2)))
    acc = (0.55, 0.3, 1.0, 0.36)[k16]
    if between(t, 2, 4):
        if k16 % 2:
            continue
    add('drums', t, shaker(acc), gain=0.26, pan=0.28 if k16 % 2 else 0.12)

# --- open hats on the off-beat (house drive) and tight hats in the hip hop moment
for t in np.arange(8, 45, BEAT):
    if between(t, 12, 18) or between(t, 26, 30):
        continue
    add('drums', t + EIGHTH, open_hat(1.0), gain=0.17, pan=0.3)
for t in np.arange(15.0, 16.0, EIGHTH):
    add('drums', t, hat(0.8), gain=0.25, pan=0.3)
for t in np.arange(4, 45, BEAT / 4):                    # castanets add the Spanish sparkle
    if between(t, 12, 18) or between(t, 26, 30):
        continue
    if abs(((t / BEAT) % 1) - 0.75) < 1e-6:
        add('drums', t, castanet(0.8), gain=0.2, pan=-0.4)

# --- congas (tumbao) in the groove sections
TUMBAO = {2: (260, 0.9, 0.5), 3: (215, 0.7, 0.25), 5: (160, 0.6, 0.2), 6: (260, 0.95, 0.5), 7: (215, 0.7, 0.25)}
for bar in range(0, 23):
    t0 = bar * 4 * BEAT
    if not in_groove(t0 + 0.01):
        continue
    for pos, (f0, g, slap) in TUMBAO.items():
        add('drums', t0 + pos * EIGHTH, conga(1.0, f0, slap), gain=0.3 * g, pan=-0.35)

# --- cowbell: the mambo bell pattern in the second groove and the finale
BELL = (0, 2, 3, 4, 6)
for bar in range(0, 23):
    t0 = bar * 4 * BEAT
    if not (between(t0, 18, 26) or between(t0, 30, 45)):
        continue
    for pos in BELL:
        add('drums', t0 + pos * EIGHTH, cowbell(1.0), gain=0.21 if pos in (0, 4) else 0.15, pan=0.4)

# --- the four style moments
for t in (14.0, 14.25, 14.5):                      # FLAMENCO: three stamps
    add('drums', t, stomp(1.0), gain=0.95)
add('drums', 14.75, stomp(0.6), gain=0.5)
for i in range(6):                                  # castanet roll into hip hop
    add('drums', 14.5 + 0.04 * i * 3, castanet(0.8), gain=0.32, pan=-0.3)
for t in (16.0, 16.375, 16.75):                     # LATIN: clave + congas + bell
    add('drums', t, clave(1.0), gain=0.55, pan=0.3)
for t, f0 in ((16.25, 190), (16.5, 230), (16.625, 190), (16.875, 230), (17.25, 260), (17.5, 215), (17.75, 260)):
    add('drums', t, conga(1.0, f0), gain=0.5, pan=-0.3)
for t in (16.0, 16.5, 17.0, 17.5):
    add('drums', t, cowbell(1.0), gain=0.17, pan=0.4)
for t in np.arange(16.0, 18.0, EIGHTH / 2):
    add('drums', t, shaker(0.7), gain=0.2, pan=0.25)

# --- fills into the section changes
for t0 in (7.5, 21.5, 25.5, 11.5):
    for i, f0 in enumerate((170, 195, 225, 255)):
        add('drums', t0 + i * EIGHTH / 2, conga(1.0, f0, 0.3), gain=0.45, pan=-0.2)
for i, t in enumerate(np.arange(3.0, 4.0, EIGHTH / 2)):  # snare build into the title
    add('drums', t, snare(0.4 + 0.08 * i), gain=0.26)
for i, t in enumerate(np.arange(29.0, 30.0, 0.125)):     # snare roll into the payment moment
    add('drums', t, snare(0.5 + 0.1 * i), gain=0.3)
for i, t in enumerate(np.arange(33.0, 34.0, 0.0625)):    # faster roll into the drop
    add('drums', t, snare(0.35 + 0.04 * i), gain=0.27)

# --- bass: a syncopated tumbao line (root, octave jump, fifth)
for bar in range(0, 23):
    t0 = bar * 4 * BEAT
    ch = chord_at(t0 + 0.01)
    r = ch['root']
    if between(t0, 4, 12) or between(t0, 18, 26) or between(t0, 30, 45):
        add('bass', t0 + 0 * EIGHTH, bass(r, 0.5), gain=0.62)
        add('bass', t0 + 3 * EIGHTH, bass(r * 2, 0.22), gain=0.45)
        add('bass', t0 + 5 * EIGHTH, bass(r * 1.5, 0.2), gain=0.4)
        add('bass', t0 + 6 * EIGHTH, bass(r, 0.3), gain=0.5)
    elif between(t0, 26, 30):
        add('bass', t0, bass(r, 0.9), gain=0.6)
        add('bass', t0 + BEAT * 2, bass(r, 0.9), gain=0.6)
    elif between(t0, 12, 18) and bar % 2 == 0:
        add('bass', t0, bass(r, 0.8), gain=0.5)
    elif between(t0, 2, 4):
        add('bass', t0, bass(r, 0.8), gain=0.5)

# --- brass: stabs on the 3+3+2 pattern, a big hit on every key moment, and the hook
STAB_POS = (0, 3, 6)
for bar in range(0, 23):
    t0 = bar * 4 * BEAT
    if between(t0, 4, 12) or between(t0, 18, 26):
        for pos in STAB_POS:
            ch = chord_at(t0 + pos * EIGHTH)
            stab(t0 + pos * EIGHTH, ch, 0.15, 0.55 if pos else 0.8)
    elif between(t0, 38, 45):
        for pos in STAB_POS:
            ch = chord_at(t0 + pos * EIGHTH)
            stab(t0 + pos * EIGHTH, ch, 0.15, 0.55 if pos else 0.8)
play_riff(4.0, 4, 0.9)                                # the title and the dates land with the hook
play_riff(18.0, 4, 0.9)
play_riff(38.0, 3, 1.0)                               # the hook returns for the closing screen
# the hook line: stabs land on the words ("READY / TO DANCE / ACROSS / SOUTHERN")
for t in (0.0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5):
    stab(t, chord_at(t), 0.12, 0.45 if t % 1 else 0.75)
# find your rhythm
for t in (12.0, 13.0, 13.5):
    stab(t, AM, 0.2, 0.9)
for t in (14.0, 14.25, 14.5):                         # flamenco: horn hits answer the stamps
    stab(t, AM, 0.08, 0.5)
# lyrical: a smooth, singing horn line
for t, m, d in ((17.0, 69, 0.45), (17.5, 72, 0.45)):
    add('tonal', t, horn(float(midi(m)), d, 0.06, 1.2, 0.009), gain=0.4)
# spotlight: sparse stabs, then the build
for t in (26.0, 27.0, 28.0, 28.5):
    stab(t, chord_at(t), 0.2, 0.7)
for t, g in ((29.0, 0.6), (29.5, 0.8), (29.75, 0.95)):
    stab(t, G_, 0.12, g)
# payment plans: hits on PAYMENT / PLANS / AVAILABLE, then the chip
for t in (30.0, 30.5, 31.0, 32.0):
    stab(t, chord_at(t), 0.2, 1.0 if t == 30.0 else 0.8)
for t in (33.0, 33.5, 33.75):
    stab(t, F_, 0.12, 0.7)
# the drop: a full hit, then a hit on every beat so "DANCE" pulses in time
stab(34.0, C_, 0.5, 1.2)
for t in np.arange(34.5, 38.0, BEAT):
    stab(t, chord_at(t), 0.2, 0.85)

# --- ear candy: whistles, crashes and whooshes into each cut
add('fx', 33.0, whistle(2500, 3000, 0.4), gain=0.3, pan=0.3)
add('fx', 33.5, whistle(2800, 3100, 0.12), gain=0.26, pan=0.3)
add('fx', 33.625, whistle(2800, 3100, 0.12), gain=0.26, pan=0.3)
add('fx', 21.5, whistle(2700, 3000, 0.12), gain=0.2, pan=-0.3)
add('fx', 21.75, whistle(2700, 3000, 0.12), gain=0.2, pan=-0.3)
for t in (4, 8, 12, 18, 22, 30):
    add('fx', t, crash(1.0), gain=0.22)
for t in (4, 8, 12, 14, 18, 22, 26, 30):
    add('fx', t - 0.25, whoosh(0.28, 1.0, True), gain=0.25)
for t in (15, 16, 17):
    add('fx', t - 0.12, whoosh(0.14, 1.0, True), gain=0.16)
add('fx', 24.0 - 0.1, whoosh(0.7, 1.0, False), gain=0.22)  # curtains open
add('fx', 28.5, riser(1.5, 1.0), gain=0.42)
add('fx', 32.0, riser(1.95, 1.0), gain=0.6)
add('fx', 33.75, whoosh(0.25, 1.0, True), gain=0.3)
add('fx', 34.0, impact(1.0), gain=0.8)                     # the drop: the call to action lands
add('drums', 34.0, palma(1.0), gain=0.6)
add('fx', 34.0, crash(1.0, 2.2), gain=0.3)

# ---------------------------------------------------------------- mix
# duck the bass and brass for a moment on every kick so the kick punches through and the groove "pumps"
tt = np.arange(N) / SR
duck_bass = np.ones(N)
duck_tonal = np.ones(N)
m = int(0.28 * SR)
shape = np.exp(-np.arange(m) / SR * 22)
for k in KICKS:
    i = int(round(k * SR))
    if i >= N:
        continue
    j = min(m, N - i)
    duck_bass[i:i + j] *= 1 - 0.7 * shape[:j]
    duck_tonal[i:i + j] *= 1 - 0.25 * shape[:j]

L = np.zeros(N)
R = np.zeros(N)
mix = {'kick': (0.55, None), 'drums': (1.5, None), 'bass': (0.5, duck_bass), 'tonal': (1.9, duck_tonal), 'fx': (1.1, None)}
for name, (g, duck) in mix.items():
    l, r = LAYERS[name]
    if duck is not None:
        l = l * duck
        r = r * duck
    L += l * g
    R += r * g


def echo(buf, delay, fb, mix_):
    d = int(delay * SR)
    out = buf.copy()
    out[d:] += mix_ * buf[:-d]
    out[2 * d:] += mix_ * fb * buf[:-2 * d]
    return out


L = echo(L, 0.375, 0.5, 0.13)
R = echo(R, 0.5, 0.5, 0.13)

f_out = np.clip((DUR - tt) / 1.2, 0, 1)
L *= f_out
R *= f_out
peak = max(np.max(np.abs(L)), np.max(np.abs(R)))
L /= peak
R /= peak
L = np.tanh(1.6 * L) / np.tanh(1.6)
R = np.tanh(1.6 * R) / np.tanh(1.6)
stereo = np.stack([L, R], axis=1) * 0.9
pcm = (stereo * 32767).astype('<i2')

out = sys.argv[1] if len(sys.argv) > 1 else 'audio.wav'
with wave.open(out, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print('wrote', out, round(N / SR, 2), 's')
