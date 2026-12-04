# Dance Spain 2027: How to Replace Photos, Videos and Links

Everything lives in **one file**: `assets/media-config.js` (inside the Netlify folder). In the WordPress snippet it is the **SETTINGS block** at the very top (it starts with `window.DANCE_SPAIN_2027_CONFIG`).

The photos in it now are **temporary AI concept images**. See `PHOTO-SOURCES.md`.

## Replace a photo in 4 steps
1. Upload your real photo (JPG or WebP, about 1600 px wide, under 300 KB). On Netlify, put it in `assets/photos/`. In WordPress, use **Media > Add New** and copy the **File URL**. Paste the **whole File URL** after `image:`.
2. In the file, find the photo you want. Each one is a short line like this:
   `image: 'assets/photos/flamenco-courtyard.jpg', alt: 'Teen dancer in a red flamenco dress…', pos: '50% 40%'`
3. Paste your file name or web address between the quote marks after `image:`.
4. Write one short sentence after `alt:` that describes the photo. Optional: change `pos:` to move the focus point (for example `'50% 25%'` keeps faces in view).

Keep every quote mark and comma. Leave a value as `''` to keep it empty. An empty photo shows a clean color block, never a broken picture.

## WordPress: the photo folder address (`assetBase`)
The 16 temporary photos use paths like `assets/photos/flamenco-courtyard.jpg`. On WordPress, those files live in your Media Library, so tell the page where that folder is:

1. Upload the 16 photos together (**Media > Add New**). Copy the File URL of one and delete the file name at the end. Example folder address: `https://yoursite.com/wp-content/uploads/2026/12`
2. In the SETTINGS block, put it here: `assetBase: 'https://yoursite.com/wp-content/uploads/2026/12'` (no slash at the end).
3. Every `assets/photos/...` path now loads from that folder. A photo with a **full web address** in `image:` always uses that address instead, so real photos can live anywhere.

Leave `assetBase: ''` on Netlify. Full steps: `WORDPRESS-SETUP.md`.

## Where each photo goes
| Setting | What it controls |
|---|---|
| `hero.collage` | The pool of photos in the hero. Four show at a time and swap one by one. Add 4 to 10 |
| `styles.flamenco` (and `hiphop`, `latin`, `lyrical`) | The big photo for each style. `second:` is the small photo |
| `exp.walk`, `exp.jump` | Two photos beside the numbers |
| `exchange.main`, `exchange.second` | Cultural exchange |
| `destinations.madrid` (and `granada`, `murcia`, `cartagena`) | Map panels |
| `itinerary.d19` to `itinerary.d27` | One photo per day |
| `showcase.stage` | The big showcase photo |
| `wall` | The "Better with friends" photo stack. Add 6 to 10 |
| `designer` | Dr. Rodríguez (approved photo only) |

## Video (optional)
- **Hero:** `hero.video` is a short, silent, looping MP4 or WebM. It plays on computers and fast connections. Phones get the photos instead, unless you set `videoOnMobile: true`.
- **Styles and showcase:** add `video:` to a style or to `showcase.stage`. A silent preview plays inside the photo, and a **Watch** button opens the full video (a YouTube or Vimeo link also works).
- Leave `video: ''` and no player or button appears at all.
- Sound never plays by itself. If you have a licensed music file, set `audio: { src: 'assets/music/theme.mp3' }` and a small "Sound on / off" button appears.

## Other settings in the same file
- `contact`, `links`, `form`, `share`, `countdown`: email, phone, application link, form destination, share text and the countdown.
- `layout.tempMediaNotice`: **true** shows the "concept photos" notes. Set it to **false** when the photos are real.
- `layout.showSlotLabels`: **true** shows small "Photo slot" tags so you can see which box is which. Turn it off before sharing.

## Only use media you have the right to use
Get **written permission** before showing students (people under 18) or other dance schools.
