# Dance Spain 2027: Where the Temporary Photos Came From

**Short version:** every photo on the preview is a **temporary, AI-generated concept image**. None of them show real Tour Architex students, teachers, schools or trips. They are only there so Jose can see the design with pictures in it.

## Why AI images and not stock photos
Stock photo sites (Unsplash, Pexels, Pixabay and others) are blocked from my work area, so I could not download real stock photos. I did not use random image links, because those can break or break licence rules. I made the photos with the image tool connected to this account instead.

## Two rounds (and why)
- **Round 1 (December 4, 2026):** 16 photos with groups of smiling teens. When you looked at them, the **same few faces repeated** in every group, and one flamenco dancer was a boy in a skirt. That is a known AI weakness.
- **Round 2 (December 5, 2026):** I replaced **15 of the 16**. The new photos are planned so there are **almost no faces to repeat**: people seen from behind, silhouettes, hands, feet and skirts, and wide shots where people are small. The one I kept is `flamenco-courtyard.jpg` (one dancer, one face).

The look is a little different now: more movement and detail, fewer smiling close-ups. Real photos will bring the faces back.

## The facts
| Item | Detail |
|---|---|
| Tool | ElevenLabs image generator, model "Seedream 5 Pro" (ByteDance) |
| Made on | December 4, 2026 (round 1) and December 5, 2026 (round 2) |
| Count | 16 photos on the page now: 1 from round 1, 15 from round 2 |
| Cost | About $0.18 each. Round 1 about $2.90 (16 photos). Round 2 about $2.70 (15 photos). Charged to the connected ElevenLabs account |
| Size on the page | 1024 × 576 px JPEG, about 50 to 120 KB each (1.2 MB in total) |
| Real people? | No. Everything is made up by the AI. Any likeness to a real person is by chance |

## Files (all in `assets/photos/`)
| File | Shows | Used in |
|---|---|---|
| `flamenco-courtyard.jpg` | Teen in a red flamenco dress in a sunny courtyard (round 1) | Hero photos, Flamenco |
| `flamenco-rehearsal.jpg` | Flamenco skirts and shoes mid-turn in a studio. No faces | Hero photos, Flamenco (small photo), itinerary day 20 |
| `hiphop-freeze.jpg` | Silhouettes of dancers freezing in hip hop poses | Hero photos, Hip Hop, photo stack |
| `latin-class.jpg` | Two dancers in a Latin partner dance, framed from the shoulders down | Hero photos, Latin, cultural exchange (small photo) |
| `lyrical-leap.jpg` | Dancer in a flowing dress leaping against studio windows, seen from behind | Hero photos, Lyrical, itinerary day 23 |
| `studio-jump.jpg` | Silhouettes of dancers jumping in front of bright windows | Hero photos, intro, small photos for Hip Hop, Latin and Lyrical, photo stack |
| `mirror-class.jpg` | Dancers with arms raised at the barre, seen from behind | Small photo for Latin and Lyrical, photo stack |
| `international-friends.jpg` | Hands stacked in a circle on a studio floor | Hero photos, cultural exchange, itinerary day 22, photo stack |
| `friends-walking.jpg` | Four friends walking arm in arm down a whitewashed street, seen from behind | Hero photos, intro, itinerary day 19, photo stack |
| `tapas-plaza.jpg` | Hands reaching for tapas at a table in a plaza | Photo stack |
| `madrid-plaza.jpg` | Small group of travelers looking across a grand plaza, seen from behind | Madrid, itinerary day 27, photo stack |
| `granada-view.jpg` | Three travelers with arms around each other, looking over Granada | Granada, itinerary day 25 |
| `alhambra-courtyard.jpg` | Students walking beside a reflecting pool in a Moorish palace courtyard, seen from behind | Itinerary day 24 |
| `murcia-plaza.jpg` | Three students running toward a baroque cathedral | Murcia, photo stack |
| `cartagena-theatre.jpg` | Two travelers on Roman theatre steps, looking out over a harbor | Cartagena, itinerary day 21 |
| `showcase-stage.jpg` | Dancers in red on a theatre stage, audience in the foreground | Showcase, itinerary day 26 |

Some photos appear in more than one place because there are only 16. Real photos will fix that.

## Look closely before you show anyone
- A few small figures in `studio-jump.jpg` and `hiphop-freeze.jpg` look younger than teenagers.
- The buildings and places are **made up by the AI**. They look like Madrid, Granada, Murcia and Cartagena, but they are not real photos of those places. Do not present them as real.
- AI images can show small errors (hands, feet, text). Check each one.

## Licence and use rules (please read)
- The terms for using AI-generated images depend on the ElevenLabs plan on this account. **Check those terms yourself before you rely on them in public.** I cannot confirm them for you.
- Use them **only for this design preview**. Do not use them in ads, flyers or social posts, and never as "real photos" of participants.
- Do not present them as testimonials, past trips or real Tour Architex people. The page says so: a small note sits under the hero photos and in the footer ("Concept photos, not real participants").

## Where to find the files (to upload to WordPress)
- **`dance-spain-photos.zip`**: all 16 photos, flat, ready to unzip and upload to **Media > Add New**.
- `netlify-site/assets/photos/`: the same 16 files, loose.
- Also inside `dance-spain-netlify-site.zip`, in `assets/photos/`.

Steps for WordPress are in `WORDPRESS-SETUP.md`. If you already uploaded the round 1 photos to WordPress, **delete them first**. Otherwise WordPress adds `-1` to the new file names, and the page will keep showing the old ones.

## How to replace them
Everything is in **one file: `assets/media-config.js`** (on WordPress, the SETTINGS block). Each photo is one line with `image:` and `alt:`. Upload your real photo, paste its file name or web address between the quotes, write one sentence for `alt:`, and save. See `media-assets.md`. When all photos are real, set `tempMediaNotice: false` so the "concept photos" notes disappear.

## Better sources for the real thing
1. Photos and video from Dance Spain trips, schools and partners, **with written permission** (extra care for students under 18).
2. Footage from Carmen Romero and other Spanish dance schools, only after they approve.
3. If you must use stock, buy or download from a source with a clear commercial licence, and keep the receipt or licence page with the file.
