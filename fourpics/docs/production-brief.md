# Claude Code / Claude Artifacts — Complete Game Production Brief

## 4 Pics, 1 Word — Christian Edition

**Event:** 2026 Christian Christmas Thanksgiving  
**Date:** Saturday, December 19, 2026  
**Theme:** The Sound of Salvation  
**Format:** Four teams of ten players; race to ten points  
**Language:** Tagalog narration and mechanics; English puzzle answers

## Execution instructions for Claude (phone-first workflow)

The requester is working on an Android phone and cannot run terminal commands or manually manage a desktop project during preparation. Do the implementation, asset preparation, testing, and packaging in your available environment. Build an actual functional game, not a design mockup, plan, or a code snippet that the requester must assemble. The final event playback will be on a laptop connected to a projector; also make the preview usable on a phone in landscape orientation.

### Build target and deliverables

1. Primary deliverable: an original, full-screen, interactive HTML/CSS/JavaScript game. Prefer vanilla browser technologies with no framework or network dependency at runtime. The offline export should open directly from a local `index.html` in a current desktop browser without a build step, server, credentials, or internet. If using separate local assets, use relative paths, ordinary scripts (avoid local-file fetch/module restrictions), and provide all required files in one downloadable ZIP. Alternatively, provide a self-contained HTML file with embedded assets if its size is practical. Do not require the requester to deploy to Netlify or GitHub just to play the game.
2. Provide a working artifact preview or hosted preview if supported, plus the actual offline package or exportable source. An online preview alone is not evidence of offline functionality. If using Claude Code and it requires a repository, use the available project environment; do not invent a repository or assume one exists. If unable to create downloadable files, clearly identify the limitation and supply the most complete export that the environment can actually produce.
3. Include all 55 puzzles in the approved sequence, each with exactly four distinct visual clues, plus the four-image demonstration. Store the question bank in a local data structure and derive letter boxes from each answer, rather than manually setting inconsistent counts. Images must be correctly matched to the clues, large, visually clear, and locally bundled. Use appropriately licensed photographs or original illustrations; do not use emoji, text descriptions, fake image paths, or remote hotlinks as substitutes. A genuine original illustration is acceptable when a photo is impractical. Include an asset-source/credit manifest where relevant. Do not pretend that missing images have been created or downloaded.
4. Implement a standalone animated blueprint intro with the exact Tagalog script below, including replay, skip, mute and a manual start for the 3-2-1-GO countdown. If capable of producing a natural Tagalog audio recording, include it as a local audio file and synchronize the visuals to its actual duration. Otherwise include a prominent local MP3/WAV import option, the exact narrator script, and a manual narration mode. Do not rely on an online TTS service or the presence of a Tagalog system voice for offline playback. Use original music or licensed tracks; no copied television audio or branding. Audio playback should start after a user gesture to comply with browser autoplay restrictions.
5. Make the four-picture audience view truly presentation-ready: 16:9, legible from a distance, four equally sized large clues, answer letter boxes, question number, timer and unobtrusive scores. No answer leakage, no visible host-only key. Provide a discreet host-control overlay with a keyboard toggle and hide it during projection. A separate synced audience window is welcome only if it is tested in the actual delivery mode; do not make it essential to gameplay. Support mouse, keyboard and touch, with clear next/previous/reveal/start/pause controls. Use a user-triggered fullscreen button, with graceful fallback when the browser disallows fullscreen.
6. Maintain one score record per puzzle, derive team totals from those records, prevent duplicate awards and allow correction/undo. Stop the timer on answer reveal, scoring, or time-up; time-up must not advance the question automatically. Stop scoring when a team reaches ten, show the winner, and require confirmation before resetting. Preserve scores, question index and relevant state on reload where browser storage is available; handle unavailable storage without breaking the game. For offline playback, test the extracted local file directly if your environment supports that test. Keep the winning target at ten even if the bank is exhausted.
7. Deliver a concise host guide (`README.md` or printable equivalent): open the offline game, connect the projector, set the team names, start/replay/skip intro, import narration if needed, start timer, judge answers, reveal, award/undo points, advance, handle a tie/unscored round, recover after a reload, and reset. Include keyboard shortcuts and the private answer key. No game sequence number or words implying the game comes first, next, or last. Use "mananalo sa larong ito" or "Panalo!" rather than "kampeon" or championship wording.

