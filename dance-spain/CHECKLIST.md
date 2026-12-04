# Dance Spain 2027: Still To Confirm Before the WordPress Launch

Short and simple. Tick these off after Jose approves the design.

## 0. First: put the new design on Netlify
- [ ] I could **not** publish to Netlify from my work area. Both upload routes (`api.netlify.com` and `netlify-mcp.netlify.app`) are blocked there. Upload `dance-spain-netlify-site.zip` yourself. Steps are in `HOW-TO-PUBLISH.md`. It takes about 2 minutes on your phone.
- [ ] Until then, a **private preview** of the same site is on claude.ai (link in the chat). Mail links, phone links and the share sheet do not work inside that preview. They work on Netlify.

## 1. Photos and video (replace all the temporary ones)
- [ ] Every photo on the page is a **temporary AI concept image** (see `PHOTO-SOURCES.md`). Replace them with real photos, with written permission. Extra care for students under 18.
- [ ] Hero: 4 to 10 real photos (they swap one by one). Optional: a short, silent, looping video (MP4).
- [ ] One big and one small photo for each style: Flamenco, Hip Hop, Latin, Lyrical.
- [ ] A photo for each city (Madrid, Granada, Murcia, Cartagena) and for each day of the itinerary.
- [ ] A showcase photo or video, the exchange photos and 6 to 10 photos for "Better with friends".
- [ ] Footage from Carmen Romero and other schools: only after they approve it.
- [ ] Optional music: only a track you have the licence for. Sound never plays by itself.
- [ ] When done, set `tempMediaNotice: false` in `assets/media-config.js` so the "concept photos" notes go away.

## 2. People and words that must come from Tour Architex
- [ ] A photo of Dr. Rodríguez and a **short bio that he has checked** (the page only uses the details you gave me).
- [ ] Testimonials: only real quotes, with permission. The section stays hidden until you add some.
- [ ] Artists and dance schools: only people who are confirmed. The section stays hidden until then.

## 3. Details Tour Architex still has to confirm (the page says "pending" or "preliminary")
- [ ] Full application requirements
- [ ] Prices and payment steps
- [ ] Application deadline
- [ ] Accommodation, supervision, insurance and travel arrangements (shown as "Still being confirmed")
- [ ] The sample itinerary (dates, cities, activities). It is marked **preliminary**.
- [ ] The line "Spots are limited, so ask your dance teacher too." comes from your flyer. Keep it only if it is still true.

## 4. Links and forms (empty on purpose, so the buttons stay hidden or use email)
- [ ] **Interest form.** Right now **Send My Interest** opens the visitor's email app with a ready message to JL@tourarchitex.com. Nothing is sent until they press Send, and the page says so. To get real submissions, pick a form tool, then set `form.mode: 'post'` and `form.action: 'your form URL'`. Send yourself a test.
- [ ] `links.applicationUrl`, `links.parentInfoUrl`, `links.privacyUrl`, `links.termsUrl`
- [ ] `links.sampleItineraryPdf`: a **clean** itinerary PDF. Your current PDF still says "SEMANA SANTA 2027" and "10–15 student dancers". Remove both before uploading.

## 4b. The promo reel (new)
- [ ] Watch `reel/Dance_Spain_2027_Promo_Reel.mp4` with sound on. It is 45 seconds, 9:16. The final screen (COMMENT "DANCE", payment plans, website) is fully visible for about 9 seconds.
- [ ] **Set up the "DANCE" comment reply before you post it** (for example a ManyChat comment keyword that sends the student and parent info). Without it, people will comment and get no answer.
- [ ] Confirm the wording **"Payment plans available"** is right. The reel and the site give **no amounts, schedules or terms**. Add them only when Tour Architex approves them.
- [ ] The reel has **no photos or footage** yet (type, colors, the map and music only). When Jose approves real clips, they can be added.
- [ ] Music is original (made by code, no samples): Latin dance-party style with brass, congas and cowbell. No piano. Tell me if you want it more Latin, more pop or more hip hop, and the music can change without redrawing the picture. A different speed would need the picture timed again. Fonts are free (SIL Open Font License). The map outline is public domain. Details: `reel/README.md`.

## 5. What I tested (phone-size screens first)
| Check | Result |
|---|---|
| Widths 360, 390, 430, 768, 1024 and 1440 px (re-checked after the latest changes) | No sideways scrolling, no errors, fonts load, no broken images |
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
| Reel | Every moment of the reel (2,700 time steps) draws without errors. The kick lands on every beat of the final screen. Final screen holds about 9 seconds |
| Payment plans line | On the parent cards, in the cost FAQ and on the reel. No amounts |

**Not tested:** the live Netlify site (blocked from my work area), the real WordPress site (the WordPress files were rebuilt from this design but not re-tested yet), real photos, and a real form tool. I also could not test on a real Android phone, only on phone-size screens.
