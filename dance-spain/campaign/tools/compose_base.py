#!/usr/bin/env python3
"""Cut the real dance footage into the picture track of one reel (no text yet).

usage: compose_base.py reels/v1.json out/v1-base.mp4 [--range START END]

Reads media.config.json (clips) and the reel edit list (cuts). Every frame is real footage:
each cut is a window of one clip (or two clips side by side) with a slow push/pan, optional
speed ramp and a beat "punch". Cut points snap to the music's beat grid. A light film grade
(contrast, colour, vignette, sharpen) keeps clips from different cameras looking like one film.
Text, captions and the final call-to-action are drawn later by overlay_render.js."""
import json, math, subprocess, sys, os, time
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance, ImageChops, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(ROOT, "media.config.json")))
W, H, FPS = CFG["output"]["width"], CFG["output"]["height"], CFG["output"]["fps"]
RED = (0xBB, 0x09, 0x23)


def smooth(x):
    x = min(1.0, max(0.0, x))
    return x * x * (3 - 2 * x)


def lerp(a, b, t):
    return a + (b - a) * t


class Reel:
    def __init__(self, path):
        self.d = json.load(open(path))
        self.dur = self.d["duration"]
        self.nframes = int(round(self.dur * FPS))
        b = self.d["beat"]
        self.period = 60.0 / b["bpm"]
        self.first = b["first"]
        self.grade = dict(contrast=1.10, color=1.10, bright=1.0, vignette=0.38, warm=(1.03, 1.0, 0.95), sharpen=55)
        self.grade.update(self.d.get("grade", {}))
        cuts = self.d["cuts"]
        # boundaries in frames, snapped to the nearest beat (one frame early so the picture leads the click)
        bounds = []
        for i, c in enumerate(cuts):
            t = c["at"]
            if i > 0 and c.get("snap", True):
                n = round((t - self.first) / self.period)
                t = self.first + n * self.period
            bounds.append(int(round(t * FPS)) - (1 if i > 0 and c.get("snap", True) else 0))
        bounds[0] = 0
        bounds.append(self.nframes)
        self.cuts = cuts
        self.bounds = bounds

    def beat_pulse(self, t):
        ph = ((t - self.first) % self.period) / self.period
        return (1 - ph) ** 3


def decode(path, t_in, length):
    """Return frames (n,h,w,3) uint8 at 30 fps, starting at t_in."""
    cmd = ["ffmpeg", "-v", "error", "-ss", "%.3f" % t_in, "-i", path, "-t", "%.3f" % (length + 0.25), "-an",
           "-vf", "fps=%d" % FPS, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    raw = subprocess.run(cmd, capture_output=True).stdout
    w, h = None, None
    for c in CFG["clips"].values():
        if os.path.join(ROOT, c["file"]) == path:
            w, h = c["width"], c["height"]
    n = len(raw) // (w * h * 3)
    return np.frombuffer(raw[: n * w * h * 3], dtype=np.uint8).reshape(n, h, w, 3)


class Source:
    """One clip window prepared for a cut: maps output time to a (blended) source frame."""
    def __init__(self, spec, dur):
        self.spec = spec
        clip = CFG["clips"][spec["clip"]]
        self.path = os.path.join(ROOT, clip["file"])
        sp = spec.get("speed", 1.0)
        self.s0, self.s1 = (sp, sp) if not isinstance(sp, list) else sp
        self.dur = dur
        need = self.src_time(dur)
        self.frames = decode(self.path, spec["in"], need + 0.1)
        if len(self.frames) < 2:
            raise SystemExit("could not read %s at %.2f" % (spec["clip"], spec["in"]))
        if len(self.frames) / FPS < need - 0.05:
            print("  warn: %s@%.1f needs %.2fs but clip has %.2fs; last frame held" % (spec["clip"], spec["in"], need, len(self.frames) / FPS))
        self.zoom = spec.get("zoom", [1.0, 1.0])
        self.focus = spec.get("focus", [[0.5, 0.5], [0.5, 0.5]])
        self.punch = spec.get("punch", 0.0)
        self.h_src, self.w_src = self.frames.shape[1], self.frames.shape[2]

    def src_time(self, tau):
        # integral of a speed that ramps linearly from s0 to s1 over the cut
        return self.s0 * tau + (self.s1 - self.s0) * tau * tau / (2 * self.dur) if self.dur > 0 else 0

    def get(self, tau):
        s = self.src_time(tau) * FPS
        i = int(math.floor(s))
        f = s - i
        n = len(self.frames)
        a = self.frames[min(i, n - 1)]
        if f < 0.04 or self.s1 >= 0.99 and self.s0 >= 0.99:
            return Image.fromarray(a if f < 0.5 else self.frames[min(i + 1, n - 1)])
        b = self.frames[min(i + 1, n - 1)]
        return Image.fromarray(((a.astype(np.uint16) * int(256 * (1 - f)) + b.astype(np.uint16) * int(256 * f)) >> 8).astype(np.uint8))

    def render(self, tau, p, out_w, pulse):
        im = self.get(tau)
        z = lerp(self.zoom[0], self.zoom[1], smooth(p)) * (1 + self.punch * pulse)
        cx = lerp(self.focus[0][0], self.focus[1][0], smooth(p))
        cy = lerp(self.focus[0][1], self.focus[1][1], smooth(p))
        w, h = self.w_src, self.h_src
        k = max(out_w / w, H / h) * z
        hw, hh = (out_w / 2) / k, (H / 2) / k
        cxp = min(max(cx * w, hw), w - hw)
        cyp = min(max(cy * h, hh), h - hh)
        a = 1.0 / k
        return im.transform((out_w, H), Image.AFFINE, (a, 0, cxp - hw, 0, a, cyp - hh), resample=Image.BICUBIC)


def make_vignette(strength):
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    r = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H * 0.48) / (H / 2)) ** 2)
    m = 1.0 - strength * np.clip((r - 0.55) / 0.9, 0, 1) ** 1.6
    g = (m * 255).astype(np.uint8)
    return Image.merge("RGB", [Image.fromarray(g)] * 3)