### Implementation and quality checks

- First make the game engine and animated intro functional, then populate every approved puzzle and all corresponding local assets. Use the brief below as the source of truth; do not stop after a sample or a plan. Keep all work in the same project.
- Validate automatically that there are 55 unique question IDs, 55 nonempty answers, four picture assets per question, correct letter counts, no missing asset files, and a complete reveal state for each question. Check visual clue legibility manually where possible. Test with the projected 16:9 layout and a mobile landscape preview.
- Exercise the timer, pause/resume, time-up, reveal, point assignment, undo/correction, duplicate-award prevention, round navigation, reload recovery, reset confirmation, and victory at ten. Report actual test results and any untested features; never claim testing or voice/audio generation that did not occur.
- If any part exceeds your environment's capabilities, continue completing the supported parts, explicitly list unresolved assets/features, and do not label the result fully event-ready until those are resolved. Do not reduce the approved question count or replace the four-picture requirement to save time.

The following complete game brief contains the approved rules, storyboard, narration, exact puzzle data, answer key, and visual specifications. Apply it in full. Where it describes a static slide deck fallback, treat that as secondary to the interactive HTML game, not as the primary deliverable.

## Your role and required deliverable

Act as an experienced live game-show presentation designer, motion designer, and interactive presentation developer. Create the entire finished, playable presentation for a Christian Christmas Thanksgiving celebration. This is not a concept deck, static mood board, or proposal. Build the complete game using every one of the 55 approved puzzles in the exact order supplied below, including actual visual clues, answer reveals, rules sequence, countdown, and winner screen.

The opening should be inspired by the dramatic animated challenge blueprints of Minute to Win It: energetic title reveal, blueprint-like animated visual demonstrations, a confident announcer, escalating sound effects, and a countdown. Create an original visual identity. Do not copy the TV show's logo, soundtrack, branded footage, or exact graphics.

Use a full-screen, widescreen 16:9 interactive presentation if the environment supports it. A portable, self-contained HTML presentation with local assets is preferred because the game master can control timing and answers live. If that is not supported, produce a complete slide deck with one question slide and one answer slide for every puzzle, a mechanics intro, countdown, and winner slide. Provide manual scoring/timing instructions when interactive features cannot be implemented. Do not claim a feature is working unless it is actually implemented. Do not substitute an outline for the actual playable presentation.

## Audience and tone

- Christian fellowship celebration with youth, adults, and senior brethren.
- Fun, fast, exciting, family-friendly, and respectful of Scripture.
- Easy to moderate overall, with a few more challenging puzzles for later rounds.
- Keep the humor in the clever visual wordplay, not in mocking biblical subjects.
- English answers; Tagalog game instructions and narration. Familiar English terms such as game, round, team, whiteboard, and points may be retained naturally.

## Game mechanics (final)

1. Four groups of ten players participate simultaneously (40 players).
2. Exactly four pictures are displayed for each puzzle. Blank letter boxes show the length of the intended answer.
3. Once all four images are visible, the host starts a 20-second countdown.
4. Each group discusses the puzzle, writes a single answer on its whiteboard, and raises it for the game master.
5. The first team to raise a whiteboard with the correct answer earns one point. The game master judges the order.
6. Each group may submit only once per puzzle. An incorrect submission earns no point; the other eligible teams may continue until the countdown ends.
7. If time expires without a correct answer, reveal the answer, award no points, and continue. If two correct submissions are genuinely simultaneous and the order cannot be determined, declare the round unscored and proceed to the next puzzle.
8. The first group to reach ten points wins. Stop the game immediately and show the winner screen.
9. A total of 55 puzzles is prepared. There can be at most 37 scored rounds before one group reaches ten points, so this bank provides 18 additional puzzles for unscored rounds or reserves. If all 55 puzzles are exhausted before a team reaches ten, the host may run extra sudden-death questions manually; do not automatically change the winning target.
10. Use the intended biblical or Christian spelling when a rebus uses a sound-alike word. The host may accept a pronunciation-equivalent spoken guess only after the intended written answer is confirmed. Do not accept an unrelated homophone as the final answer.

