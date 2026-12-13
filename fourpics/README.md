# 4 Pics, 1 Word: Christian Edition — Host Guide

Theme: **The Sound of Salvation** · Christmas Thanksgiving Party · Saturday, December 19, 2026

This is a game-show presentation for a big screen. It has 55 puzzles, 4 pictures each, a 20-second timer, 4 team scoreboards, a short animated "how to play" video with English voice-over, and a winner screen. It works **offline**. No internet and no installing.

> **Keep this file private.** The answer key at the bottom must not be shown on the projector.

---

## 1. What is in this folder

| File / folder | What it is |
|---|---|
| `index.html` | The game. Double-click it to open it in Chrome, Edge or Firefox. It needs the `src` and `assets` folders next to it. |
| `src/` | The game code and styles. |
| `assets/img/` | The 220 pictures (55 puzzles × 4). |
| `assets/audio/` | The English voice-over clips. |
| `4Pics1Word_SingleFile.html` | The same game in **one file** (about 3 MB). Easiest to move around, for example by email or USB. Everything is inside it. |
| `README.md` / `CREDITS.md` | This guide and the list of where every asset came from. |

**Use either `index.html` (with its folders) or the single file. You do not need both.**

## 2. Set up (about 3 minutes)

1. Copy the whole folder (or just the single file) to the laptop that is connected to the projector.
2. Open it in **Google Chrome** or **Microsoft Edge** (best) by double-clicking. Firefox also works.
3. Connect the projector or TV. Set the laptop to **Extend** or **Duplicate**. If you use Extend, drag the browser window to the projector screen.
4. Press **F** (or the Fullscreen button in the host panel) to go fullscreen. Press **F11** if the browser blocks it.
5. Click once anywhere on the page. This is needed so the browser allows sound.
6. Turn the laptop volume up and test the sound with **Play intro**.
7. Type the **4 team names** on the title screen. They save automatically. You can also change them later in the host panel.

Do the whole setup and a short test once before the party.

## 3. Screens

- **Title screen** — Play intro, Start game, team names, narration choice.
- **Intro (how to play)** — about 65 seconds of animation with the English voice-over. It ends on "Are you ready?" and **waits for you**. When you are ready, press **Enter / Space** (or the gold START COUNTDOWN button) for the 3-2-1-GO. After GO the game starts.
- **Game screen** — four pictures, empty letter boxes, the 20-second timer and the 4 scores.
- **Winner screen** — appears by itself when a team reaches **10 points**.

## 4. Host controls (hidden from the audience)

The audience only sees the game. The host controls are hidden. To open them:

- Press **H** on the keyboard, **or** move the mouse and click the small ⚙ button at the bottom-right corner (it fades away after a few seconds).
- Press **H** again or ✕ to close it before showing the screen to people.

The panel shows the **answer** for the current puzzle (blurred — click it to peek), the timer buttons, award buttons for each team, undo, jump to any question, team names, sound switches and a list of the keyboard shortcuts.

### Keyboard shortcuts

| Key | What it does |
|---|---|
| **Space** | Start / pause / resume the 20-second timer (during the intro: pause; at "ready": start the countdown) |
| **R** | Reveal the answer |
| **C** | Show / hide the connection (for example "HE + BREW") — only after reveal |
| **← / →** | Previous / next question (during the intro: previous / next scene) |
| **1 2 3 4** | Give the point to team 1, 2, 3 or 4 |
| **0** | Mark the round as **unscored** (nobody gets a point) |
| **U** | Undo the point or unscored mark for this question |
| **T** | Reset the timer to 20 |
| **S** | Show / hide the big scoreboard (during the intro: skip) |
| **I** | Play the intro (title screen) |
| **H** | Show / hide the host panel |
| **F** | Fullscreen |
| **M** | Mute / unmute all sound |
| **Esc** | Close a panel or overlay |

The shortcuts do not run while you are typing in a name box.

## 5. How to run one round

1. The 4 pictures and empty boxes are on screen. The letter boxes show how many letters the answer has.
2. Press **Space**. The 20-second countdown starts, with ticking sounds and a tension beat. You can press **Space** again to pause and resume.
3. Teams write their answers on the whiteboard and raise them.
4. At **0** the screen says **TIME'S UP!** with a buzzer. **The game never moves on by itself.** You decide what happens next.
5. Check the board. Give the point with **1–4** (or the team button in the host panel).
6. Press **R** to reveal the answer. The letters fly into the boxes. Press **C** if you want to show the connection.
7. Press **→** for the next question.

You can also reveal before the time ends, or award the point first and reveal later. The order is up to you.

