# Dance Spain 2027: Last Checks Before the WordPress Launch

Short and simple. Tick these off after Jose approves the design.

## 0. First: put the new design on Netlify
- [ ] I could **not** publish from my work area (Netlify is blocked there). Upload `dance-spain-netlify-site.zip` yourself. Steps are in `HOW-TO-PUBLISH.md`. It takes about 2 minutes on your phone.

## 1. Photos and video (replace all the temporary ones)
- [ ] Every photo on the page is a **temporary AI concept image** (see `PHOTO-SOURCES.md`). Replace them with real photos, with written permission. Extra care for students under 18.
- [ ] Hero: 4 to 10 real photos (they swap one by one). Optional: a short, silent, looping video (MP4).
- [ ] One big and one small photo for each style: Flamenco, Hip Hop, Latin, Lyrical.
- [ ] A photo for each city (Madrid, Granada, Murcia, Cartagena) and for each day of the itinerary.
- [ ] A showcase photo or video, the exchange photos and 6 to 10 photos for "Better with friends".
- [ ] Footage from Carmen Romero and other schools: only after they approve it.
- [ ] Optional music: only a track you have the licence for. Sound never plays by itself.
- [ ] The "concept photos" notes are **off** on the WordPress file (your choice) and **on** in the Netlify preview. Switch with `tempMediaNotice` (`true` shows them, `false` hides them). Keep in mind the photos are still AI images: do not describe them as real participants or trips.
- [ ] WordPress: upload the photos and set `assetBase` (see `WORDPRESS-SETUP.md`). Real photos can use a full web address in `image:` instead.

## 2. People and words that must come from Tour Architex
- [x] Photo of Dr. Rodríguez: set to `https://tourarchitex.com/wp-content/uploads/2026/09/Jose-.png`. I could not open that link from my work area, so **please look at the crop** on your phone. If his face is cut off, change `pos: '50% 28%'` on the `designer` line (a smaller second number moves the picture down, a bigger one moves it up).
- [ ] A **short bio that he has checked** (optional; the page only uses the details you gave me).
- [ ] Testimonials: only real quotes, with permission. The section stays hidden until you add some.
- [ ] Artists and dance schools: only people who are confirmed. The section stays hidden until then.

## 3. The page now reads as final. Please check it is true.
The words "sample", "preliminary", "pending" and "subject to confirmation" are gone. The page now presents these as settled, so check each one before launch:
- [ ] The itinerary (dates, cities, activities, order)
- [ ] The application steps and the documents asked for (a valid passport and a recommendation letter, as examples)
- [ ] No audition needed, all levels welcome
- [ ] Students travel with their own dance teacher

The page gives **no** price, deadline, accommodation, supervision, insurance or travel details. It tells people to contact Tour Architex for them. Add them to the page when you are ready.
- [ ] Prices and payment steps
- [ ] Application deadline
- [ ] Accommodation, supervision, insurance and travel arrangements
- [ ] The line "Spots are limited, so ask your dance teacher too." comes from your flyer. Keep it only if it is still true.

## 4. Links and forms (empty on purpose, so the buttons stay hidden or use email)
- [ ] **Interest form on WordPress: Fluent Forms.** Build the form (field list in `WORDPRESS-SETUP.md`), set the email to JL@tourarchitex.com, write the confirmation message, (your number, 9, is already in the file). **Send yourself a test** and check the email arrives.
- [ ] **Interest form on the Netlify preview.** **Send My Interest** opens the visitor's email app with a ready message to JL@tourarchitex.com. Nothing is sent until they press Send, and the page says so. This is fine for a preview.
- [ ] `links.applicationUrl`, `links.parentInfoUrl`, `links.privacyUrl`, `links.termsUrl`
- [ ] `links.itineraryPdf`: a **clean** itinerary PDF (the button then says "Download the Itinerary (PDF)"; until then it says "Ask About the Itinerary" and opens an email to Jose). Your current PDF still says "SEMANA SANTA 2027" and "10–15 student dancers". Remove both before uploading.

## 5. What I tested (phone-size screens first)
| Check | Result |
|---|---|
| Widths 360, 390, 430, 768, 1024 and 1440 px | No sideways scrolling and no cut-off text |
| Hero | Letters fly in, red label wipes in, photos slide in and keep swapping |
| Find Your Rhythm (4 styles) | Tap and arrow keys work. Photos, headline and text change together |
| Spain map | Tapping Madrid, Granada, Murcia or Cartagena (on the map or the buttons) works |
| Itinerary | Tap a day, next and back, swipe, "Play the week" and the progress bar work |
| Better with friends | Photo stack (tap, swipe, Next photo) and the Share button (phone share sheet, or copies the link) work |
| FAQ, menu, countdown, sticky register button, form checks | Work. The form never shows a false "thank you" |
| Reduced motion setting | Everything shows right away, with no movement |
| JavaScript off | Page is still readable |
| "Semana Santa", the 10–15 limit, prices, deadlines | Not on the page |
| Buttons with no real link or video | Hidden |

**WordPress, tested with stand-ins:** the WordPress page inside a pretend theme that tries to restyle buttons, headings and inputs, and a pretend Fluent Forms form (fields, rows, chips, errors, success message, Send button). Photos through `assetBase`, and the email box when the form does not load, also work.

**Not tested:** the live Netlify site (blocked from my work area), the **real Fluent Forms plugin** and a **real WordPress site** (I used stand-ins), real photos, and a real Android phone (only phone-size screens).
