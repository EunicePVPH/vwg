# Dance Spain 2027 · Promo Reel

`Dance_Spain_2027_Promo_Reel.mp4`: 45 seconds, 1080×1920 (9:16), 30 fps, H.264 + AAC, about −14 LUFS.
`Dance_Spain_2027_Reel_final_screen.png`: the last screen, useful as a cover or a check.

## What it shows (in order)
| Time | Scene |
|---|---|
| 0–4 s | Ready to dance across Southern Spain? (words slam in on the beat) |
| 4–8 s | DANCE SPAIN · The Southern Spain Dance Immersion · Tour Architex logo |
| 8–12 s | March 19–27, 2027 · map pins pop for Madrid, Granada, Murcia, Cartagena (no route is drawn, so no order is implied) |
| 12–18 s | Find your rhythm. Four styles. Endless possibilities. Then Flamenco (stomps), Hip Hop (frozen poses), Latin (sway), Lyrical (flow) |
| 18–22 s | Not your ordinary spring break. A dance trip for students. Open to all levels (crossing banners) |
| 22–26 s | Different cultures. Shared rhythm. Spain is your stage. (curtains open) |
| 26–30 s | Your moment in the spotlight. The final dance showcase |
| 30–34 s | **Payment plans available** |
| 34–45 s | **Final screen (about 9 s fully visible):** logo · DANCE SPAIN · dates · Madrid · Granada · Murcia · Open to all levels · COMMENT "DANCE" for more information · Payment plans available · tourarchitex.com |

The word **DANCE** in the call to action pulses on every beat (every 0.5 s) and hits harder on each bar (every 2 s). The music is 120 BPM, so the picture and the sound share one beat grid. A big drop lands at 34.0 s, exactly when the call to action appears.

## The sound
Latin dance-party style at 120 BPM: kick on every beat, palmas (flamenco claps) and snare on 2 and 4, shakers, congas, cowbell, castanets, a punchy bass, bright brass hits and a brass hook. There is **no piano, no keys and no pad**. Moments to listen for:
- 0–4 s: a brass hit lands on each word of the hook.
- 4–12 s and 18–26 s: the brass hook plays over the full groove.
- 14 s: flamenco stamps. 15 s: hip hop beat. 16–18 s: claves, congas and cowbell.
- 26–30 s: the beat drops back, then a snare roll builds.
- 30–34 s: a brass hit on PAYMENT / PLANS / AVAILABLE, whistles and a riser.
- 34 s: the drop. A brass hit lands on every beat so DANCE pulses in time.
Change the style in `audio.py`. The part that sets the mood is the `RIFF`, the chord lists (`SECTIONS`) and the layer gains at the bottom (`mix`).

## What is not in it
No prices, plan amounts, schedules or financing terms. No photos or footage. No "Semana Santa". No student limit.

## Rebuild
Needs python3 + numpy, node + Playwright (Chromium) and ffmpeg. Run `./reel.sh` (takes about 6 minutes). To change only the music, run `python3 audio.py build/audio.wav`, normalise it as in `reel.sh`, and replace the sound under the finished video with `ffmpeg -i old.mp4 -i build/audio_norm.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart new.mp4`. The picture does not need to be drawn again.
- `web/reel.js`: every scene. It is a pure function of time (`setT(seconds)`), so each frame is exact.
- `audio.py`: the music and effects, made from scratch (no samples).
- `render.js`: draws the frames and encodes the video. `node render.js stills <folder> 12 36 40.2` saves single frames to check.
- To change the words, dates or call to action, edit `web/reel.js`. To change the beat, see `BEAT` in `web/reel.js` and `BEAT` in `audio.py` (keep them equal).

## Licences
| Item | Source | Licence |
|---|---|---|
| Music and effects | Written in `audio.py` | Original |
| Fonts: Anton, Inter | Google Fonts (via the `@fontsource` npm packages) | SIL Open Font License 1.1 |
| Spain outline | Natural Earth, same data as the website map | Public domain |
| Logo | The Tour Architex logo from the website, unmodified | Tour Architex |