Equipment: projector or LED screen, laptop, charger, microphone, four whiteboards, four markers, erasers, scorekeeper, and ten individual prizes for the winning team. Use manual host adjudication, not automatic recognition of players' answers.

## Visual direction

Create a polished, cinematic, original game-show visual system. The intro can use dark navy, luminous cyan blueprint lines, fine grid patterns, metallic gold accents, smooth animated outlines, and dramatic typography. Add subtle Christmas details (warm gold lights or restrained festive accents) without making the clue area busy. Carry the event theme, THE SOUND OF SALVATION, into the title and closing screen. The question screens should prioritize visibility over decoration.

- Use 16:9 widescreen, high contrast, generous image sizes, crisp typography, and no tiny labels.
- The 4-picture grid must be the largest element on screen: four equal panels in a 2-by-2 arrangement.
- Use clear, realistic photographs or consistent tasteful illustrations for biblical scenes. Do not use awkward AI-looking imagery, deformed hands, watermarks, clutter, or illegible text.
- For rebus puzzles, put the first two pictures across the top and the last two across the bottom. These often represent two sound or word components. Do not put a plus sign between the pictures or reveal the clue logic during the question.
- Use letters, digits, or brief intentional clue text only when explicitly specified in the bank. Never put the complete answer, explanatory captions, image filenames, or other unintended answer hints on a question screen.
- Use exactly the four specified clue concepts in each puzzle. There are 220 picture positions in total. Use distinct visual depictions, not repeated copies of a single picture. Source appropriately licensed images or create original images. No placeholder emojis, missing image boxes, text-only substitutions (except specified letter/digit clue images), or external image URLs that can break during the live event. Bundle/embed assets for offline playback when possible.
- Use symbolic, respectful imagery where it works best; no graphic violence, no distracting depictions, and no inappropriate visuals.
- Make answer boxes large enough to remain legible for all answer lengths, including 12-letter words.

## Opening sequence: animated game blueprint

Create a standalone, order-neutral, continuous, approximately 45–65 second host-controlled introduction. Do not label this game with a sequence number or refer to it as the first, next, or final game; the event game order is not yet confirmed. Let the actual narration pace determine the exact duration. Provide an option to replay or skip it. The narrator should sound like an energetic Filipino game-show announcer, confident and slightly dramatic, not like a robotic instructional video.

| Scene | Visual/motion direction | Main on-screen text |
|---|---|---|
| 1 | Animated blueprint lines form the title, accented by a gold light sweep. | 4 PICS, 1 WORD / CHRISTIAN EDITION |
| 2 | Four clusters of ten simple player figures assemble, or four team icons with a clear x10 label. | 4 GRUPO / TIG-10 MANLALARO |
| 3 | Four empty picture panels appear and fill with generic demonstration visuals; answer boxes appear underneath. Use a non-scored demo not in the bank. | 4 NA LARAWAN / 1 SALITA |
| 4 | Demonstrate picture association and sound-alike wordplay through a generic sample such as KEY + BOARD = KEYBOARD, using two distinct keys and two distinct boards. | HULAAN ANG SALITA |
| 5 | A large digital timer animates from 00:20. | 20 SEGUNDO |
| 6 | Show teamwork, writing on a whiteboard, and raising the board. | MAGTULUNGAN / ISULAT / ITAAS |
| 7 | A correct submission lights up and a score increases by one. | TAMANG SAGOT = +1 PUNTO |
| 8 | Display one submission per group per round. Show a wrong answer fading while other teams continue. | ISANG SAGOT BAWAT GRUPO |
| 9 | One team's score progresses to ten, followed by a trophy reveal. | UNANG MAKA-10, PANALO! |
| 10 | Short dramatic ready screen and host-triggered 3-2-1-GO countdown. | HANDA NA BA? / 3 / 2 / 1 / GO! |

