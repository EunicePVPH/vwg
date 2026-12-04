#!/usr/bin/env python3
"""Dance Spain 2027 promo reel: original music and effects, synthesised from scratch (numpy only, no samples).

120 BPM, so one beat = 0.5 s and one bar = 2 s. Every visual hit in web/reel.js lands on this grid.
Chords (one per bar): Am - G - F - E, the "Andalusian cadence" that flamenco is built on.
Output: audio.wav (stereo, 44.1 kHz). reel.sh then loudness-normalises it when encoding.
Usage: python3 audio.py out.wav
"""
import sys
import numpy as np

SR = 44100
DUR = 45.0
BEAT = 0.5
N = int(SR * DUR)
L = np.zeros(N)
R = np.zeros(N)
rng = np.random.default_rng(2027)


def add(t, x, gain=1.0, pan=0.0):
    i = int(round(t * SR))
    if i >= N or i < 0:
        return
    n = min(len(x), N - i)
    a = (pan + 1) * np.pi / 4
    L[i:i + n] += x[:n] * gain * np.cos(a)
    R[i:i + n] += x[:n] * gain * np.sin(a)


def env_exp(n, k):
    return np.exp(-np.arange(n) / SR * k)


def bandpass(x, lo, hi):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))


# ---------------------------------------------------------------- drums
def kick(amp=1.0, dur=0.42):
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = 46 + 120 * np.exp(-t * 30)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8.5)
    click = rng.standard_normal(n) * np.exp(-t * 350) * 0.18
    return amp * (body + click)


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


def hat(amp=1.0, dur=0.07):
    n = int(SR * dur)
    return amp * bandpass(rng.standard_normal(n), 6500, 16000) * env_exp(n, 70) * 0.8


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


def conga(amp=1.0, f0=190):
    n = int(SR * 0.22)
    t = np.arange(n) / SR
    return amp * (np.sin(2 * np.pi * (f0 + 40 * np.exp(-t * 30)) * t) * np.exp(-t * 18) + bandpass(rng.standard_normal(n), 800, 3000) * np.exp(-t * 90) * 0.25)


def snare(amp=1.0):
    n = int(SR * 0.28)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 28)
    nz = bandpass(rng.standard_normal(n), 1200, 9000) * np.exp(-t * 22)
    return amp * (0.5 * tone + 0.8 * nz)


# ---------------------------------------------------------------- tonal
def pluck(freq, dur=0.7, bright=0.5, amp=1.0):
    """Karplus-Strong string, resampled so the pitch is exact"""
    n = max(2, int(round(SR / freq)))
    buf = rng.uniform(-1, 1, n)
    for _ in range(2):
        buf = 0.5 * (buf + np.roll(buf, 1)) if bright < 0.5 else buf
    out, total = [], int(dur * SR * n / (SR / freq)) + n
    cur = buf.copy()
    while sum(len(o) for o in out) < total:
        out.append(cur.copy())
        cur = 0.996 * (bright * cur + (1 - bright) * 0.5 * (cur + np.roll(cur, -1)))
    y = np.concatenate(out)
    f_actual = SR / n
    idx = np.arange(int(dur * SR)) * (freq / f_actual)
    y = np.interp(idx, np.arange(len(y)), y)
    fade = np.minimum(1, np.arange(len(y)) / (0.004 * SR))
    tail = np.minimum(1, (len(y) - np.arange(len(y))) / (0.08 * SR))
    return amp * y * fade * tail * 0.55


def bass(freq, dur=0.45, amp=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    y = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 9)
    env = np.minimum(1, t / 0.006) * np.exp(-t * 4.2)
    return amp * y * env


def pad(freqs, dur, amp=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * f * t + i) + 0.4 * np.sin(2 * np.pi * f * 2.003 * t) for i, f in enumerate(freqs))
    env = np.minimum(1, t / 0.6) * np.minimum(1, (dur - t) / 0.5)
    return amp * y * env / len(freqs) * 0.5


