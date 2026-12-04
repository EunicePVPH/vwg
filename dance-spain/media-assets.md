# Dance Spain 2027: How to Add Photos, Videos and Links

The page works today with no photos. Empty photo spots show a clean color block, so nothing looks broken.
All your media and links live in **one place**: the **SETTINGS block** at the very top of the snippet.
(It starts with `window.DANCE_SPAIN_2027_CONFIG`.)

## Replace a photo or video in 4 steps
1. In WordPress, go to **Media > Add New** and upload the file.
2. Tap the file and copy the **File URL**.
3. In the SETTINGS block, paste it between the quote marks, like this:
   `image: 'https://yoursite.com/wp-content/uploads/flamenco.jpg',`
4. Add a short `alt` (one sentence that describes the photo). Save and check the page.

Keep every quote mark and comma. Leave a value as `''` to keep it empty.

- **Photos:** JPG or WebP, about 1600 px wide, under 300 KB.
- **Videos:** MP4 or WebM, or a YouTube or Vimeo link. Nothing plays with sound on its own.
- **Photo labels:** the preview file shows small "Photo slot" tags. They are off in the WordPress file (`showSlotLabels: false`).

> **Permission first.** Only use photos and videos you have the right to use.
> Get written permission before showing students (minors) or other dance schools.
> Please do not use stock or computer-made images as if they were Tour Architex students, teachers or past groups.
> Footage from Carmen Romero or other schools: add it only after they approve it in writing.

---

## Where each setting shows up
| Setting | Where it appears | Photo idea |
|---|---|---|
| `media.hero.images` | Top of the page (2 to 4 photos fade in turn) | Real students dancing, wide photo |
| `media.hero.video` + `poster` | Top of the page (silent, looping) | Short MP4 or WebM and a cover photo |
| `media.styles.flamenco` / `hiphop` / `latin` / `lyrical` | The four style panels (each can have a `video` and `poster`; a "Watch preview" button shows only if you add a video) | One photo per style |
| `media.experience.rehearsals` | Big photo in **Dance with students from Spain** | Joint rehearsal with Spanish students |
| `media.experience.showcase` | Big photo in **Finish on stage** | Showcase on stage |
| `media.experience.classes` | Small tile in **More than a dance trip** | Students in a class |
| `media.destinations.madrid` / `granada` / `murcia` / `cartagena` | The destination gallery | Each city |
| `media.destinations.alhambra` | A tile in **More than a dance trip** | The Alhambra |
| `media.designer.image` | Photo of Dr. Rodríguez (his initials show until you add it) | An approved portrait |

**Tip:** use landscape or square photos with the dancers near the middle. The page crops them on phones.

## Sections that stay hidden until you add real content
| Setting | What happens when it is empty |
|---|---|
| `media.artists` | The whole "Learn from professional dancers" section is hidden. No names or profiles show. Add only confirmed, approved people and schools. |
| `testimonials` | The whole "In their words" section is hidden. Add only real quotes with written permission. |
| `designerBio` | Only the confirmed intro shows. Add short lines that Dr. Rodríguez has checked. |

Examples:
```
artists: [ { title: 'Welcome from our dance partner', video: 'https://youtu.be/XXXXXXXXXXX', poster: 'https://yoursite.com/cover.jpg' } ],
testimonials: [ { quote: 'Exact words they approved.', name: 'First name or initials', role: 'Parent' } ],
designerBio: [ 'One verified sentence per line.', 'Another verified sentence.' ]
```

## Links
| Setting | What happens when it is empty |
|---|---|
| `links.sampleItineraryPdf` | The button says "Request the Sample Itinerary" and opens an email to Jose. With a link, it becomes "Download Sample Itinerary (PDF)". |
| `links.applicationUrl` | The "Start Your Application" button stays hidden. |
| `links.parentInfoUrl` | "Request Parent Information" opens an email to Jose. |
| `links.privacyUrl`, `links.termsUrl` | The footer links stay hidden. |

Only `http://`, `https://` and site links work. Anything else is ignored on purpose.

### Important: the sample itinerary PDF
The PDF you sent (`Dance_Spain_Sample_Itinerary_2027.pdf`) has **"SEMANA SANTA 2027"** at the top and
**"10–15 student dancers"** in the first line. Both must stay off the public website.
Make a clean copy with those two items removed, upload it, and paste its File URL into `links.sampleItineraryPdf`.

## Logo
The real Tour Architex logo is built into the page. Leave `media.logo` empty.
