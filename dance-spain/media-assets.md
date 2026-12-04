# Dance Spain 2027: Photos, Videos and Links You Need

The page works today with no photos. Empty photo spots show a clean color block, so nothing looks broken.
When you have the files, add them in the **SETTINGS block** at the top of the WordPress snippet.

**How to add one:**
1. In WordPress go to **Media > Add New** and upload the file.
2. Click the file and copy the **File URL**.
3. Paste it between the quote marks in the SETTINGS block. Keep the quotes and commas.

**Photo size:** JPG or WebP, about 1600 px wide, under 300 KB each.
**Videos:** MP4 or WebM, or a YouTube or Vimeo link. No video ever plays with sound on its own.
**Always add a short `alt`** (one sentence that describes the photo) for screen readers.

> **Permission first.** Only use photos and videos you have the right to use.
> Get written permission before showing students (minors) or other dance schools.
> Do not use stock photos of other people as if they were Dance Spain students.

---

## 1. Hero (top of the page)
| Setting | What to add |
|---|---|
| `media.hero.images` | 2 to 4 wide photos. They fade one after another. Example: flamenco, dance class, Spain street. |
| `media.hero.video` + `poster` | Optional. A short, silent, looping MP4 or WebM, plus a cover photo. |

## 2. Dance styles (4 photos, optional video each)
| Setting | Photo idea |
|---|---|
| `media.styles.flamenco` | Flamenco dancer or class |
| `media.styles.hiphop` | Hip hop workshop |
| `media.styles.latin` | Latin dancers |
| `media.styles.lyrical` | Lyrical dancers |

Each one also has `video` and `poster`. If you add a video, a "Watch preview" button appears.

## 3. Dance experience grid (3 photos)
| Setting | Photo idea |
|---|---|
| `media.experience.classes` | Students in a dance class |
| `media.experience.rehearsals` | Joint rehearsal with Spanish students |
| `media.experience.showcase` | A dance showcase on stage |

## 4. Destinations (5 photos)
| Setting | Photo idea |
|---|---|
| `media.destinations.madrid` | Madrid |
| `media.destinations.granada` | Granada |
| `media.destinations.murcia` | Murcia (cathedral or old town) |
| `media.destinations.cartagena` | Cartagena (Roman Theatre or coast) |
| `media.destinations.alhambra` | The Alhambra |

## 5. Tour designer
| Setting | What to add |
|---|---|
| `media.designer.image` | An approved photo of Dr. José Luis Rodríguez |
| `media.designer.video` + `poster` | Optional short welcome video |

Until the photo is added, the page shows his initials ("JLR").

## 6. Artist and dance school videos
Add **only confirmed, approved** people and schools. Until you add one, the page shows no names at all.

```
artists: [
  { title: 'Welcome from our dance partner', video: 'https://youtu.be/XXXXXXXXXXX', poster: 'https://yoursite.com/cover.jpg' }
]
```

Names that were only "discussed" (not confirmed) are **not** on the page. Add them only after they agree.

## 7. Links
| Setting | What happens when it is empty |
|---|---|
| `links.sampleItineraryPdf` | Button says "Request the Sample Itinerary" and opens an email to Jose |
| `links.applicationUrl` | The "Start Your Application" button stays hidden |
| `links.parentInfoUrl` | "Request Parent Information" opens an email to Jose |
| `links.privacyUrl`, `links.termsUrl` | The footer links stay hidden |

### Important: the sample itinerary PDF
The PDF you sent (`Dance_Spain_Sample_Itinerary_2027.pdf`) has **"SEMANA SANTA 2027"** at the top and
**"10–15 student dancers"** in the first line. Both must stay off the public website.
Before you upload it, make a clean copy with those two items removed, then paste its File URL into `links.sampleItineraryPdf`.

## 8. Logo
The real Tour Architex logo (from the file you sent) is already built into the page, unchanged.
Leave `media.logo` empty unless you want to point to the logo on your WordPress Media Library.