def riser(dur, amp=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    nz = rng.standard_normal(n)
    out = np.zeros(n)
    # sweep a band-pass up by crossfading a few fixed bands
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
    crash = bandpass(rng.standard_normal(n), 2500, 15000) * np.exp(-t * 2.4) * 0.6
    return amp * (boom + crash)


# ---------------------------------------------------------------- arrangement
CHORDS = [  # Am, G, F, E (major, for the flamenco Phrygian-dominant colour)
    dict(root=55.00, notes=[220.00, 261.63, 329.63, 440.00]),
    dict(root=49.00, notes=[196.00, 246.94, 293.66, 392.00]),
    dict(root=43.65, notes=[174.61, 220.00, 261.63, 349.23]),
    dict(root=41.20, notes=[164.81, 207.65, 246.94, 329.63]),
]
ARP = [0, 1, 2, 3, 2, 1, 2, 3]


def bar_chord(t):
    return CHORDS[int(t // (4 * BEAT)) % 4]


def between(t, a, b):
    return a - 1e-6 <= t < b - 1e-6


beats = np.arange(0, DUR, BEAT)

# --- guitar arpeggio (eighth notes) with a strum on the first beat of each bar
for t in np.arange(1.0, 45.0, BEAT / 2):
    if between(t, 12, 14) and (t - 12) % 2 > 1.0 and t < 13.0:
        pass
    if between(t, 26, 30):  # spotlight: sparse, every beat
        if abs((t / BEAT) % 1) > 1e-6:
            continue
    ch = bar_chord(t)
    k = int(round((t % (4 * BEAT)) / (BEAT / 2))) % 8
    f = ch['notes'][ARP[k]]
    amp = 0.55 if k % 2 == 0 else 0.4
    if k == 0:
        amp = 0.8
    add(t, pluck(f, 0.7, 0.45, amp), gain=0.5, pan=-0.25 + 0.5 * (k % 3) / 2)
for bar in range(0, 23):  # rasgueado strum on the bar line
    t0 = bar * 4 * BEAT
    if t0 < 1.9 or between(t0, 26, 30):
        continue
    ch = CHORDS[bar % 4]
    for j, f in enumerate([ch['notes'][0] / 2, ch['notes'][0], ch['notes'][1], ch['notes'][2], ch['notes'][3]]):
        add(t0 + j * 0.018, pluck(f, 0.5, 0.5, 0.6), gain=0.42, pan=-0.35 + 0.15 * j)

# --- pad under the lyrical and spotlight moments
add(17.0, pad(CHORDS[1]['notes'][:3], 1.2, 0.9), gain=0.35)
add(26.0, pad(CHORDS[2]['notes'][:3], 2.0, 0.9), gain=0.4)
add(28.0, pad(CHORDS[0]['notes'][:3], 2.0, 0.9), gain=0.4)

# --- kick
for t in beats:
    if between(t, 0, 4):
        add(t, kick(0.95), gain=0.8)          # every word slam in the hook lands on a kick
    elif between(t, 4, 12):
        add(t, kick(1.0), gain=0.8)
    elif between(t, 12, 14):
        if abs(t - 12) < 1e-6 or abs(t - 13) < 1e-6 or abs(t - 13.5) < 1e-6:
            add(t, kick(1.0), gain=0.85)
    elif between(t, 14, 15):
        pass  # flamenco: stamps instead
    elif between(t, 15, 16):
        if abs(t - 15) < 1e-6:
            add(t, kick(1.0), gain=0.85)
    elif between(t, 16, 18):
        if abs(t - 16) < 1e-6:
            add(t, kick(0.9), gain=0.8)
    elif between(t, 18, 26):
        add(t, kick(1.0), gain=0.8)
    elif between(t, 26, 30):
        if (t / BEAT) % 2 == 0:
            add(t, kick(1.0), gain=0.85)
    elif between(t, 30, 33.5):
        add(t, kick(1.0), gain=0.85)
    elif between(t, 33.5, 34.0):
        pass
    else:
        add(t, kick(1.05), gain=0.9)
add(15.75, kick(0.8), gain=0.7)       # hip hop syncopated kick
add(15.25, kick(0.7), gain=0.6)

# --- palmas (claps) on beats 2 and 4, plus an off-beat "and" for drive
for bar in range(0, 23):
    t0 = bar * 4 * BEAT
    for b_, g in ((1, 1.0), (3, 1.0)):
        t = t0 + b_ * BEAT
        if between(t, 12, 14) or between(t, 14, 18) or between(t, 26, 28):
            continue
        add(t, palma(1.0), gain=0.55 * g, pan=0.1)
    if between(t0, 4, 12) or between(t0, 18, 26) or between(t0, 30, 45):
        add(t0 + 3.5 * BEAT, palma(0.7), gain=0.35, pan=-0.2)
add(13.0, palma(1.0), gain=0.7)
add(13.5, palma(1.0), gain=0.7)
add(15.5, snare(1.0), gain=0.6)       # hip hop backbeat
add(15.5, palma(1.0), gain=0.5)

# --- hats and castanets
for t in np.arange(8, 45, BEAT / 2):
    if between(t, 12, 18) or between(t, 26, 30):
        continue
    off = abs(((t / BEAT) % 1) - 0.5) < 1e-6
    add(t, hat(1.0 if off else 0.5), gain=0.3 if off else 0.17, pan=0.3)
for t in np.arange(4, 45, BEAT / 4):
    if between(t, 12, 18) or between(t, 26, 30):
        continue
    if abs(((t / BEAT) % 1) - 0.75) < 1e-6:
        add(t, castanet(0.8), gain=0.22, pan=-0.4)

# --- the four style moments
for t in (14.0, 14.25, 14.5):                      # FLAMENCO: three stamps
    add(t, stomp(1.0), gain=0.9)
add(14.75, stomp(0.6), gain=0.5)
for i in range(6):                                  # castanet roll into hip hop
    add(14.5 + 0.04 * i * 3, castanet(0.8), gain=0.3, pan=-0.3)
for t in (16.0, 16.375, 16.75):                     # LATIN: clave + congas
    add(t, clave(1.0), gain=0.55, pan=0.3)
for t, f0 in ((16.25, 190), (16.5, 230), (16.625, 190), (16.875, 230)):
    add(t, conga(1.0, f0), gain=0.55, pan=-0.3)
for t in np.arange(15.0, 16.0, BEAT / 2):           # HIP HOP: hats
    add(t, hat(0.8), gain=0.25, pan=0.3)

# --- bass
for t in beats:
    ch = bar_chord(t)
    root = ch['root']
    if between(t, 4, 12) or between(t, 18, 26) or between(t, 30, 33.5) or between(t, 34, 43.8):
        add(t, bass(root, 0.42, 1.0), gain=0.5)
        add(t + BEAT / 2, bass(root * 2 if int(t / BEAT) % 2 else root, 0.25, 0.7), gain=0.32)
    elif between(t, 26, 30) and (t / BEAT) % 2 == 0:
        add(t, bass(root, 0.9, 1.0), gain=0.5)
    elif between(t, 0, 4) and (t / BEAT) % 2 == 0 and t >= 2:
        add(t, bass(root, 0.8, 1.0), gain=0.4)
    elif between(t, 12, 18) and (t / BEAT) % 2 == 0:
        add(t, bass(root, 0.8, 1.0), gain=0.35)

# --- transitions: whooshes into each cut, risers, and the drop
for t in (4, 8, 12, 14, 18, 22, 26, 30):
    add(t - 0.25, whoosh(0.28, 1.0, True), gain=0.25)
for t in (15, 16, 17):
    add(t - 0.12, whoosh(0.14, 1.0, True), gain=0.16)
add(24.0 - 0.1, whoosh(0.7, 1.0, False), gain=0.22)  # curtains open
add(28.5, riser(1.5, 1.0), gain=0.42)
for i, t in enumerate(np.arange(29.0, 30.0, 0.125)):   # snare roll into the payment moment
    add(t, snare(0.5 + 0.1 * i), gain=0.28)
add(32.0, riser(1.95, 1.0), gain=0.6)
add(33.75, whoosh(0.25, 1.0, True), gain=0.3)
add(34.0, impact(1.0), gain=0.8)                    # the drop: the call to action lands
add(34.0, kick(1.2), gain=0.9)
add(34.0, palma(1.0), gain=0.6)

# --- simple stereo echo for space
def echo(buf, delay, fb, mix):
    d = int(delay * SR)
    out = buf.copy()
    out[d:] += mix * buf[:-d]
    out[2 * d:] += mix * fb * buf[:-2 * d]
    return out

L[:] = echo(L, 0.375, 0.5, 0.18)
R[:] = echo(R, 0.5, 0.5, 0.18)

# --- master: gentle soft clip, fade the last 1.2 s, normalise peak
for ch in (L, R):
    f_out = np.clip((DUR - np.arange(N) / SR) / 1.2, 0, 1)
    ch *= f_out
peak = max(np.max(np.abs(L)), np.max(np.abs(R)))
L /= peak
R /= peak
L[:] = np.tanh(1.5 * L) / np.tanh(1.5)
R[:] = np.tanh(1.5 * R) / np.tanh(1.5)
stereo = np.stack([L, R], axis=1) * 0.9
pcm = (stereo * 32767).astype('<i2')

out = sys.argv[1] if len(sys.argv) > 1 else 'audio.wav'
import wave
with wave.open(out, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print('wrote', out, round(N / SR, 2), 's')
