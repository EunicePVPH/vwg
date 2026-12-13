# SING IT! — Christian Edition (simple version)

Event: 2026 Christian Christmas Thanksgiving · Saturday, December 19, 2026
Theme: The Sound of Salvation · Think. Run. Sing.

This is a simple presentation for the game master. It plays the animated "how to play" intro with a voice and background music, then shows one word at a time. **It does not keep score.** Keep scores on paper.

## How to open it (laptop + TV or projector)

1. Unzip `SingIt-ChristianEdition-offline.zip` into a folder. Keep the `audio` folder next to `index.html`.
2. Connect the HDMI cable. Set the laptop screen to **Extend** or **Duplicate**.
3. Double-click `index.html`. Use Chrome or Edge.
4. Press **F** for full screen.

It works without Wi-Fi. If the folder is hard to keep together, open `sing-it-christian-edition-standalone.html` instead. It is one file with all the sound inside.

**Do this the day before:** open it on the same laptop and TV or projector. Play the intro with the sound on. Then click through a few words.

## How to run the game

| Press | What happens |
|---|---|
| **Space** (or Enter, or right arrow) | Go to the next step |
| **Left arrow** | Go back one step |
| **I** | Play the intro again |
| **F** | Full screen on or off |
| **M** | Mute or unmute |
| **H** or **?** | Help and settings |

The steps are:

1. **Title screen.** Press Space to play the intro. (Click "Go to the words" to skip it.)
2. **Intro.** About 80 seconds. Space pauses. "Skip intro" is on the bottom buttons.
3. **Get ready.** Press Space to show the first word.
4. **Word on screen.** Players run and sing. When the round is done, press Space.
5. **Rotate players screen.** An animation shows all four front players going to the back. Press Space when the players are ready to see the next word.
6. After word 60, a "That was the last word" screen shows. Press Space to start over.

The row of buttons at the bottom of the screen fades away after a few seconds, so the TV stays clean. Move the mouse to bring it back. Using only the keyboard keeps it hidden.

## Settings (press H)

- Show the "Rotate players" screen between words. Turn it off if you want one press per word.
- Show captions during the intro.
- Mix up the word order. The default is the order from the event plan (English and Tagalog mixed). Changing this goes back to word 1.

## Rules shown on screen

Four groups, ten players each, in single-file lines. Only the front player of each line plays a round. A word appears. Think of a Christian song with that exact word. Run to the game master. The first to arrive sings first. After every round all four front players move to the back. The first group to ten points wins. The game master decides all of this in person. The app only shows the words and the animations.

The intro still says "one point" and "first to ten wins" because that is the approved script. The app itself does not count points.

## Good to know

- **Your place is saved** on this laptop. If the page closes by mistake, open it again and press Continue.
- **The voice is an AI voice.** It reads the approved script. The **background music is AI-made** and has no words. Both were made for this game.
- **Words:** all 60 words (30 English, 30 Tagalog) are in `src/js/01-data.js` if you ever need to edit one. Then run `node build.js`.
- **No sound?** Click once on the page, then press I. Browsers wait for a click before playing sound. Also check that the laptop volume is up and the TV is the sound output.
- **Lost the intro music?** If `audio/intro-music.mp3` is missing, a simple built-in tune plays instead.

## Files

- `index.html` — the game (needs the `audio` folder)
- `sing-it-christian-edition-standalone.html` — the same game as one file
- `audio/` — the voice clips `n01` to `n14` and `intro-music.mp3`
- `src/` and `build.js` — source code (only needed to change something)
- `TEST-REPORT.md` — what was tested and what was not