def make_lut(contrast, warm):
    x = np.arange(256, dtype=np.float32) / 255
    # gentle S-curve around mid grey plus a tiny black lift so shadows keep detail
    y = 0.5 + (x - 0.5) * contrast
    y = np.clip(y, 0, 1)
    y = 0.015 + y * 0.985
    lut = []
    for ch in range(3):
        lut += list((np.clip(y * warm[ch], 0, 1) * 255 + 0.5).astype(np.uint8))
    return lut


def grade(im, g, vig, lut):
    if g["sharpen"]:
        im = im.filter(ImageFilter.UnsharpMask(radius=1.6, percent=int(g["sharpen"]), threshold=2))
    im = im.point(lut)
    im = ImageEnhance.Color(im).enhance(g["color"])
    return ImageChops.multiply(im, vig)


def framing_sheet(R, out):
    """One small picture of the start and end of every cut, to check framing before a long render."""
    from PIL import ImageFont
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 17)
    vig = make_vignette(R.grade["vignette"]); lut = make_lut(R.grade["contrast"], R.grade["warm"])
    tw, th = 216, 384
    cells = []
    for ci, cut in enumerate(R.cuts):
        a, b = R.bounds[ci], R.bounds[ci + 1]
        dur = (b - a) / FPS
        srcs = [Source(s, dur) for s in cut["split"]] if "split" in cut else [Source(cut, dur)]
        for p in (0.02, 0.98):
            tau = p * dur
            if len(srcs) == 1: im = srcs[0].render(tau, p, W, 0.0)
            else:
                im = Image.new("RGB", (W, H)); im.paste(srcs[0].render(tau, p, W // 2, 0.0), (0, 0)); im.paste(srcs[1].render(tau, p, W - W // 2, 0.0), (W // 2, 0))
            im = im.resize((tw, th), Image.BILINEAR)
            d = ImageDraw.Draw(im)
            d.rectangle([0, 0, tw, 24], fill=(0, 0, 0))
            d.text((4, 2), "%d %s %.1fs" % (ci, "+".join(s.spec["clip"] for s in srcs), a / FPS), fill=(255, 235, 0), font=font)
            cells.append(im)
    cols = 8
    rows = (len(cells) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (tw + 3), rows * (th + 3)), (20, 20, 20))
    for i, c in enumerate(cells):
        sheet.paste(c, ((i % cols) * (tw + 3), (i // cols) * (th + 3)))
    sheet.save(out)


def main():
    args = sys.argv[1:]
    reel_path, out = args[0], args[1]
    if "--sheet" in args:
        framing_sheet(Reel(reel_path), out)
        return
    f0, f1 = 0, None
    if "--range" in args:
        i = args.index("--range")
        f0, f1 = int(round(float(args[i + 1]) * FPS)), int(round(float(args[i + 2]) * FPS))
    R = Reel(reel_path)
    f1 = f1 or R.nframes
    vig = make_vignette(R.grade["vignette"])
    lut = make_lut(R.grade["contrast"], R.grade["warm"])
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "%dx%d" % (W, H), "-r", str(FPS),
                           "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "12", "-pix_fmt", "yuv420p", out],
                          stdin=subprocess.PIPE)
    log = []
    t_start = time.time()
    for ci, cut in enumerate(R.cuts):
        a, b = R.bounds[ci], R.bounds[ci + 1]
        if b <= f0 or a >= f1:
            continue
        dur = (b - a) / FPS
        if "split" in cut:
            srcs = [Source(s, dur) for s in cut["split"]]
        else:
            srcs = [Source(cut, dur)]
        log.append({"cut": ci, "from": a, "to": b, "clips": [s.spec["clip"] for s in srcs], "in": [s.spec["in"] for s in srcs]})
        for fr in range(max(a, f0), min(b, f1)):
            tau = (fr - a) / FPS
            p = (fr - a) / max(1, (b - a - 1))
            pulse = R.beat_pulse(fr / FPS)
            if len(srcs) == 1:
                im = srcs[0].render(tau, p, W, pulse)
            else:
                half = W // 2
                im = Image.new("RGB", (W, H))
                im.paste(srcs[0].render(tau, p, half, pulse), (0, 0))
                im.paste(srcs[1].render(tau, p, W - half, pulse), (half, 0))
                ImageDraw.Draw(im).rectangle([half - 3, 0, half + 2, H], fill=RED)
            im = grade(im, R.grade, vig, lut)
            ff.stdin.write(im.tobytes())
        print("cut %2d  frames %4d-%4d  %-14s %s  (%.0fs)" % (ci, a, b, "+".join(s.spec["clip"] for s in srcs),
                                                              "+".join("%.1f" % s.spec["in"] for s in srcs), time.time() - t_start), flush=True)
    ff.stdin.close()
    ff.wait()
    json.dump({"reel": R.d["id"], "fps": FPS, "frames": R.nframes, "cuts": log}, open(os.path.splitext(out)[0] + ".cuts.json", "w"), indent=1)


if __name__ == "__main__":
    main()