The demonstration puzzle is not scored and is separate from the 55-question bank. Use exactly four images for the demo too. Do not reveal any actual game question in advance.

## Final Tagalog voice-over script

Read the following script exactly, with natural emphasis and brief dramatic pauses. Speak numbers naturally in Tagalog. Do not read the bracketed stage direction aloud.

> **Four Pics, One Word: Christian Edition!**
>
> Apat na grupo. Sampung manlalaro sa bawat grupo.
>
> Sa bawat round, apat na larawan ang ipapakita sa screen. Ang inyong misyon ay hulaan ang iisang salita na nag-uugnay sa mga larawang ito.
>
> Maaaring ito ay isang salita, pangalan ng tauhan sa Bibliya, o kombinasyon ng mga salitang mabubuo mula sa mga larawan.
>
> Mayroon lamang kayong dalawampung segundo upang makapagbigay ng sagot.
>
> Magtulungan, isulat ang inyong sagot sa whiteboard, at agad itong itaas.
>
> Ang unang grupong makapagbigay ng tamang sagot ay makakakuha ng isang punto.
>
> Tandaan, isang sagot lamang ang maaaring ibigay ng bawat grupo sa bawat round.
>
> Ang unang grupong makaipon ng sampung puntos ang mananalo sa larong ito!
>
> Handa na ba ang lahat?
>
> Maging mabilis. Maging mapanuri. Magtulungan.
>
> **Let the challenge begin!**
>
> [Narration ends. Host triggers countdown; optional announcer counts: Tatlo… Dalawa… Isa… GO!]

Audio direction: original suspenseful instrumental music, a light electronic build, gentle timer ticks (optionally more urgent in the last five seconds), correct-answer chime, time-up sound, and celebratory winner sting. Music must remain lower than the narration. Use original, royalty-free or otherwise licensed audio, not the show's actual music. Provide a mute toggle. If voice generation is unavailable, leave the script in a separate narrator/audio track plan and allow manual narration or local audio import. Do not use an English voice-over instead of the requested Tagalog.

## Live game interface and screen flow

### Host setup

Allow four team names to be edited before the game. Default to GROUP 1, GROUP 2, GROUP 3, GROUP 4. All scores start at zero. Suggested distinguishable team accent colors: blue, green, amber, violet. Colors must not affect clue interpretation.

### Question screen

- Small header: 4 PICS, 1 WORD / QUESTION 01 OF 55 (update on each question).
- Large central 2-by-2 image grid. All four pictures must load fully before the clock is started.
- Blank boxes matching the answer letter count, with no scrambled letters.
- Large countdown from 20 to 0 seconds, manually started by the host. No visible answer before the host reveals it.
- Small readable scoreboard if it does not compete with the pictures; otherwise use a separate scoreboard scene or host panel.
- Keep the audience screen free from host instructions, clue explanations, answer key, or upcoming answers.

### Answer reveal

On host command, stop the clock and reveal the correct answer in the letter boxes with a short animation. Retain the four pictures. For rebus puzzles, the host may optionally reveal the short connection beneath the answer (e.g., HE + BREW) only after the answer is shown. For association puzzles, display the concise connection from the bank only after reveal, if requested. Do not auto-reveal immediately when a team raises a board; the host needs time to judge submissions.

### Scoring and host controls

