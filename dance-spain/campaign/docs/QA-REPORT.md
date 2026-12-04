# QA report · Dance Spain 2027 reels

Checked on 4 Dec 2026 on the finished MP4 files (not the parts). Every number below was measured. Anything I could not check is listed at the end.

## 1. File checks

| | V1 Feel The Rhythm | V2 Beyond The Dance Studio | V3 Give Their Passion A Passport |
|---|---|---|---|
| Length | 33.0 s | 57.4 s | 34.2 s |
| Picture | 1080×1920, 30 fps, H.264 High, yuv420p | same | same |
| Sound | AAC 48 kHz stereo | same | same |
| File size | 34.1 MiB | 63.0 MiB | 33.7 MiB |
| Loudness | −14.0 LUFS | −14.2 LUFS | −14.0 LUFS |
| Loudest peak | −1.2 dBFS | −1.4 dBFS | −1.9 dBFS |
| Black frames | none | none | none |
| Frozen picture (1 s or more) | none | none | none |
| Silent gaps (1 s or more) | none | none | none |

Social platforms play around −14 LUFS, so the reels should not be turned down or up. All peaks are under 0 dBFS, so the sound does not clip. The files are set up to start playing before they finish loading (`faststart`).

## 2. Is it real dance video?
- **Every frame is built on a real video clip.** There are no still images, no AI-made images and no slideshow.
- Red and black wipe transitions cover the picture for about 0.3 s each: V1 three wipes (about 1.0 s, 3% of the reel), V2 three (0.9 s, 1.6%), V3 one (0.3 s, 0.9%). So **at least 97% of every reel is unobscured real footage**, against the 85% asked for.
- The final call-to-action card sits over moving footage in all three reels. The picture is dimmed about 66% so the words can be read, and it keeps moving underneath.
- Average shot length: V1 1.3 s (26 cuts), V2 2.1 s (28 cuts), V3 2.6 s (13 cuts). The longest shots are the closing shots under the final card (V1 5.6 s, V2 7.5 s, V3 4.9 s), where the clip keeps moving. Cuts land on the beat of the music. The reels use zoom, speed changes and split screens.

## 3. Do the labels match the picture?

| Label on screen | What the picture shows | Result |
|---|---|---|
| FLAMENCO (all reels) | Flamenco dress and footwork, flamenco class, palmas | **Match** |
| HIP HOP (V1 9–12 s) | General studio group dance (stand-in) | **Not proven by the picture** |
| LATIN (V1 12–15 s, V2) | General studio dance (stand-in) | **Not proven by the picture** |
| LYRICAL (V1 15–18 s, V2) | Adult dancer, slow motion (stand-in) | **Not proven by the picture** |

Stand-in time inside each reel: **V1 9.0 s (27%)**, V2 4.5 s (8%), V3 3.0 s (9%). No Hip Hop, Latin or Lyrical footage could be obtained (see `SOURCES-AND-LICENSING.md`). These slots are listed in `FOOTAGE-REPLACEMENT-LIST.md`. **Replace them before posting if each label must be proven by the picture.**

## 4. Words, dates, contact
Checked on the final frames.
- Final card in all three reels: Tour Architex logo (unmodified), **DANCE SPAIN**, **MARCH 19–27, 2027**, **ALL LEVELS WELCOME**, **PAYMENT PLANS AVAILABLE** (its own red line, easy to see), **COMMENT DANCE**, **FOR MORE INFORMATION**.
- Search of every reel file, the config and the voiceover scripts found **no** "Semana Santa", no student limit, no prices, no deadlines and no instructor names.
- Nothing says the dancers are Tour Architex students, or that any clip was filmed in Madrid, Granada or Murcia. City names appear only as a list of where the trip goes.
- "9 DAYS" is correct for March 19 to 27.

## 5. Voice and captions (V2, V3)
- A voiceover is present in both reels. A speech check (ASR) heard every line correctly, including Flamenco, Madrid, Granada and Murcia.
- Captions are timed to the spoken words (the word being said is highlighted in red). Caption size is 100 px, inside the safe area, and they are hidden while a larger on-screen word or the final card would collide with them.
- The music lowers while the voice speaks and comes back in the gaps. Measured over every spoken phrase, the voice sits a median 15 dB above the music in V2 and 14 dB in V3. The quietest short phrases are 3.7 dB above (V2) and 3.8 dB above (V3), so they depend on the ducking working; please check by ear.
- `.srt` files for all three reels are in `out/`.