### Scoring rules built in

- **One record per question.** A team can only get one point for a question. Pressing the same team key again does nothing (it just reminds you to press **U**).
- **Wrong team by mistake?** Press the correct team's key. The point moves. Or press **U** to take it away.
- **Tie or nobody correct?** Press **0**. The round is marked **UNSCORED**. You can still give a point later if you change your mind.
- **The scoreboard** can be shown any time with **S**.
- **Time's up but the host wants to check?** The timer stays at "TIME'S UP". Nothing changes until you act.

## 6. Winner

The first team to reach **10 points** gets the **PANALO!** screen with the trophy and the team name. Scoring stops at that moment.

- **Made a mistake?** Press **U**. The last point is removed and the game is back on.
- **Want to start over?** Open the host panel → **Reset entire game…**. It asks you to confirm first. Team names are kept.

## 7. If something goes wrong

- **The page was closed or reloaded by accident:** open the file again. The game remembers your question, scores, reveals and team names. A running timer comes back **paused** with the time it had left. Press Space to continue.
- **Browser storage is blocked** (private window or strict settings): the game still works but cannot remember anything after a reload. The host panel shows a warning at the bottom. Use a normal window.
- **No sound:** click once on the page, then check that M is not muted, the laptop volume is up, and the Sound switches in the host panel are on. Chrome and Edge block sound until the first click.
- **Fullscreen does not work:** press **F11**.
- **A picture does not load:** the timer will not start until all 4 pictures are ready. If you copied only `index.html`, copy the `src` and `assets` folders too — or use the single file.
- **Need a different question order or to jump:** type the number in "Go to question" in the host panel.

## 8. English voice-over

The intro uses a built-in English voice-over (12 short clips, one per line of the script). It was made with a computer voice, so **please listen to the whole intro once before the party** to check that you are happy with how it sounds.

You have three choices (title screen or host panel → Narration):

1. **Built-in English voice-over** (default).
2. **Import MP3 / WAV…** Record your own narration (or a person you trust) reading the script from start to finish as one file. Import it. The animation is stretched to match your file's length, so the scenes follow your voice. Your file should be one continuous reading of the same 12 lines, in order.
3. **Manual (no voice)** — the animation plays with captions and music but no voice. Read the script yourself.

The script (shown in the host panel too):

1. Four Pics, One Word: Christian Edition!
2. Four groups. Ten players in each group.
3. In every round, four pictures will be shown on the screen. Your mission is to guess the one word that connects these pictures.
4. It may be a single word, the name of a Bible character, or a combination of words formed from the pictures.
5. You have only twenty seconds to give your answer.
6. Work together, write your answer on the whiteboard, and raise it right away.
7. The first group to give the correct answer earns one point.
8. Remember, each group may give only one answer in every round.
9. The first group to collect ten points wins this game!
10. Is everyone ready?
11. Be quick. Be sharp. Work together.
12. Let the challenge begin!

The intro can be **paused** (Space), moved with **← →**, **replayed** (R) or **skipped** (S). The first skip goes to the "ready" scene. The second skip goes to the game.

## 9. Optional: a second window for the projector

In the host panel, **Open audience window** opens a second window that shows only the game (no controls). Drag it to the projector and press **F** there. It follows everything you do in the main window. Sound plays in the audience window after one click on it. Use this when you want to keep the host panel open on your laptop while the audience only sees the game.

## 10. Sound

**Background music** plays by itself after your first tap or click:

- **Title screen and between rounds:** calm, cheerful background music (`assets/audio/m_bed.mp3`).
- **Intro:** upbeat game-show music (`m_intro.mp3`). It gets quieter while the voice speaks.
- **While the 20-second timer runs:** faster, exciting timer music (`m_tense.mp3`). It stops when you pause or when time is up.
- **Winner screen:** a winner fanfare made by the game itself.

The timer ticks, buzzer, reveal, chimes and winner fanfare are made by the game itself in the browser. Use the Sound switches in the host panel (Music / Effects / Voice-over) or **M** to mute everything. The three music files were made with an AI music tool (see CREDITS.md). I could not listen to them, so **please play the game once with the volume up before the party**. If you do not like a track, you can replace the MP3 file with your own music using the same file name. If a file is missing, the game uses simple built-in music instead.

## 11. Notes on the pictures

All 220 pictures are **original flat illustrations** drawn for this game as vector images (SVG). They are not photos. Each puzzle has 4 different pictures that point to the answer. A few pictures are simple on purpose. See `CREDITS.md`. Please look through all 55 puzzles before the party and tell us if any picture is unclear for your audience.

