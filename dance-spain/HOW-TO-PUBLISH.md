# How to Publish Dance Spain 2027

You can do this from your phone.

## A. Put the new design on Netlify (do this now)
I could not publish it myself: my work area is not allowed to reach Netlify. The new design is ready in a zip file.

1. Download `dance-spain-netlify-site.zip` and, if you can, unzip it. (`index.html` must sit at the top of the folder, not inside another folder. In this zip it does.)
2. Open Netlify in your phone browser. Go to your **tourarchitex-dancespain** project, then **Deploys**.
3. Find **"Drag and drop your project folder here, or browse to upload"**. Tap **browse to upload** and pick the zip (or the unzipped folder, if Netlify asks for a folder).
4. Wait for **Published**. Then open https://tourarchitex-dancespain.netlify.app/ and refresh.

If the page looks old, close the tab and reopen it, or open it in a private tab.

The site is set to **not appear in search engines** for now (it is a preview). Remove `robots.txt` and the `noindex` line in `index.html` when you launch for real.

## B. To change photos on the Netlify preview
Edit `assets/media-config.js` and upload again (step A). See `media-assets.md`.

## C. WordPress (with a Fluent Forms form)
Full steps are in **`WORDPRESS-SETUP.md`**. Short version:

| File | Use it when |
|---|---|
| `dance-spain-photos.zip` | You need the photos to upload to **Media > Add New** (unzip first) |
| `dance-spain-wordpress.html` | **Start here.** Easy to read and edit. Photos are included. The form is a Fluent Forms spot |
| `dance-spain-wordpress-minified.txt` | You see odd gaps after pasting (can happen in the Classic editor or a page builder). One line, so hard to edit by hand |
| `dance-spain-preview.html` | Only for looking at the page in your browser. Not for WordPress |

1. Upload the 16 photos to **Media > Add New**. Copy the folder address of the uploaded photos.
2. Build your form in Fluent Forms. Copy its number.
3. Open `dance-spain-wordpress.html`, **select all, then copy**.
4. In WordPress, open the page, tap **+** and add **one Custom HTML block**. **Paste** everything into it.
5. In the SETTINGS block, put the photo folder address in `assetBase: ''`. Replace `YOUR_FORM_ID` with your form number. (If you send me both, I fill them in and send one finished file.)
6. Publish and check the page on your phone.

The Netlify preview keeps its built-in form (it opens an email, and never says "thank you" by itself). The WordPress version uses Fluent Forms instead.

The WordPress files were tested in a stand-in WordPress page and with a stand-in Fluent Forms form, **not** with the real plugin or a real WordPress site yet. See the end of `WORDPRESS-SETUP.md`.
