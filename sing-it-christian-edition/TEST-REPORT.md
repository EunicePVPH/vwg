# SING IT! — Christian Edition · Functional Test Report

**Version 1.0.0 · Tested on the delivered `index.html` (and the standalone build, which is the same code with the audio embedded).**

## 1. Summary (plain words)

- The game rules, scoring, rotation, winner, undo/correction, save/recovery, timer, word list and host controls were **tested by running the real game in a browser** and pressing the real buttons and keys.
- **107 automated checks were recorded. 107 passed, 0 failed on the final build.**
- During testing I found and fixed **3 real bugs** (listed in section 5). I also fixed several mistakes in my own test scripts. Everything below is the result **after** the fixes.
- **Some things could NOT be tested here.** They are listed honestly in section 4. Please do a short rehearsal on the real laptop, projector and speakers before the event.

## 2. How it was tested

- Browser: Chromium (headless, via Playwright), opened the file directly from disk (`file://`), no web server.
- Screen sizes: 1280×720, 1920×1080, and phone landscape 844×390 and 667×375 (emulated screens).
- Real clock times were used for the countdown, timer and intro audio. Narration MP3 files were loaded and played by the browser.
- Network: every request the page made was recorded. Only local files were requested.
- Sound output cannot be heard in this environment, so **no listening test was done** (see section 4).

## 3. Acceptance checklist from the brief (section 9)

| # | Checklist item | Result | Evidence / notes |
|---|---|---|---|
| 1 | 60 word records, unique IDs, unique normalized prompts, 30 English / 30 Tagalog, demo word not scored | **PASS** | W1, W2, W3, W4. Words and order match the brief text exactly. Demo word SONG is only drawn in the intro and is not in the bank. |
| 2 | Title, date, theme correct; no championship language | **PASS** | T1 (page text checked for "champion", "kampeon", "championship", "first/next/final game": none found). Title, date and theme seen on screenshots. |
| 3 | Original illustrations: four lines of ten, only front four active, first arrival sings, +1 only for correct, all four fronts rotate; no whiteboard or hand-raising | **PASS (visual review of still frames)** | Drawn by code as vector figures. Reviewed beat by beat in screenshots. Motion smoothness was **not** judged by a person watching it live. |
| 4 | English script complete; captions legible; narration controls; audio sync; import and manual modes | **PASS for controls and mechanics; sync by ear NOT TESTED** | I1–I13, J1–J3. Narration files load and play, the picture clock follows the audio, captions show the exact script line. I could not listen. |
| 4b | Sound effects do not play over live singing | **PASS by design (code review)** | No music or effects run during a round. Short sounds play only for word reveal, a result, the countdown and the winner. Not verified by ear. |
| 5 | Countdown reveals first word only after host start; all 60 prompts readable at 16:9 and phone landscape, including MAGPAKAILANMAN; no future word shown | **PASS** | C1, C2, L1, L2 (all 60 words fit at 1920×1080, 844×390 and 667×375). Only the current word is in the page. |
| 6 | Recognition does not score; incorrect lets another group try; one attempt per group; max one point per round; undo/correction without negative or duplicate points | **PASS** | R1–R3, R9–R11, R14, U1–U5, D1–D3, X5. |
| 7 | Skip/no-point rotate all four lines like scored rounds; rotation waits for host; position cycles 1–10; nothing advances during singing or on timer end | **PASS** | R4–R8, R12–R17, M5. The screen waits for the host (R7). |
| 8 | Tenth point announces winner and stops scoring; undo/correction around the threshold; replay intro during play; reset confirmation; new session | **PASS** | X1–X6, U2–U5, I10, I11, Z1–Z3, FIN1–FIN4. |
| 9 | Timer off by default, starts on reveal if on, pause/resume, advisory time-up | **PASS** | M1–M5. |
| 10 | Default order, shuffle, custom word, exhaustion; target stays 10 | **PASS** | A1–A3, B1–B4 (60 shuffled rounds used 60 different words). |
| 11 | Names editable; keyboard / mouse / touch controls; host notes hidden from audience; typing in boxes does not trigger actions | **PASS for keyboard and mouse; real touch NOT TESTED** | N1, N2, K1, K2, H1, H2, O1, O2. Touch was only checked by phone-size screens and button sizes (44 px tall), not on a real phone. |
| 12 | Reload recovery and export/import described and tested; no false storage guarantee | **PASS** | P1, P2, Z3–Z8, FIN4. Blocked storage was simulated (Z6, Z7): the app still works and warns. |
| 13 | Opens from disk offline; all assets local; no remote dependencies | **PASS in this environment; real Wi-Fi-off test NOT TESTED** | F1: zero network requests other than local files. |
| 14 | Preview and offline package delivered; host guide and test report included | **PASS** | See section 6. |