- Fullscreen and clear presentation controls.
- Start / pause / resume 20-second timer; reset timer; reveal answer; next question; previous question for recovery.
- Select which team earned the current point, award a maximum of one point per puzzle, undo/correct the award, or mark the round unscored. Only the host controls scoring. Going back or replaying a slide must not allow accidental double points.
- When the timer reaches zero, indicate TIME'S UP and wait for the host to reveal and proceed. Do not automatically advance.
- Keep a persistent score during play. When one group reaches ten, show an immediate winner screen with its group name, score, trophy, and restrained celebratory animation. Require confirmation to reset the entire game.
- If keyboard shortcuts are implemented, provide a simple host help panel and avoid keys that accidentally award points while editing team names. Keep all scoring controls and host-only information hidden from the projected audience when possible. If a separate host panel is unavailable, provide a discreet toggle or an external printed key and manual scoreboard.
- Provide a visible return-to-title or exit option for technical recovery. Game should not require an internet connection during live playback if exported locally.

## Approved final question bank (55 puzzles)

This table is the production source of truth. Each row supplies exactly four distinct picture concepts, in presentation order, the answer, its number of letters, and optional host-only reveal logic. Do not print the type or reveal logic on question slides. Do not add, remove, substitute, reorder, or combine clue panels without approval. The exact visual framing is your creative responsibility, but the depicted concept must stay faithful to the table.

