# Footage to replace with Jose's approved material

Each row is a slot in a reel. Swap the clip by putting approved footage in `footage/`, adding it to `media.config.json`, and changing the `clip` and `in` of that cut in `reels/v1.json`, `v2.json` or `v3.json`. Then run `tools/build.sh <reel>`.

## Must replace before posting if the label has to match the footage
These slots say Hip Hop, Latin or Lyrical, but the picture is general studio dance, because no footage in those styles could be obtained. **Do not post them as they are if you need each label to be proven by the picture.**

| Reel | Time | Words on screen | Clip now | Replace with |
|---|---|---|---|---|
| V1 | 9–12 s | HIP HOP | Vid 5 / Vid 1 | Hip hop class or showcase footage, approved |
| V1 | 12–15 s | LATIN | Vid 1 / Vid 9 | Latin dance (salsa, bachata, etc.) footage from the Latin instructors |
| V1 | 15–18 s | LYRICAL | Vid 9 / Vid 5 (slow motion) | Lyrical dance footage |
| V2 | 12.8–15.5 s | "Explore hip hop, Latin and lyrical" (words appear one by one) | Vid 5, Vid 9 | One short clip for each style, in the same order |

## Should replace (footage with no proof of licence or style)
| Clip | Where it is used | Why replace |
|---|---|---|
| Vid 5 (teens rehearsing) | V1 hip hop/lyrical/all levels, V2 12.8 s and 43 s, V3 24 s | Looks like stock footage with an unknown licence |
| Vid 9 (adult dancer) | V1, V2 | Looks like stock footage with an unknown licence. Shows an adult, not a student |
| Vid 1 (jersey group) | V1, V2, V3 | Source and permission unknown, dancers are young |

## Promo reel 45 s (`promo45/`): slots to replace
| Time | Label | Stand-in now |
|---|---|---|
| about 13 s | Four styles together | Vid 1 |
| about 15 s | HIP HOP | Vid 5 |
| about 16 s | LATIN | Vid 1 |
| about 17 s | LYRICAL | Vid 5, slow motion |

To swap one, change its `clip` and `in` in `promo45/reel.json` and run `promo45/build.sh`.

## Needs written permission (keep if granted)
| Clip | From | Ask for |
|---|---|---|
| Vid 2, Vid 3, Vid 4, Vid 6 | Probably Carmen Romero Flamenco Institute or a similar school (Romero logo is on the shirts in Vid 2) | Written OK from the school, and from the guardians of the minors who can be recognised |
| Vid 7 | Unknown venue | Written OK from the performers and venue |

## Better footage to ask for (what would lift the reels most)
1. **Destination shots** that are really filmed in Madrid, Granada, Murcia or Cartagena (street, plaza, studio). The reels show no city on purpose, because no such footage was available.
2. **A teacher leading a class** (for "students travel with their dance teacher").
3. **A final showcase on a stage.**
4. **Phone-filmed vertical clips at 1080p or better.** Most clips now are 720p and look slightly soft when filled to a full phone screen.
5. **Natural sound of real footwork and claps** from any approved clip, to mix in under the music.

## Where Jose said to look
| Source | Link |
|---|---|
| Carmen Romero Flamenco Institute | to be provided by Jose |
| Daniel Caballero Perez, pinned posts 2 and 3 | to be provided by Jose |
| Danse school, Murcia | to be provided by Jose |
| Latin dance instructors | names and links to be provided by Jose |

Instagram and stock sites cannot be reached from the cloud workspace this was built in, so I did not guess any link. Send the links or the clips (compressed copies under 10 MB can go in the same Drive folder; larger files need another route) and I will cut them in.
