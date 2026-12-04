# Dance Spain 2027: Where the Temporary Photos Came From

**Short version:** every photo on the Netlify preview is a **temporary, AI-generated concept image**. None of them show real Tour Architex students, teachers, schools or trips. They are only there so Jose can see the design with pictures in it.

## Why AI images and not stock photos
Stock photo sites (Unsplash, Pexels, Pixabay and others) are blocked from my work area, so I could not download real stock photos. I did not use random image links, because those can break or break licence rules. I made the photos with the image tool connected to this account instead.

## The facts
| Item | Detail |
|---|---|
| Tool | ElevenLabs image generator, model "Seedream 5 Pro" (ByteDance) |
| Made on | December 4, 2026 |
| Count | 16 images |
| Cost | About $0.18 each, about $2.90 in all, charged to the connected ElevenLabs account |
| Size on the page | 1024 × 576 px JPEG, about 47 to 106 KB each (1.0 MB in total) |
| Look | Candid travel and dance-class style. Everyone is dressed in casual or dance clothes |
| Real people? | No. All faces are made up by the AI. Any likeness to a real person is by chance |

## Files (all in `assets/photos/`)
| File | Shows | Used in |
|---|---|---|
| `flamenco-courtyard.jpg` | Teen in a red flamenco dress in a sunny courtyard | Hero photos, Flamenco |
| `flamenco-rehearsal.jpg` | Students rehearsing flamenco | Hero photos, Flamenco (small photo), itinerary day 20 |
| `hiphop-freeze.jpg` | Teens freezing a hip hop pose | Hero photos, Hip Hop, photo stack |
| `latin-class.jpg` | Students learning a Latin partner dance | Hero photos, Latin, cultural exchange (small photo) |
| `lyrical-leap.jpg` | Dancer in a lyrical leap (her face looks a little odd, so use it sparingly) | Hero photos, Lyrical, itinerary day 23 |
| `studio-jump.jpg` | Dancers jumping in a studio | Hero photos, intro, small photos for Hip Hop, Latin and Lyrical, photo stack |
| `mirror-class.jpg` | Students following a teacher at a mirror | Small photo for Latin and Lyrical, photo stack |
| `international-friends.jpg` | Students from different countries laughing | Hero photos, cultural exchange, itinerary day 22, photo stack |
| `friends-walking.jpg` | Friends walking in a Spanish old town | Hero photos, intro, itinerary day 19, photo stack |
| `tapas-plaza.jpg` | Friends sharing food in a plaza | Photo stack |
| `madrid-plaza.jpg` | Teen travelers in a Madrid plaza | Madrid, itinerary day 27, photo stack |
| `granada-view.jpg` | Teen travelers above Granada rooftops | Granada, itinerary day 25 |
| `alhambra-courtyard.jpg` | Students in a Moorish palace courtyard (prompt: teen students walking through a sunlit Moorish palace courtyard in Granada) | Itinerary day 24 |
| `murcia-plaza.jpg` | Students in front of a baroque cathedral | Murcia, photo stack |
| `cartagena-theatre.jpg` | Teens sitting on Roman theatre steps above a harbor (prompt: teenagers laughing together on ancient stone steps of a Roman theatre ruin above the harbour in Cartagena) | Cartagena, itinerary day 21 |
| `showcase-stage.jpg` | Dancers in red on a theatre stage | Showcase, itinerary day 26 |

Some photos appear in more than one place because there are only 16. Real photos will fix that.

## Licence and use rules (please read)
- The terms for using AI-generated images depend on the ElevenLabs plan on this account. **Check those terms yourself before you rely on them in public.** I cannot confirm them for you.
- Use them **only for this design preview**. Do not use them in ads, flyers or social posts, and never as "real photos" of participants.
- Do not present them as testimonials, past trips or real Tour Architex people. The page says so: a small note sits under the hero photos and in the footer ("Concept photos, not real participants").
- AI images can show small errors (hands, faces, text). Look closely before showing them to a client or parent.

## Where to find the files (to upload to WordPress)
- **`dance-spain-photos.zip`**: all 16 photos, flat, ready to unzip and upload to **Media > Add New**.
- `netlify-site/assets/photos/`: the same 16 files, loose.
- Also inside `dance-spain-netlify-site.zip`, in `assets/photos/`.

Steps for WordPress are in `WORDPRESS-SETUP.md`.

## How to replace them
Everything is in **one file: `assets/media-config.js`**. Each photo is one line with `image:` and `alt:`. Upload your real photo, paste its file name or web address between the quotes, write one sentence for `alt:`, and save. See `media-assets.md`. When all photos are real, set `tempMediaNotice: false` so the "concept photos" notes disappear.

## Better sources for the real thing
1. Photos and video from Dance Spain trips, schools and partners, **with written permission** (extra care for students under 18).
2. Footage from Carmen Romero and other Spanish dance schools, only after they approve.
3. If you must use stock, buy or download from a source with a clear commercial licence, and keep the receipt or licence page with the file.