## 4. NOT TESTED / known limits (please read)

1. **Narration was never listened to.** The voice is AI-generated. I verified the files exist, load, play, and that the intro follows them. I did not check how it sounds, or whether each picture lands exactly on the spoken words. The sync is built so the picture follows the audio clock, and the sound-effect timings were set by calculation. **Please watch and listen to the whole intro once before the event** and use Manual narration or Import if anything feels off.
2. **Sound effects and music** (made in the browser) were not heard. Volume balance between music and narration was set by numbers only.
3. **Browsers:** only Chromium was tested. Firefox, Safari, Edge and real Chrome on a laptop were not tested.
4. **Real devices:** no real phone, tablet, projector or TV. Touch gestures were not tested. Fullscreen (F key) cannot be tested without a real display; there is a message if the browser blocks it.
5. **Offline:** tested as "no network requests", not with the laptop's Wi-Fi turned off.
6. **Performance** on an old or slow laptop was not measured. There is a Reduced motion setting.
7. **Saved game:** uses the browser's local storage. Some browsers block it for files opened from disk, in private windows, or after clearing data. The game warns you and offers a backup file. Always keep a backup for a real event.
8. **Single window:** there is no separate second "audience window". Use fullscreen on the projector; the Game Master panel is closed by default and the button bar fades when the mouse is still.
9. **The "4 Pics, 1 Word — Christian Edition" game was not available,** so the same look could not be copied from it. The style (dark navy, cyan, gold, bold type) follows the brief.
10. **Published preview page:** the preview is hosted in a sandbox. Saving, downloads and fullscreen may be limited there. The downloadable files are the main deliverable.

## 5. Bugs found during testing and fixed

| Bug | How it was found | Fix |
|---|---|---|
| Pressing Enter in the "Undo?" box chose **Cancel** instead of **Undo** | U2 / U5 failed | The primary button now gets the focus (for danger boxes such as Reset, Cancel is focused on purpose, so Enter is the safe choice). |
| The bottom button bar stayed on screen over the Game Master panel | Screenshot check, test H2 | Bar is now hidden while the panel is open. |
| The gear button (top corner) did nothing | O2 failed on phone-size screen | Button is now wired. Retested at 844×390 and 667×375. |
| Team names too long overlapped the scoreboard / lane chips / demo scoreboard | Screenshots | Font size now shrinks with the name length. |
| "THINK. RUN. SING!" words overlapped in the last intro frame | Screenshot | Re-spaced. |

## 6. Delivered files

`index.html`, `audio/n01.mp3 … n14.mp3`, `sing-it-christian-edition-standalone.html` (one file, audio inside), `README.md`, `TEST-REPORT.md`, `src/` and `build.js` (source), and a ZIP of the package.

## 7. Full list of automated checks

All results are from the final tested build. IDs that appear twice in the work were re-run after a fix and show the latest result.

