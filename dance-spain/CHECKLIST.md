# Dance Spain 2027: Still To Confirm or Set Up

Short and simple. Tick these off before you share the page widely.

## 1. The interest form (please read)
- [ ] **No form destination is set up yet.** By default, **Send My Interest** opens the visitor's email app with a ready message to JL@tourarchitex.com.
- [ ] That means **nobody is notified automatically.** Nothing is sent until the visitor presses Send in their email app. The page says this clearly and never shows a false "thank you".
- [ ] To get real submissions and notification emails, pick a form tool (your WordPress form plugin or another provider), then set `form.mode: 'post'` and `form.action: 'your form URL'`. Set the notification email in that tool.
- [ ] Send yourself a test entry after you set it up.

## 2. Links that are empty on purpose (the buttons stay hidden or use email until you add them)
- [ ] `links.applicationUrl`: your application page. Until then, no application button shows.
- [ ] `links.parentInfoUrl`: parent page or info session. Until then, the button opens an email to Jose.
- [ ] `links.privacyUrl` and `links.termsUrl`: your real pages. Until then, the footer links are hidden.
- [ ] `links.sampleItineraryPdf`: a **clean** itinerary PDF. The PDF you sent still says "SEMANA SANTA 2027" and "10–15 student dancers". Remove both before uploading.

## 3. Photos, video and people (nothing is invented)
- [ ] Real photos and video of students dancing, rehearsing and exploring Spain, with written permission (see `media-assets.md`).
- [ ] Footage from Carmen Romero and other schools: only after they approve it.
- [ ] A photo of Dr. Rodríguez and **a short bio that he has checked**. I could not open tourarchitex.com from here, so the page uses only the confirmed details you gave me.
- [ ] Testimonials: only real quotes with permission. The section stays hidden until then.
- [ ] Artists and dance schools: only people who are confirmed. The section stays hidden until then.

## 4. Details Tour Architex still has to confirm (the page says "pending" or "preliminary")
- [ ] Full application requirements (the page says "Proposed process. Full application requirements pending confirmation.")
- [ ] Prices and payment steps
- [ ] Application deadline
- [ ] Accommodation, supervision, insurance and travel arrangements (shown only as "Still being confirmed")
- [ ] The line "Spots are limited, so ask your dance teacher too." comes from your flyer. Keep it only if it is still true.
- [ ] The sample itinerary (dates, cities, activities). It is marked **preliminary** on the page.

## 5. What I tested
| Check | Result |
|---|---|
| Phone widths 360, 390 and 430 px, plus 768, 1024 and 1440 px | No sideways scrolling, no cut-off text, no overlap |
| Hero date "March 19–27, 2027" | One clean line at every width (it no longer breaks apart) |
| Photos (using test-only stand-in pictures) | Layouts, text over photos, wipes and gentle movement all work |
| Motion | Reveals fire, headings settle in place, and **reduced motion** shows everything at once |
| Menu, style panels, destination gallery, itinerary, FAQ (9 questions), countdown, sticky buttons | Work |
| Form | Checks required fields, a hidden spam trap works, and it never shows a false success |
| Buttons with no real link | Hidden (application, privacy, terms, videos, artists, testimonials, bio) |
| "Semana Santa", the 10–15 student limit, prices, deadlines | Not on the page |
| Page with JavaScript turned off | Still readable and fully shown |
| WordPress test (theme styles, admin bar, minified file) | Passes. The page only changes things inside its own box |

**Not tested:** the live Netlify site and your real WordPress site (they are blocked from my work area), real photos, and a real form tool.