| # | Answer | Letters | Type | Picture 1 (top left) | Picture 2 (top right) | Picture 3 (bottom left) | Picture 4 (bottom right) | Host-only reveal logic |
|---:|---|---:|---|---|---|---|---|---|
| 01 | HEBREW | 6 | Rebus | Portrait of an adult man | Portrait of a young boy | Coffee visibly brewing in a glass pour-over brewer | Tea visibly brewing in a transparent teapot | HE + BREW |
| 02 | NOAH | 4 | Character | Large wooden ark on floodwater | Rainbow over a landscape | Pairs of animals walking together | Heavy rain and flooded land | The ark, the flood and the rainbow |
| 03 | FORGIVE | 7 | Rebus | Exactly four red apples | A hand showing exactly four fingers | A person handing a wrapped gift to another | A hand giving money to someone | FOUR + GIVE |
| 04 | PRAYER | 6 | Association | Hands clasped in prayer | Person kneeling in prayer beside a bed | Person with eyes closed and hands clasped | Family bowing their heads before a meal | Four ways people pray |
| 05 | ADAM | 4 | Rebus | A large capital A on an alphabet block | Capital A on a simple flashcard | Large concrete water dam | Beaver dam across a stream | A + DAM |
| 06 | DAVID | 5 | Character | Ancient leather sling holding a stone | Small ancient harp | Sheep in a pasture | Royal golden crown | Shepherd, musician, giant-slayer and king |
| 07 | KINGDOM | 7 | Rebus | King seated on a throne | King playing card with a visible K | Large domed building roof | Clear glass dome covering an object | KING + DOME (sound-alike) |
| 08 | BETHLEHEM | 9 | Association | Humble stable with a manger | Bright star above a nighttime landscape | Shepherds with sheep at night | Ancient Judean hill town at dusk | The birthplace of Jesus |
| 09 | AMEN | 4 | Rebus | A wooden capital A | A large capital A on a card | Group of adult men standing together | Two men in conversation | A + MEN |
| 10 | MOSES | 5 | Character | Baby in a woven basket among river reeds | Bush burning without being consumed | Two stone tablets | Sea divided with a dry path | The story of Moses |
| 11 | BELIEVE | 7 | Rebus | Honeybee on a flower | Bumblebee in flight | Person leaving a house through the doorway | Person walking away from an office exit | BEE + LEAVE (sound-alike) |
| 12 | PRAISE | 6 | Association | Hands playing a tambourine | Choir singing together | Congregation raising hands | Pair of musical cymbals being played | Expressing praise to God |
| 13 | RAINBOW | 7 | Rebus | Heavy rain falling outdoors | Raindrops on a window | Decorative ribbon bow | Archery bow without an arrow in flight | RAIN + BOW |
| 14 | DANIEL | 6 | Character | Lion with a full mane | Rocky den with lions inside | Man kneeling in prayer beside an open window | Ancient royal decree scroll with a seal | Daniel in the lions' den |
| 15 | ABEL | 4 | Rebus | A capital A on an alphabet block | Capital A on a classroom card | Small metal handbell | Large bell hanging in a tower | A + BELL (approximate sound) |
| 16 | JERICHO | 7 | Association | Ram's horn trumpet | Ancient fortified city walls | People marching in a line around a city | Collapsed stone walls | The fall of Jericho |
| 17 | THANKSGIVING | 12 | Rebus | A simple card saying THANK YOU | Person expressing gratitude with a hand over the heart | Person giving a wrapped present | Hands giving a food donation | THANKS + GIVING |
| 18 | JONAH | 5 | Character | Wooden sailing ship | Very large fish in the sea | Stormy ocean with dark clouds | Ancient walled Near Eastern city | Jonah and the great fish; Nineveh |
| 19 | EDEN | 4 | Rebus | Capital E on a wooden alphabet block | Capital E on a simple flashcard | Lion resting in a rocky den | Bear inside its den | E + DEN |
| 20 | BAPTISM | 7 | Association | River with calm shallow water | Church baptismal pool | Person being immersed in water with assistance | Person emerging from the water in a baptism ceremony | Water baptism |
| 21 | BIBLE | 5 | Rebus | Person waving goodbye at a doorway | Person waving goodbye from a departing vehicle | Bull standing in a field | Close-up of a bull with horns | BYE + BULL (sound-alike) |
| 22 | SAMSON | 6 | Character | Man with very long hair | Broken ropes on the ground | Two ancient stone pillars | Donkey jawbone on the ground | Samson's strength and story |
| 23 | PASSOVER | 8 | Rebus | Runner passing a relay baton | Person passing a ball to another player | Athlete jumping over a hurdle | Bridge passing over a river | PASS + OVER |
| 24 | FAITH | 5 | Association | Tiny mustard seeds held in a hand | Ancient shield | Person walking on water | Elderly man looking up at a sky full of stars | Mustard seed, shield of faith and acts of faith |
| 25 | HOLY | 4 | Rebus | Round hole in a piece of wood | Hole in the ground | Capital E on a card | Capital E on an alphabet block | HOLE + E (sound-alike) |
| 26 | JOSEPH | 6 | Character | Colorful long coat | Sun, moon and stars together | Sacks of grain | Ancient Egyptian palace interior | Joseph, son of Jacob |
| 27 | FIRSTBORN | 9 | Rebus | Gold first-place medal with number 1 | Winner standing on podium marked 1 | Newborn infant wrapped in a blanket | Newly hatched chick beside its eggshell | FIRST + BORN |
| 28 | MIRACLE | 7 | Association | Sea parted to reveal dry ground | Five loaves and two fish beside baskets | Person receiving sight with joyful expression | Water being poured beside jars of wine | Examples of biblical miracles |
| 29 | ELI | 3 | Rebus | Capital E on an alphabet block | Capital E on a flashcard | Pinocchio with a long wooden nose | Person hiding the truth, fingers crossed behind their back | E + LIE |
| 30 | PETER | 5 | Character | Fishing net with fish | Rooster crowing | Pair of large antique keys | Small fishing boat by the shore | Peter the apostle |
| 31 | FISHERMAN | 9 | Rebus | Person fishing with a rod at a lake | Person casting a fishing net | Portrait of an adult man | Group of men standing together | FISHER + MAN |
| 32 | MANNA | 5 | Association | Desert campsite at dawn | Small white flakes scattered on dry ground | Basket containing small pale bread-like flakes | Israelites gathering small pale flakes from the ground | Food provided in the wilderness |
| 33 | BEHOLD | 6 | Rebus | Honeybee on a flower | Bumblebee in flight | Person holding a baby | Person holding a book in both hands | BEE + HOLD |
| 34 | ESTHER | 6 | Character | Queen's royal crown | Golden royal scepter extended | Lavish royal banquet table | Ancient Persian palace | Queen Esther |
| 35 | BIRTHRIGHT | 10 | Rebus | Newborn baby in a hospital blanket | Mother holding her just-born baby | Arrow pointing clearly to the right | Road sign showing a right turn | BIRTH + RIGHT |
| 36 | SALVATION | 9 | Association | Wooden cross on a hill | Life preserver ring | Broken chains | Shepherd rescuing a lost sheep | Being saved and delivered |
| 37 | CAIN | 4 | Rebus | Walking cane | Sugarcane stalks | Ancient farmer offering harvested crops | Two ancient brothers arguing, without violence | CANE (sound-alike) plus clues from Cain's story |
| 38 | GOLIATH | 7 | Character | Towering armored warrior beside a much smaller figure | Ancient heavy helmet and armor | Large ancient spear | Small smooth stone in a hand | The giant faced by David |
| 39 | SUNDAY | 6 | Rebus | Bright sun in a clear sky | Sunrise above mountains | Calendar with one date circled and no weekday label | Sunny daytime scene with a clock showing noon | SUN + DAY |
| 40 | PEACE | 5 | Association | White dove | Olive branch | Two people shaking hands after a disagreement | Calm lake at sunrise | Peace and reconciliation |
| 41 | ISAAC | 5 | Rebus | Close-up of one human eye | Person pointing at their own eye | Burlap sack of grain | Large tied cloth sack | EYE + SACK (approximate sound) |
| 42 | ABRAHAM | 7 | Character | Elderly man looking up at countless stars | Ancient nomad tent | Elderly father holding a baby | Ram caught by its horns in a bush near an altar | Abraham, father of Isaac |
| 43 | FELLOWSHIP | 10 | Rebus | Church members gathered together around a table | Group of brethren sharing a meal | Large passenger ship at sea | Sailing ship in a harbor | FELLOW + SHIP; Christian companionship |
| 44 | EXODUS | 6 | Association | Ancient Egyptian pyramids in the distance | Large group of Israelites leaving Egypt | Parted sea with people walking through | Caravan journeying in the wilderness | The departure of the Israelites from Egypt |
| 45 | PROPHET | 7 | Rebus | Business chart showing profits increasing | Small business owner counting earnings | Ancient biblical messenger addressing a crowd | Elijah beside an altar with fire descending | PROFIT (sound-alike) plus biblical messenger clues |
| 46 | RUTH | 4 | Character | Woman gleaning grain in a field | Two women traveling together along a road | Bundles of barley in a harvested field | Woman holding a newborn baby | Ruth, Naomi and the harvest |
| 47 | HONEYCOMB | 9 | Rebus | Jar of golden honey | Honey dripping from a dipper | Plastic hair comb | Person combing their hair | HONEY + COMB |
| 48 | RESURRECTION | 12 | Association | Empty rock tomb | Large stone rolled away from a tomb entrance | Folded burial cloth inside a tomb | Angelic messenger beside an empty tomb | Jesus rising from the dead |
| 49 | BACKSLIDE | 9 | Rebus | Back of a person wearing a plain shirt | Arrow pointing backward | Playground slide | Water park slide | BACK + SLIDE |
| 50 | JESUS | 5 | Character | Newborn lying in a manger | Ancient carpenter's tools | Wooden cross | Empty tomb with the stone rolled away | Birth, earthly life, crucifixion and resurrection |
| 51 | CANDLESTICK | 11 | Rebus | Lit wax candle | Unlit wax candle | Small wooden stick | Person holding a thin stick | CANDLE + STICK |
| 52 | HEAVEN | 6 | Association | Symbolic pearly gates | Symbolic golden street | Angelic figures in a luminous sky | Symbolic radiant throne surrounded by light | Biblical imagery of heaven |
| 53 | LAMPSTAND | 9 | Rebus | Small oil lamp | Electric table lamp | Music stand | Microphone stand | LAMP + STAND |
| 54 | JACOB | 5 | Character | Ladder reaching toward heaven in a dream | Two newborn twins | Ancient man wrestling another figure at night | Colorful coat being given to a young man | Jacob, Esau, the dream and Joseph |
| 55 | PENTECOST | 9 | Association | Upper room filled with gathered disciples | Curtains blowing in a strong wind | Small tongues of fire above people's heads | Gathered people speaking with joyful expressions | The events of Acts 2 |

