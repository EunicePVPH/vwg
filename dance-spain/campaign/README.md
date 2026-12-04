# Dance Spain 2027 · three-reel campaign (editable project)

Three vertical reels (1080×1920, 30 fps, H.264 + AAC) cut from real dance video:

| Reel | File name | Length | For | Voice |
|---|---|---|---|---|
| V1 · Feel The Rhythm | `Dance-Spain-V1-Feel-The-Rhythm.mp4` | 33.0 s | students, general social | none (kinetic type + music) |
| V2 · Beyond The Dance Studio | `Dance-Spain-V2-Beyond-The-Dance-Studio.mp4` | 57.4 s | students, teens | young, upbeat creator voice (Elodie) |
| V3 · Give Their Passion A Passport | `Dance-Spain-V3-Give-Their-Passion-A-Passport.mp4` | 34.2 s | parents | warm adult voice (Kate) |

All three end on the same call to action over moving footage: logo · DANCE SPAIN · March 19–27, 2027 · ALL LEVELS WELCOME · PAYMENT PLANS AVAILABLE · COMMENT DANCE · For more information.

**Read `docs/SOURCES-AND-LICENSING.md` and `docs/FOOTAGE-REPLACEMENT-LIST.md` first.** The footage has no confirmed permission yet, and the Hip Hop / Latin / Lyrical beats use stand-in footage.

## Where things are
| Path | What |
|---|---|
| `media.config.json` | **One place for all media:** every clip (file, size, what it shows, source, permission), the audio files, brand colours, and the facts shown on screen (title, dates, payment line, call to action) |
| `reels/v1.json`, `v2.json`, `v3.json` | The edit of each reel: `cuts` (which clip, which second, zoom, speed, stand-in flag), `overlays` (every word on screen and when), music and voice settings, cover layout |
| `audio/` | Music (`v*-music.mp3`), voiceovers (`v*-voiceover.mp3`), the caption text (`v*-captions.txt`), word timings (`v*-words.asr.json`, `v*-words.json`) |
| `footage/` | Put the raw clips here. **Not in git** (identifiable minors, unverified permission) |
| `tools/` | `compose_base.py` (picture), `overlay_render.js` + `overlay/` (text, captions, call to action), `mix_audio.py` (sound), `assemble.py` (final MP4), `make_srt.py`, `make_phrases.py`, `build.sh` |
| `fonts/`, `assets/` | Anton and Inter (OFL), the unmodified Tour Architex logo |
| `promo45/` | The 45 s promo reel rebuilt on real dance footage (own shot list, text layer and `build.sh`, see `promo45/README.md`) |
| `docs/` | Sources and licensing, footage replacement list, QA report (`QA-REPORT.md`) |
| `out/` | Finished files and parts. **Not in git.** Holds the three MP4s, `music-free/`, `voiceover/`, `covers/` and the `.srt` files |

## How the picture is built
- Cuts snap to the music's beat (`beat.bpm` and `beat.first` in each reel file). Change a cut's `at` and it snaps to the nearest beat.
- `zoom` is a slow push from the first to the second value. `focus` is where the camera looks (0 to 1 across the clip). `speed` can be one number or a ramp `[start, end]`. `punch` adds a small zoom kick on each beat.
- A `split` cut shows two clips side by side.
- Every frame is real footage. Text sits on top. Short red/black wipes cover about 1 in 30 frames.
- After a late text fix you can redraw only some text frames: `node tools/overlay_render.js reels/v2.json out/work/v2-ov --from 32.4 --to 34.6`, then run `python3 -I tools/assemble.py reels/v2.json`.
- `python3 tools/compose_base.py reels/v1.json out/sheet.png --sheet` makes a one-page picture of the start and end of every cut, to check framing in a few seconds.

## How to change things
- **Swap a clip:** add the file to `footage/`, add it to `media.config.json`, change `clip` and `in` in the cut. Run `tools/build.sh v1`.
- **Change words, dates or the call to action:** `facts` in `media.config.json` for the card, `overlays` in the reel file for the rest.
- **Change the voiceover:** write the new line in `audio/vN-captions.txt` the same way, make the new voice file, transcribe it to get `vN-words.asr.json`, run `tools/make_phrases.py`, then re-time the cuts and words.
- **Change the music:** run `python3 -I tools/fit_music.py new.mp3 audio/vN-music.mp3 --bpm <reel bpm> --first <reel first beat> --length <reel length>`. It stretches the track slightly if needed and lines its first beat up with the grid in the reel file (`beat.bpm`, `beat.first`), so no cut moves. Then run `tools/mix_audio.py` and `tools/assemble.py`. Add `--skip-beats N` to cut whole beats from the start so a track's final chord finishes with the reel.

## Rebuild
`tools/build.sh all` (needs python3 + numpy + Pillow, node + Playwright, ffmpeg).
