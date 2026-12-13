# Asset sources and credits

Everything in this game was made specifically for it. Nothing was copied from TV shows, stock sites or other games. "Minute to Win It" was only an inspiration for the blueprint-style look; no logo, music, sound, or text from it is used.

| Asset | How it was made | Rights / notes |
|---|---|---|
| 220 puzzle pictures (`assets/img/p01_1.svg` … `p55_4.svg`) | Original flat vector illustrations written as code (`tools/puzzles/*.js`, shared helper `tools/svglib.js`) and exported as SVG. Drawn by Claude (Anthropic AI) for this project. | Original work for this project. No photos, no clip-art, no emoji. The few letters or numbers inside pictures are only where the puzzle needs them (for example the calendar numbers, a "THANK YOU" card, the letter A on a grade paper). |
| Intro animation (blueprint scenes) | Hand-built HTML / CSS / SVG animation in `src/intro.js` and `src/style.css`. | Original. |
| Sound effects (ticks, buzzer, reveal, chimes, whooshes, winner fanfare) and the built-in fallback music | **Generated live in the browser** with the Web Audio API (`src/audio.js`). Nothing is a recording. | Original; no licence needed. |
| Background music (`assets/audio/m_bed.mp3`, `m_intro.mp3`, `m_tense.mp3`) | AI-generated instrumental music from **ElevenLabs** (model `eleven_music_v2_5`), made from written descriptions, then volume-matched and faded with ffmpeg. A speech check found no singing or spoken words. | **Please check that your ElevenLabs plan allows this use.** The music has not been heard by a person yet. Replace the files with your own music if you prefer. |
| English voice-over (`assets/audio/c01.mp3` … `c12.mp3`) and the countdown words "3, 2, 1, GO!" (`n3, n2, n1, go.mp3`) | Text-to-speech from **ElevenLabs** (model `eleven_v3`, voice "Alex – Lively & Announcing voice"), reading the script exactly. Trimmed and volume-matched with ffmpeg. | **Please check that your ElevenLabs plan allows this use** (a church event is non-commercial, but plan terms differ) and that you are happy with the voice. The voice has not been heard by a human yet. The clips are the same words as the script. You can replace them by importing your own MP3 / WAV in the game. |
| Fonts | System fonts only (no downloads). | — |
| Code | Plain HTML, CSS and JavaScript. No libraries and no internet needed. | Original. |

## Pictures that are simplified on purpose

Some pictures are simple drawings. If any of them is not clear to your audience, tell us and we will redraw it. Known simple ones: Q10 (stone tablets without numbers), Q09 (empty speech bubbles), Q36 (the lamb and the shepherd), Q40 (handshake), Q42 (altar), Q48 (folded cloth), Q54 (two silhouettes), Q55 (one curtain). Angels have blank faces on purpose.

No cross, crucifix or rosary appears anywhere in the game. Pictures that first had one were redrawn: Q20 (baptism pool), Q36 (lighthouse), Q43 (sunny window), Q50 (basket of bread and fish) and Q55 (plain window).
