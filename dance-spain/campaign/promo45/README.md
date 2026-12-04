# Promo reel (45 s) on real dance footage

This is the first Dance Spain 2027 promo reel ("Ready to dance across Southern Spain?"), rebuilt so every scene sits on real student dance video instead of colored graphic backgrounds. The words, order, timing and beat are the same as the first reel.

**Output:** `out/Dance-Spain-2027-Promo-Reel-45s-on-footage.mp4` · 45.0 s · 1080×1920 · 30 fps · H.264 + AAC · about −14.9 LUFS (not in git, see `.gitignore`).

## What is in the folder
| File | What it does |
|---|---|
| `reel.json` | The shot list: 34 cuts (clip, start point, speed, zoom, split screens), the beat grid (120 BPM, first beat at 0.0 s) and the color grade. |
| `web/index.html`, `web/reel.js` | The moving words, drawn in the browser as a transparent layer. Dark plates and a soft dimming layer sit behind the words so they stay readable on moving video. |
| `render_text.js` | Draws the words as transparent PNG frames (`--shard i/n` to use several CPUs, `--stills t…` to check single moments). |
| `audio/promo-soundtrack.m4a` | The lively Latin dance-party soundtrack, copied (not re-encoded) from the first reel in `../../reel/`. No piano. |
| `build.sh` | One command that makes the picture, the words and the final MP4. |

## Rebuild
```
promo45/build.sh
```
Needs the raw clips in `footage/` (see `footage/README.md`), python3 with numpy and Pillow, node with Playwright, and ffmpeg. It reuses `tools/compose_base.py` from the three-reel campaign.

## What changed from the first reel
- Real dance video behind every scene, including the title, the dates, the payment-plans card and the final "COMMENT DANCE" card.
- The map on the dates scene became a list of the cities (MADRID · GRANADA · MURCIA · CARTAGENA).
- Red and black wipe bars still link some scenes. A few full red curtain moments remain (around 24.0 to 24.6 s) because they are part of the first reel's style.

## Be honest about these before posting
- **Stand-in clips.** The words HIP HOP (about 15 s), LATIN (16 s) and LYRICAL (17 s) sit on general dance clips, and the "four styles" group shot at about 13 s is also a stand-in. The picture does not prove those styles. They are listed in `docs/FOOTAGE-REPLACEMENT-LIST.md`.
- **Permission.** Permission to post every clip is still to be confirmed. The "Romero" logo shows in some flamenco clips.
- **Picture sharpness.** Most clips are 720p, so they look slightly soft on a full phone screen.
- **Not shown as real students.** Nothing says the dancers are Tour Architex students or that clips were filmed in the named cities.
