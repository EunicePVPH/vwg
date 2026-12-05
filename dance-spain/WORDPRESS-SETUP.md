# Dance Spain 2027 on WordPress (with Fluent Forms)

**Yes, you can keep the same design.** Only the form changes. The page keeps a spot where your Fluent Forms form shows up. The page styles it to match: same square boxes, bold labels, black chips and black button.

You do not need a plugin for the design. You only need Fluent Forms for the form.

## The easy way: send me two things, I send you one finished file
1. Your **Fluent Forms number** (the number in `[fluentform id="9"]`). *Already done: yours is 9.*
2. Your **photo folder address**, or just the **File URL of any one uploaded photo** (I will cut off the file name for you).

I fill them in and send you **one HTML file** to paste into one Custom HTML block. Nothing to edit. Steps 3 and 5 below are then already done.

---

## Where the photos and files are

| What | Where |
|---|---|
| **16 photos, ready to upload** | `dance-spain-photos.zip` (same folder as this file) |
| The same 16 photos, loose | `dance-spain/netlify-site/assets/photos/` |
| The same photos inside the Netlify zip | `dance-spain-netlify-site.zip`, then `assets/photos/` |
| The page for WordPress | `dance-spain-wordpress.html` (or `dance-spain-wordpress-minified.txt`) |
| Logo | Already inside the page. Nothing to upload |
| Fonts (Anton and Inter) | Load by themselves from Google Fonts. Nothing to upload |
| Video or music | None yet. Add them later with a full web address |

**Please remember:** these 16 photos are **temporary, AI-made concept images**. They are not real students, teachers or trips. Use them to preview the design. Replace them before you launch. Details: `PHOTO-SOURCES.md`.

---

## Step 1. Upload the photos

1. Unzip `dance-spain-photos.zip`. On an Android phone: open it in the **Files** app and tap **Extract**.
2. In WordPress, go to **Media**, then **Add New**.
3. Select **all 16 `.jpg` files** and upload them **in one go**. (Do not upload `READ-ME.txt`.) Uploading together puts them in the same folder.
4. Tap any uploaded photo and copy its **File URL**. It looks like this:
   `https://yoursite.com/wp-content/uploads/2026/12/flamenco-courtyard.jpg`
5. **Delete the file name at the end, and the last slash.** What is left is your **photo folder address**:
   `https://yoursite.com/wp-content/uploads/2026/12`
   Keep it. You need it in Step 3.

WordPress may also add `-scaled` to a file name (for example `tapas-plaza-scaled.jpg`). That is normal. The finished file I send uses the **exact web address** of each photo, so the name does not matter. If you send me all 16 File URLs, I use them as they are.

If WordPress adds `-1` to a file name, a photo with that name was uploaded before. **If you already uploaded an earlier set of these photos, delete them first** (Media, then select and delete), then upload again. The photos changed on December 5, so old copies show the repeated faces.

---

## Step 2. Build the form in Fluent Forms

In Fluent Forms, tap **New Form**, then **Blank Form**, and add these fields in this order:

| Field label | Field type | Required? | Notes |
|---|---|---|---|
| Student name | Text | Yes | |
| School | Text | Yes | Put **School** and **Grade** in a 2-column row. School on the left |
| Grade | Text | Yes | |
| Dance styles of interest | Checkbox | No | Options: Flamenco, Hip Hop, Latin, Lyrical, Not sure yet. **Optional:** in the field's **Advanced** tab, set **Container Class** to `ds-fluent-chips`. The options then look like the black chips on the page |
| Dance experience level | Dropdown | No | Placeholder: Choose one (all levels welcome). Options: No experience yet, Beginner, Intermediate, Advanced, Not sure |
| Parent or guardian name | Text | Yes | |
| Parent or guardian email | Email | Yes | Put this and **Parent phone** in a 2-column row |
| Parent phone | Phone or Text | No | |
| Questions or comments | Textarea | No | |
| Consent | One checkbox (or the Terms and Conditions field) | Yes | Text: *I am the student's parent or guardian, or I have my parent or guardian's permission to share these details. Tour Architex may contact me about Dance Spain 2027.* |
| Submit button | | | Text: **Send My Interest** |

**Please do not add** passport, ID or medical questions. The page tells visitors not to send them.