## Host-only quick answer key

Use this for printing or a private host panel. Never include the whole answer key in audience-facing navigation.

01. HEBREW (6) / 02. NOAH (4) / 03. FORGIVE (7) / 04. PRAYER (6) / 05. ADAM (4)  
06. DAVID (5) / 07. KINGDOM (7) / 08. BETHLEHEM (9) / 09. AMEN (4) / 10. MOSES (5)  
11. BELIEVE (7) / 12. PRAISE (6) / 13. RAINBOW (7) / 14. DANIEL (6) / 15. ABEL (4)  
16. JERICHO (7) / 17. THANKSGIVING (12) / 18. JONAH (5) / 19. EDEN (4) / 20. BAPTISM (7)  
21. BIBLE (5) / 22. SAMSON (6) / 23. PASSOVER (8) / 24. FAITH (5) / 25. HOLY (4)  
26. JOSEPH (6) / 27. FIRSTBORN (9) / 28. MIRACLE (7) / 29. ELI (3) / 30. PETER (5)  
31. FISHERMAN (9) / 32. MANNA (5) / 33. BEHOLD (6) / 34. ESTHER (6) / 35. BIRTHRIGHT (10)  
36. SALVATION (9) / 37. CAIN (4) / 38. GOLIATH (7) / 39. SUNDAY (6) / 40. PEACE (5)  
41. ISAAC (5) / 42. ABRAHAM (7) / 43. FELLOWSHIP (10) / 44. EXODUS (6) / 45. PROPHET (7)  
46. RUTH (4) / 47. HONEYCOMB (9) / 48. RESURRECTION (12) / 49. BACKSLIDE (9) / 50. JESUS (5)  
51. CANDLESTICK (11) / 52. HEAVEN (6) / 53. LAMPSTAND (9) / 54. JACOB (5) / 55. PENTECOST (9)  

