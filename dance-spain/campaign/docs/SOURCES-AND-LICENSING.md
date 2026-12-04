# Dance Spain 2027 reels · sources and licensing

Written 4 Dec 2026. Read this before anything is posted.

## The short version
- **All picture is real video**, but every clip came from files the client put in Google Drive. **None of the clips has a confirmed licence or written permission yet.** The reels are ready to cut, but they are **drafts until Jose confirms permission** for each clip (or replaces it, see `FOOTAGE-REPLACEMENT-LIST.md`).
- **No stock footage was downloaded.** Every stock-video site (and Instagram) is blocked from the cloud workspace this was built in, and the client's Drive connector only passes files under 10 MB. Nothing was routed around those blocks.
- The music and the voices were made with ElevenLabs. Check that your ElevenLabs plan allows commercial use before posting (see below).
- Nothing in the reels says the dancers are Tour Architex students, that the teachers are confirmed instructors, or that any clip was filmed in Madrid, Granada or Murcia.

## Footage (client Drive uploads)
Full detail for each clip is in `media.config.json`.

| Clip | What it shows | Style it can honestly carry | Permission |
|---|---|---|---|
| Vid 1 | 8 young women in team jerseys, group choreography, studio | none confirmed (stand-in) | **Unverified** |
| Vid 2 | Large flamenco-school class, then close-ups. "Romero" branding on shirts | Flamenco | **Unverified** (partner footage: needs the institute's written OK) |
| Vid 3 | Large group, flamenco-style routine, sunlit studio | Flamenco-style | **Unverified** |
| Vid 4 | Students doing palmas (hand claps) in ruffle skirts | Flamenco | **Unverified** (identifiable minors) |
| Vid 5 | Teens and young adults rehearsing in a bright hall. No sound | none confirmed (stand-in). Looks like stock footage | **Unverified**, licence unknown |
| Vid 6 | Flamenco shoes, footwork close-up. No sound | Flamenco | **Unverified** |
| Vid 7 | Live flamenco: dancer in red dress, guitar, cajón, whitewashed courtyard. No sound | Flamenco | **Unverified** |
| Vid 9 | Adult dancer improvising in a bright studio. No sound | none confirmed (stand-in). Looks like stock footage | **Unverified**, licence unknown |

Not usable from the Drive connector (over its 10 MB limit): Vid 8, the long Flamenco Reel, and the large phone videos.
Not used: the short phone clip (shaky, low quality).

**Sound inside the clips is always muted.** Clips 1–3 carry studio music playing in the room, whose rights are unknown. Clip 4's audio is class audio. Clips 5–9 have no sound at all, so there are **no genuine footwork or hand-clap recordings** in these reels. When approved footage with its own natural sound arrives, add it in `tools/mix_audio.py`.

## Partners Jose asked for (not yet sourced)
Jose named these as preferred sources. None could be reached from this environment, and no footage from them has been used except where the client's own files already show Romero branding (Vid 2). Do not use partner footage without their written permission. Do not use download tools that bypass a platform's limits.
- Carmen Romero Flamenco Institute. Link: **to be provided by Jose**.
- Daniel Caballero Perez, pinned posts 2 and 3. Link: **to be provided by Jose**.
- Danse school, Murcia. Link: **to be provided by Jose**.
- Latin dance instructors. Names and links: **to be provided by Jose**.

## Music
**Second version, 4 Dec 2026 (current).** Made with **ElevenLabs Music v2.5**, one lively flamenco-pop track per reel, instrumental, asked for a catchy guitar hook and a groove (rumba flamenca feel, nylon guitar, palmas, cajon, bouncy bass). A speech check on all three found no words or singing. Each track came out at the tempo the reel was already cut to (120, 108 and 100 BPM), so the picture did not need re-cutting. `tools/fit_music.py` lined up the first beat and trimmed whole beats from the start so each track's final chord lands with the end of the reel.

| Reel | Prompt (summary) | Tempo | In the reel |
|---|---|---|---|
| V1 | Lively modern flamenco-pop dance track, rumba flamenca groove, fast nylon guitar rasgueado with a catchy repeating hook, syncopated palmas, cajon and congas, funky slap bass, punchy kick, high energy, big finish, no vocals, no piano | 120 BPM | 33.0 s |
| V2 | Groovy upbeat flamenco-pop, rumba flamenca rhythm, nylon guitar with a catchy repeating riff, bouncy bass, cajon, light palmas and shakers, space for a voiceover, builds to a celebratory finish, no vocals, no piano | 108 BPM | 57.4 s |
| V3 | Warm, lively flamenco-inspired feel-good groove, nylon guitar with a catchy hook, bouncy bass, cajon and palmas, room for a voiceover, strong finish with a final chord, no vocals, no piano | 100 BPM | 34.2 s |

The first (calmer) tracks are kept in `audio/alt/` in case you want them back.

**Licence:** the files are generated for this account. The rules depend on the ElevenLabs plan. **Please confirm in your ElevenLabs account or its terms that your plan allows commercial use** (for example, ads and social posts for a paid trip). If it does not, replace the music, or ask me to rebuild with licensed music you choose. The music is one file per reel in `audio/`, so a swap is easy (`tools/fit_music.py` fits a new track to the reel's beat).

## Voiceovers
Made with **ElevenLabs v4** text to speech.
- V2: voice *Elodie – Bubbly & Upbeat Social Media* (young, upbeat, creator style). Tags: excited.
- V3: voice *Kate – Warm* (warm adult). Tags: warmly, confidently.
- Place names were given with phonetic spelling so they are said the Spanish way: Flamenco, Madrid, Granada, Murcia.
- A speech-recognition check heard every line correctly, including those four words.
- **I cannot listen to audio.** Please play both voiceovers once on your phone and tell me if any word sounds wrong. A fix is one new take.
- The scripts are in `audio/v2-captions.txt` and `audio/v3-captions.txt`. They contain no prices, deadlines, instructor names or other facts that were not in your brief.

Credits used on 4 Dec 2026 (approximate): voices 1,361 · first four music tracks 6,364 · three new music tracks 4,773 · speech checks 1,028 + 784. About 14,300 credits in all (roughly US$3.10 at the rate shown).

## Fonts, logo, map
- Fonts: **Anton** and **Inter**, both SIL Open Font Licence 1.1, self-hosted in `fonts/`.
- Logo: `assets/tour-architex-logo.jpg`, the unmodified logo from the site.
- No map is used in these reels.

## What is kept out of this public repository
The raw clips and the finished reels (they show identifiable minors and partner branding, and permission is unverified) are **not** committed. Everything else needed to rebuild is here. See `README.md`.
