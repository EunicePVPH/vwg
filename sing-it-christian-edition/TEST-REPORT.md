# Test report — SING IT! Christian Edition (simple version)

Date: December 13, 2026. Tested with an automated browser (Chromium, 1920×1080) on the built `index.html` and the single-file version.
PASS means the automated check passed. NOT TESTED means nobody checked it.

## What changed in this version
- Added background music to the intro.
- Removed score tracking, group names, winner screen, timer, undo, game master panel, save/load files and the countdown. Scores are kept on paper.
- Kept: the narrated animated intro, all 60 words, the rotate-players screen, full screen, mute, back, and a saved place in the word list.

## Automated checks (all PASS)

| Check | Result |
|---|---|
| Title screen opens | PASS |
| Space on the title screen plays the intro | PASS |
| Skip intro goes to "get ready"; Space shows word 1 (JESUS) | PASS |
| All 60 words show once each in the list order, no repeats | PASS |
| Every word fits inside the word card (including the longest) | PASS |
| Rotate screen shows between words; says "next front players No. 2"; wraps back to No. 1 after No. 10 | PASS |
| Last word then "That was the last word" screen | PASS |
| Left arrow goes back (from the end screen, and one word at a time) | PASS |
| "Rotate players" setting off goes straight to the next word | PASS |
| Reloading the page shows the title with "Continue: round 60" and returns to the same word | PASS |
| Help box opens with H; Space inside it does not advance the game; Esc closes it | PASS |
| Start over goes back to the beginning (asks first) | PASS |
| Mix-up setting gives a new order of all 60 different words | PASS |
| Replaying the intro in the middle of the game returns to the same word | PASS |
| Intro music starts with the intro, pauses and resumes with Space, mutes with M, fades out on skip and at the natural end | PASS (checked by reading the audio player state) |
| Single-file version: music plays | PASS |
| No requests to the internet; no console errors | PASS |
| Words "champion", "kampeon", "championship" do not appear anywhere | PASS |

## NOT TESTED — please check these yourself before the event
- **Listening to the music.** The music file exists and plays in the page. Nobody listened to it. We do not know how it sounds or if it is too loud or too soft against the voice. The music level is set to about a quarter of the main volume. An automatic check of the file found no spoken or sung words, but that is not the same as listening.
- **Listening to the narration voice and its timing** with the pictures. Same for the sound effects.
- **Browsers other than Chromium** (Chrome and Edge should work; Firefox and Safari were not tried).
- **A real laptop with a real TV or projector over HDMI**, including full screen, screen size, and sound coming out of the TV.
- **Phone or touch use.** This version is meant for a laptop.
- **Running with the Wi-Fi truly off.** The page makes no internet requests, so it should work, but it was not tried that way.
- **Slow or old laptops.**

## Known limits
- The app does not count points, show teams, or run a timer. This is on purpose.
- The intro words still talk about points and winning ten. That is the approved script.
- The saved place is kept in the browser on that one laptop. A different laptop or browser starts at word 1.
- The narration voice and the music are AI-made.