## 12. Private answer key (do not project)

| # | Answer | Letters | Type | Connection |
|---|---|---|---|---|
| 01 | HEBREW | 6 | Rebus | HE + BREW |
| 02 | NOAH | 4 | Character | The ark, the flood and the rainbow |
| 03 | FORGIVE | 7 | Rebus | FOUR + GIVE |
| 04 | PRAYER | 6 | Association | Four ways people pray |
| 05 | ADAM | 4 | Rebus | A + DAM |
| 06 | DAVID | 5 | Character | Shepherd, musician, giant-slayer and king |
| 07 | KINGDOM | 7 | Rebus | KING + DOME (sound-alike) |
| 08 | BETHLEHEM | 9 | Association | The birthplace of Jesus |
| 09 | AMEN | 4 | Rebus | A + MEN |
| 10 | MOSES | 5 | Character | The story of Moses |
| 11 | BELIEVE | 7 | Rebus | BEE + LEAVE (sound-alike) |
| 12 | PRAISE | 6 | Association | Expressing praise to God |
| 13 | RAINBOW | 7 | Rebus | RAIN + BOW |
| 14 | DANIEL | 6 | Character | Daniel in the lions' den |
| 15 | ABEL | 4 | Rebus | A + BELL (approximate sound) |
| 16 | JERICHO | 7 | Association | The fall of Jericho |
| 17 | THANKSGIVING | 12 | Rebus | THANKS + GIVING |
| 18 | JONAH | 5 | Character | Jonah and the great fish; Nineveh |
| 19 | EDEN | 4 | Rebus | E + DEN |
| 20 | BAPTISM | 7 | Association | Water baptism |
| 21 | BIBLE | 5 | Rebus | BYE + BULL (sound-alike) |
| 22 | SAMSON | 6 | Character | Samson's strength and story |
| 23 | PASSOVER | 8 | Rebus | PASS + OVER |
| 24 | FAITH | 5 | Association | Mustard seed, shield of faith and acts of faith |
| 25 | HOLY | 4 | Rebus | HOLE + E (sound-alike) |
| 26 | JOSEPH | 6 | Character | Joseph, son of Jacob |
| 27 | FIRSTBORN | 9 | Rebus | FIRST + BORN |
| 28 | MIRACLE | 7 | Association | Examples of biblical miracles |
| 29 | ELI | 3 | Rebus | E + LIE |
| 30 | PETER | 5 | Character | Peter the apostle |
| 31 | FISHERMAN | 9 | Rebus | FISHER + MAN |
| 32 | MANNA | 5 | Association | Food provided in the wilderness |
| 33 | BEHOLD | 6 | Rebus | BEE + HOLD |
| 34 | ESTHER | 6 | Character | Queen Esther |
| 35 | BIRTHRIGHT | 10 | Rebus | BIRTH + RIGHT |
| 36 | SALVATION | 9 | Association | Being saved and delivered |
| 37 | CAIN | 4 | Rebus | CANE (sound-alike) plus clues from Cain's story |
| 38 | GOLIATH | 7 | Character | The giant faced by David |
| 39 | SUNDAY | 6 | Rebus | SUN + DAY |
| 40 | PEACE | 5 | Association | Peace and reconciliation |
| 41 | ISAAC | 5 | Rebus | EYE + SACK (approximate sound) |
| 42 | ABRAHAM | 7 | Character | Abraham, father of Isaac |
| 43 | FELLOWSHIP | 10 | Rebus | FELLOW + SHIP; Christian companionship |
| 44 | EXODUS | 6 | Association | The departure of the Israelites from Egypt |
| 45 | PROPHET | 7 | Rebus | PROFIT (sound-alike) plus biblical messenger clues |
| 46 | RUTH | 4 | Character | Ruth, Naomi and the harvest |
| 47 | HONEYCOMB | 9 | Rebus | HONEY + COMB |
| 48 | RESURRECTION | 12 | Association | Jesus rising from the dead |
| 49 | BACKSLIDE | 9 | Rebus | BACK + SLIDE |
| 50 | JESUS | 5 | Character | Birth, earthly life, crucifixion and resurrection |
| 51 | CANDLESTICK | 11 | Rebus | CANDLE + STICK |
| 52 | HEAVEN | 6 | Association | Biblical imagery of heaven |
| 53 | LAMPSTAND | 9 | Rebus | LAMP + STAND |
| 54 | JACOB | 5 | Character | Jacob, Esau, the dream and Joseph |
| 55 | PENTECOST | 9 | Association | The events of Acts 2 |