## 5b. Music (second version)
- New lively flamenco-pop tracks replaced the first set (see `SOURCES-AND-LICENSING.md`). A speech check found no singing or words in any of them.
- Each track's tempo was measured on the finished sound: V1 120.0 BPM, first beat 0.47 s; V2 108.1 BPM, first beat 0.53 s; V3 100.0 BPM, first beat 0.57 s. These match the beat grid the cuts were made on (120 / 0.47, 108 / 0.52, 100 / 0.57), so cuts still land on the beat.
- Each track ends on its own final chord near the end of the reel (V3's final strum lands just after the voice finishes). The end fade is short (0.25–0.4 s) so the finish is not faded away.
- **I cannot hear the music.** Beat, tempo, loudness and "no singing" were measured. Whether it feels catchy and groovy is for your ears.

## 6. Problems found and fixed during QA
| Reel | Problem | Fix |
|---|---|---|
| V1 | Dancer cut off at the frame edge in one shot | Camera focus moved |
| V1 | One soft split-screen half | Replaced with a sharper clip |
| V2 | Foreground hands in one shot | Moved to a cleaner part of the clip |
| V2 | Word block "DANCE SPAIN" ran past the right edge | Size 215 → 176. Every word block in all three reels was then checked by pixel position: none touch the edge |
| V2, V3 | Captions were too small and faded | Larger (100 px), clearer and brighter |
| V2, V3 | Captions looked washed out when they ran over the final card (the dim layer was on top of them) | The dim layer now sits behind all text |
| V3 | "COMMENT DANCE" caption showed behind the button | Captions stop before the button appears |
| V3 | Music track ended early (silence) | New 40 s track |
| All | "COMMENT DANCE" and title text too wide | Sizes reduced and checked |

## 7. What I could not check, or that is not perfect
- **I cannot listen to audio.** Loudness, gaps and word timing are measured, but not heard. **Please play both voiceovers on your phone** and tell me if any word sounds wrong or the voice does not fit. A fix is one new take.
- **I did not test playback on a real phone.** The files use the most common phone-friendly settings (H.264 High, 8-bit, AAC, faststart). Please play one on your phone.
- **Picture quality.** Most source clips are 720p. Filled to a full phone screen they look slightly soft. Clips filmed at 1080p or better will look sharper.
- **No real footwork or hand-clap sound.** The clips carry no usable sound (rights unknown, or silent), so the soundtrack is music only. V1's music-free file is therefore silent video by design.
- **Partner branding.** The "Romero" logo shows on shirts and on the wall in some flamenco clips. Written OK from that school is needed before posting.
- **Permission for every clip is unverified.** The reels are drafts until that is confirmed.
- **Music and voice licence.** Confirm your ElevenLabs plan allows commercial use.
- The wipes between shots are short red or black bars. They are a deliberate style choice, not footage.

## 8. Promo reel 45 s on real footage (added)
The first promo reel was rebuilt on real dance video (`promo45/`). Checked on the finished MP4.
- **File:** 45.0 s, 1080×1920, 30 fps, H.264 High, AAC 48 kHz stereo, 41.4 MB, −14.9 LUFS, loudest peak −1.3 dBFS. No black frames, no frozen picture of 1 s or more, no silent gaps.
- **Picture:** real dance video behind every scene, including the title, dates, payment-plans card and final card. The words sit on dark plates over a soft dimming layer. Dates read MARCH 19–27, 2027; the cities are a text list; the last card shows "PAYMENT PLANS AVAILABLE", COMMENT "DANCE", FOR MORE INFORMATION and the unmodified logo.
- **Labels:** FLAMENCO sits on flamenco clips (match). HIP HOP, LATIN and LYRICAL (about 15–18 s) and the four-styles group shot (about 13 s) sit on stand-in clips, so those are **not proven by the picture**.
- **Sound:** the lively Latin dance-party soundtrack from the first reel (no piano, no singing). I cannot hear it; tempo and loudness were measured.
- **Not perfect:** 720p clips look slightly soft; permission for every clip is unverified; red curtains briefly cover the frame at 24.0–24.6 s as a design element.