If you do not find **Container Class**, skip it. The form still looks right. The options just show as simple tick boxes.

### Form settings

- **Confirmation message** (Settings, then Confirmation Settings, "Same page"): something like *Thank you! We received your interest and will be in touch.* Only promise what Tour Architex can do.
- **Email to Tour Architex** (Settings, then Email Notifications): send to `JL@tourarchitex.com`. Use the smart code picker in the message box to add the answers.
- **Spam:** Fluent Forms has a hidden spam trap (honeypot). Check that it is on. If spam still comes in, add the reCAPTCHA or Turnstile option.
- Answers are saved in **Fluent Forms, then Entries**. They include details about people under 18, so keep your WordPress login safe.

When you save the form, Fluent Forms shows a **shortcode** like `[fluentform id="3"]`. The **number** is your form number.

---

## Step 3. Put the page on WordPress

1. Open `dance-spain-wordpress.html`. **Select all, then copy.**
2. Open your WordPress page. Tap **+** and add **one Custom HTML block**.
3. **Paste everything** into that one block. Do not split it.
4. **Skip this step if I already filled in your photo folder address.** Otherwise: near the top is the SETTINGS block. Find the line `assetBase: ''` (it is in the `layout` part, close to `tempMediaNotice`). Put your **photo folder address** from Step 1 between the quote marks. Example:
   `assetBase: 'https://yoursite.com/wp-content/uploads/2026/12'`
5. **Skip this step if the first lines of the file say your form number is already filled in.** Otherwise search for `YOUR_FORM_ID` and replace it with your form number from Step 2. Keep the quote marks and the square brackets: `[fluentform id="3"]`
6. **Publish** and look at the page on your phone.

Tip: it is easier to make the two edits in steps 4 and 5 in a text app **before** you paste, then paste once.

---

## If something looks wrong

| What you see | What to do |
|---|---|
| Plain color boxes where photos should be | The photo folder address is wrong or empty. Test it: paste your folder address, then `/flamenco-courtyard.jpg`, in a browser tab. The photo should open. The "Better with friends" photo stack hides itself if no photos load |
| A box that says **"The form is not showing right now"** with an **Email Jose** button | The page could not find the form. **1)** Look at the **real page**, not the editor. The editor's preview cannot run Fluent Forms, so it always shows this box. Use **Update**, then **View Page** (or **Preview in new tab**). **2)** In Fluent Forms, open **All Forms** and check that form **9** exists, is saved and is on. **3)** Still the box? Your editor may not run shortcodes inside a Custom HTML block (some page builders do not). Add a **Shortcode** block on the same page, anywhere, with `[fluentform id="9"]`. The page finds that form by its number and **moves it into the Interest form card** by itself, with the same look. You can leave the old line in place |
| Odd gaps or stray lines after pasting | Use `dance-spain-wordpress-minified.txt` instead (one line) |
| Form fields look a little different from the page | Leave Fluent Forms styling at its default. The page overrides it inside the white card. Tell me what looks off |
| Your theme's own header covers the page menu | Set `stickyOffset` in the SETTINGS block to your header's height, for example `80` |

---

## What I tested, and what I could not

**Tested:**
- The full page in a stand-in WordPress page with a theme that tries to change buttons, headings and inputs. The page kept its own look.
- A stand-in for the Fluent Forms form: fields, two-column rows, chips, error messages, the success message and the black Send button. All of it picked up the page's look on phone and computer sizes (360, 390 and 1280 px).
- Photos loading from an uploads folder through `assetBase`, and the page staying clean when they do not load.
- The email box that appears when the form does not load.
- A form added in a separate Shortcode block (before or after the page): the page moves it into the Interest form card, and it still shows errors and the thank-you message. A different form number is left alone.

**Not tested:**
- **The real Fluent Forms plugin.** The stand-in is a copy of its page markup that I wrote from memory. The look should carry over, but please check the real form on your phone and tell me what looks off. Small fixes are quick.
- A real WordPress site and real hosting.
- A real Android phone. I tested phone-size screens.

The small "Concept photos, not real participants" notes are **off** in the finished WordPress file, at your request. To show them again, change `tempMediaNotice: false` to `tempMediaNotice: true` in the SETTINGS block.
