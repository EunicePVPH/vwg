# How to Publish Dance Spain 2027 in WordPress

You can do all of this from your phone.

## Which file do I copy?
| File | Use it when |
|---|---|
| `dance-spain-wordpress.html` | **Start here.** Easy to read and edit. |
| `dance-spain-wordpress-minified.txt` | You see odd gaps or extra line breaks after pasting (this can happen in the Classic editor or a page builder). It is one line, so it is hard to edit by hand. |
| `dance-spain-preview.html` | Only for looking at the page in your browser. Not for WordPress. It shows small "Photo slot" tags. |

## Steps (about 5 minutes)
1. Open the file and **select all, then copy**.
2. In WordPress, create or open the page. Tap **+** and add a **Custom HTML** block.
3. **Paste** the whole thing into that one block. Do not split it up.
4. Tap **Preview**. Check the page on your phone.
5. Tap **Publish** or **Update**.

## Make it full width and clean
- In the page settings, choose a **full-width**, **blank** or **canvas** template if your theme has one.
- Turn off the page title, so you do not see two titles.
- If your theme has a sticky header, open the SETTINGS block at the top of the snippet and set
  `stickyOffset` to its height, for example `stickyOffset: 80`. The WordPress admin bar is handled for you.
- The page only changes things inside its own box (`#dance-spain-2027`). Your theme, header and footer are not touched.

## Add your photos and links
See `media-assets.md` (short steps for swapping image and video links). Everything is in the SETTINGS block at the top.
Leave a value as `''` if you do not have it yet.

## Update the Netlify test site (for phone review)
Use `dance-spain-netlify-site.zip`. It holds one file, `index.html`.
1. Open Netlify and your existing Dance Spain site.
2. Go to **Deploys**. Tap **Browse to upload** (or drag the zip in).
3. Pick the zip. Netlify publishes it in about a minute.
4. Open the site link on your phone. It is set to **noindex** so search engines skip it while you review.
To change photos on Netlify, open `index.html` in a text editor, change the links in the SETTINGS block, and upload again.

## The interest form
By default, **Send My Interest** opens the visitor's email app with a ready message to JL@tourarchitex.com.
The page says clearly that nothing is sent until they press Send in their email app. It also has a "Copy my details" button.

To use a real form tool later, set `form.mode` to `'post'` and put your approved form URL in `form.action`.
The page shows "Thank you" only when that URL answers OK. If it fails, the visitor sees an honest error and an email option.
The form never asks for passport or medical details.

## If WordPress removes the JavaScript
Some sites strip `<script>` tags for editors, or a security plugin removes them. Signs: the menu button does nothing,
the carousel does not move, or the form does not check your answers. The text stays readable, but the page is not interactive.

Try these in order:
1. **Ask a site Administrator to paste it.** Administrators can usually save scripts. Editors often cannot.
2. **Use a code snippet plugin** such as WPCode (free). Create a new **HTML snippet**, paste the whole file into it, save, and turn it on.
   Then add the plugin's **shortcode** to your page where you want Dance Spain to appear.
3. **Use your page builder's HTML or code widget** (for example in Elementor), and paste the whole file there.
4. **Ask your web host or developer** to place `dance-spain-preview.html` at its own address, for example `tourarchitex.com/dance-spain/`, and link to it from your menu. Before they do, change `showSlotLabels: true` to `showSlotLabels: false` in its SETTINGS block, so the small "Photo slot" tags are off.

## Before you go live
Open `CHECKLIST.md`. It lists every link, photo and detail that still needs your confirmation, and what I tested.
Quick version:
- [ ] Set up a real form tool, or accept that the form opens the visitor's email app.
- [ ] Add approved photos and videos (written permission for students and other schools).
- [ ] Upload a clean sample itinerary PDF (no "Semana Santa", no student limit) and add its link.
- [ ] Add `applicationUrl`, `parentInfoUrl`, privacy and terms links when they are ready.
- [ ] Open the page on your phone. Tap the menu, swipe the gallery, open a FAQ, and try the form.
- [ ] Add prices, deadlines and accommodation **only** after Tour Architex confirms them.
