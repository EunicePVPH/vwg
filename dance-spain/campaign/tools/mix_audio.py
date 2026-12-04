#!/usr/bin/env python3
"""Mix one reel's sound.
usage: mix_audio.py reels/v2.json out/work/v2
Writes <prefix>-mix.wav (voice + music, ducked, -14 LUFS), <prefix>-nomusic.wav (voice only, or silence for V1)
and <prefix>-vo.wav (the voiceover alone, levelled). V1 has no voiceover: music only.
Music sits under the voice: a side-chain compressor turns the music down about 9-12 dB whenever the voice speaks
and lets it swell back in the pauses. Loudness is set in two passes (measure, then apply) so it does not pump."""
import json, subprocess, sys, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
reel = json.load(open(sys.argv[1])); prefix = sys.argv[2]
dur = reel["duration"]


def ff(*args):
    r = subprocess.run(["ffmpeg", "-y", "-v", "error", *args], capture_output=True, text=True)
    if r.returncode: sys.exit(r.stderr)


def loudnorm_two_pass(src, dst, I, TP=-2.0, LRA=9):
    r = subprocess.run(["ffmpeg", "-y", "-hide_banner", "-i", src, "-af", f"loudnorm=I={I}:TP={TP}:LRA={LRA}:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
    m = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S).group(0))
    f = (f"loudnorm=I={I}:TP={TP}:LRA={LRA}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
         f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    ff("-i", src, "-af", f + ",aresample=48000", "-ar", "48000", "-ac", "2", dst)
    return m


mus = os.path.join(ROOT, reel["music"]["file"])
fade = reel["music"].get("fadeOut", 0.5)
# music: trim to the reel length, fade the end
ff("-i", mus, "-af", f"aresample=48000,apad=whole_dur={dur},atrim=0:{dur},afade=t=out:st={dur - fade}:d={fade}", "-ac", "2", prefix + "-music-raw.wav")
if "voice" not in reel:
    m = loudnorm_two_pass(prefix + "-music-raw.wav", prefix + "-mix.wav", -14)
    ff("-f", "lavfi", "-i", f"anullsrc=r=48000:cl=stereo", "-t", str(dur), prefix + "-nomusic.wav")
    print("V1 music-only mix: input %.1f LUFS -> -14 LUFS" % float(m["input_i"]))
    sys.exit(0)

vo = os.path.join(ROOT, reel["voice"]["file"])
# voice: mono -> stereo, level to -16 LUFS, pad with silence to the reel length
ff("-i", vo, "-af", "aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=120:makeup=2,apad=whole_dur=%s" % dur, "-ac", "2", "-t", str(dur), prefix + "-vo-raw.wav")
loudnorm_two_pass(prefix + "-vo-raw.wav", prefix + "-vo.wav", -16, -2.0, 7)
# music level before ducking: -17 LUFS (the pauses between lines)
loudnorm_two_pass(prefix + "-music-raw.wav", prefix + "-music-lvl.wav", -17, -2.0, 11)
duck = reel["music"].get("duckDb", -12)
# ratio chosen so that a normal speech peak pulls the music down by about |duckDb| dB
ratio = 3.5 if duck > -13 else (4.5 if duck > -15 else 6)
ff("-i", prefix + "-music-lvl.wav", "-i", prefix + "-vo.wav",
   "-filter_complex",
   f"[1:a]asplit=2[vsc][vmix];[0:a][vsc]sidechaincompress=threshold=0.02:ratio={ratio}:attack=12:release=400:makeup=1[duck];"
   "[duck][vmix]amix=inputs=2:normalize=0:duration=first[m]", "-map", "[m]", "-ac", "2", prefix + "-premix.wav")
m = loudnorm_two_pass(prefix + "-premix.wav", prefix + "-mix.wav", -14, -2.0, 9)
# music-free: the voice alone at -16 LUFS
ff("-i", prefix + "-vo.wav", "-af", "aresample=48000", prefix + "-nomusic.wav")
print("mix input %.1f LUFS -> -14 LUFS (premix TP %.1f)" % (float(m["input_i"]), float(m["input_tp"])))