| ID | Check | Result | Notes |
|---|---|---|---|
| W1 | Word bank has 60 words (30 English / 30 Tagalog), all unique, first JESUS, last MAGPAKAILANMAN | PASS | [60,30,30,60] |
| W2 | Every word text appears in the brief exactly | PASS |  |
| V1 | Welcome screen shown first | PASS |  |
| N1 | Names dialog opens on first start | PASS |  |
| N2 | Group names saved and shown on scoreboard | PASS |  |
| C1 | Countdown starts only when host presses start; shows 3/2/1 | PASS |  |
| C2 | After GO the first word is revealed (round 1 open) | PASS |  |
| R1 | Recognizing a group never scores | PASS |  |
| R2 | Correct after recognition gives exactly +1 to that group | PASS |  |
| R3 | Repeated Correct/Incorrect presses cannot double-score | PASS |  |
| R4 | Rotate screen appears after result card | PASS |  |
| R5 | Rotate screen says ROTATE PLAYERS! | PASS |  |
| R6 | No scoring while on rotate screen (keys 1-4/C ignored) | PASS |  |
| R7 | Next round does not appear by timer (still rotate after wait) | PASS |  |
| R8 | Host confirm reveals next word; shared front position advanced to 2 | PASS | pos=2 |
| R9 | Incorrect clears recognition, round stays open, no point | PASS |  |
| R10 | A group that already tried cannot be recognized again | PASS |  |
| R11 | Another active group can score after an incorrect attempt (max 1 point/round) | PASS |  |
| R12 | Skip word ends round with no point and goes to rotate | PASS |  |
| R13 | Front position advances after skipped round (now 4) | PASS | pos=4 |
| R14 | All four groups incorrect: round ends with no point, rotate screen | PASS |  |
| R15 | No-point ends the round and requires rotation | PASS |  |
| R16 | Front position after 5 completed rotations = 6 | PASS | pos=6 |
| R17 | Front position wraps 10 -> 1 | PASS | pos=1 rounds=11 |
| P1 | Reload restores rounds, scores, phase and names | PASS | {"view":"round","phase":"round","sc":[1,0,1,0],"rounds":11,"open":true,"pos":1,"win":null,"rec":0,"att":0} |
| P2 | Names restored after reload | PASS |  |
| X1 | Nine points: no winner yet | PASS |  |
| X2 | Reaching 10 shows result then winner | PASS |  |
| X3 | Winner screen shows WINNER!, CONGRATULATIONS, group name, 10 POINTS | PASS | WINNER! / CONGRATULATIONS, / FAITH GROUP / 10 POINTS |
| X4 | After winner, scoring keys do nothing | PASS |  |
| X5 | Correcting the winning round to no point removes winner and game is playable (rotate screen) | PASS |  |
| X6 | Play continues after correction | PASS |  |
| U1 | Undo asks for confirmation | PASS |  |
| U2 | Undo removes the last point and restores the round | PASS | {"view":"round","phase":"round","sc":[9,0,0,0],"rounds":11,"open":true,"pos":1,"win":null,"rec":0,"att":0} |
| U3 | Scoring again reaches 10 and winner returns | PASS |  |
| U4 | Cancelling the undo dialog changes nothing | PASS |  |
| U5 | Undo after a win returns to a playable round | PASS |  |
| T1 | No forbidden wording (champion/kampeon/championship/first/next/final game) in page | PASS |  |
| E1 | No console/page errors in rules flow | PASS |  |
| H1 | H opens the game master panel | PASS |  |
| S1 | Song title saved to private log | PASS |  |
| K1 | Shortcuts are ignored while typing in an input | PASS |  |
| H2 | Dock is hidden while the host panel is open (no overlap) | PASS | re-tested on the fixed build: Dock hidden while host panel open |
| S2 | Duplicate song title shows a warning | PASS | re-tested on the fixed build: Duplicate song title shows a warning |
| D1 | Edit-round dialog opens | PASS |  |
| D2 | Edit asks for confirmation | PASS |  |
| D3 | Edited round recalculates scores | PASS | [1,0,0,1] |
| B1 | Shuffle: 60 rounds use 60 different words (no repeats) | PASS | 60 rounds, 60 unique |
| B2 | Shuffle actually changes the order | PASS |  |
| B3 | When all words are used, host is told and nothing repeats silently | PASS |  |
| B4 | Restart word list restores playable state | PASS |  |
| A1 | Custom word added; duplicates and blanks refused | PASS |  |
| A2 | Without shuffle the first word is JESUS and order follows the bank | PASS |  |
| A3 | Second word is PANGINOON | PASS |  |
| M1 | Timer is hidden by default | PASS |  |
| M2 | Timer shows when enabled | PASS |  |
| M3 | Timer pauses when a group is recognized | PASS | 5 vs 5 |
| M4 | Space resumes the timer | PASS | 5 -> 3 |
| M5 | Timer reaching 0 does not score or end the round | PASS |  |
| K2 | Held-key repeats are ignored | PASS |  |
| Z1 | Reset asks for confirmation | PASS |  |
| Z2 | Cancelling reset keeps scores | PASS |  |
| Z3 | Confirming reset clears rounds and scores | PASS |  |
| Z4 | Importing a backup restores scores | PASS | re-tested on the fixed build: Import restores scores {"sc":[1,0,0,0],"n":1} |
| Z5 | Invalid backup text is refused safely | PASS | re-tested on the fixed build: Invalid backup refused |
| Z6 | Blocked localStorage: app still loads and warns host | PASS | This browser is blocking auto-save. Use “Save, load & reset” in the game master  |
| Z7 | Game still playable with storage blocked | PASS |  |
| E2 | No uncaught errors with storage blocked | PASS |  |
| L1 | Longest word (MAGPAKAILANMAN) fits inside the word card | PASS | {"w":1425,"fs":"130px","card":1600} |
| I1 | Intro starts from welcome screen | PASS |  |
| I2 | Recorded narration clips load from audio/ folder | PASS | ready |
| I3 | Intro clock advances and narration plays (clip 1 or 2) | PASS | {"t":7.124545,"pl":true,"cur":1,"st":"ready","cap":"Four groups. Ten players in each group. Form a single-file line behind your designated starting ma |
| I4 | Caption text is the approved script line | PASS | Four groups. Ten players in each group. Form a single-file line behind your designated starting mark. |
| I5 | Pause freezes the intro | PASS |  |
| I6 | Resume continues the intro | PASS |  |
| I7 | Next beat jumps ahead | PASS | beat 2 |
| I8 | All 13 beats render without errors | PASS |  |
| I9 | Intro end moves to ready screen with Start countdown (not auto-starting) | PASS | ready |
| I10 | Replaying the intro mid-game does not change scores | PASS |  |
| I11 | Skipping returns to the game where it was | PASS | rotate |
| I12 | Manual mode: beat plays then waits for host (no audio) | PASS | re-tested on the fixed build: Manual mode waits at end of beat, no audio {"w":true,"k":0,"pl":false} |
| I13 | Manual mode: N advances to next beat | PASS |  |
| E3 | No errors during intro tests | PASS |  |
| J1 | Importing an MP3 shows adjustable cue fields (14) | PASS | cues=14 |
| J2 | Cue edit is stored | PASS |  |
| J3 | Intro runs with imported audio | PASS |  |
| E4 | No errors with imported audio | PASS |  |
| Q1 | Follows OS reduced-motion preference | PASS |  |
| Q2 | Rotate screen renders under reduced motion | PASS |  |
| O1 | Phone landscape (844x390): dock buttons are tappable size (>=40px high) | PASS | [[144,44],[89,44],[143,44],[100,44]] |
| O2 | Host panel opens on phone landscape | PASS | re-tested on the fixed build: Host button opens panel at 844x390 |
| F1 | No network requests other than local files (works offline from disk) | PASS |  |
| Z8 | Backup file import asks to confirm and restores | PASS | Backup file import asks to confirm and restores |
| L2_1 | All 60 words fit the word card at 1920x1080 | PASS | All 60 words fit the word card at 1920x1080 |
| E5_1 | no errors | PASS | no errors |
| L2_2 | All 60 words fit the word card at 844x390 | PASS | All 60 words fit the word card at 844x390 |
| E5_2 | no errors | PASS | no errors |
| L2_3 | All 60 words fit the word card at 667x375 | PASS | All 60 words fit the word card at 667x375 |
| O2_2 | Host button opens panel at 667x375 | PASS | Host button opens panel at 667x375 |
| E5_3 | no errors | PASS | no errors |
| W3 | Demo word SONG is not in the scored bank | PASS | Demo word SONG is not in the scored bank |
| W4 | Unique IDs and unique normalized prompts {"ids":60,"norm":60} | PASS | Unique IDs and unique normalized prompts {"ids":60,"norm":60} |
| FIN1 | 9 rounds scored; rotation each round; position — {"v":"round","sc":[9,0,0,0],"pos":10,"w":null,"n":10} | PASS | final regression on the shipped build |
| FIN2 | Tenth point -> winner, stops | PASS | final regression on the shipped build |
| FIN3 | Undo (Enter confirms) returns to playable round | PASS | final regression on the shipped build |
| FIN4 | Reload keeps the game | PASS | final regression on the shipped build |
| FIN5 | No errors | PASS | final regression on the shipped build |