## Final acceptance checklist

- All 55 question screens are present in the exact order above, and the 55 matching answer reveals work.
- Each scored question has exactly four separate recognizable visual clues and the correct number of blank letter boxes. Check the answer lengths against the table.
- No question accidentally shows its answer through captions, metadata, alt-text tooltips, controls, visible filenames, or the wrong asset.
- Every clue loads and remains readable on a large screen. Check hands, object counts, right-arrow direction, biblical scenes, and all letter clues carefully.
- The original Minute to Win It-inspired opening uses animated mechanics, Tagalog narration or a clearly identified narration-import/manual fallback, and a host-triggered countdown. The game uses 20 seconds per question, not 60 seconds.
- If interactive: test timer start/pause/reset, reveal, next/previous, four team score updates, unscored round, undo, prevention of double scoring, and the winner state. Verify that the game is playable offline if claimed.
- If static: create complete question and answer slide pairs, title/rules/demo/countdown/winner slides, and include simple external scoring and timer instructions.
- Verify that all music and imagery is original, licensed, or otherwise suitable for the event; list any assets that could not be supplied. Do not present a partially populated template as a finished game.
- Deliver the actual presentation and, when possible, its editable/exportable source plus a concise host operating guide. Do not merely summarize these requirements.

Make the presentation exciting, polished, reliable, and ready to run at a real church Christmas Thanksgiving event. The visual puzzles should be the main attraction, while the opening should make the participants feel as though they are about to compete in a professional game show.
