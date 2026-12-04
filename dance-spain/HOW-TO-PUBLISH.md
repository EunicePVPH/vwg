# How to Publish Dance Spain 2027

You can do this from your phone.

## A. Put the new design on Netlify (do this now)
I could not publish it myself: my work area is not allowed to reach Netlify (both upload routes are blocked). The new design is ready in a zip file. It now also carries its own fonts (`assets/fonts`), so it loads faster and looks the same on every phone.

1. Download `dance-spain-netlify-site.zip` and, if you can, unzip it. (`index.html` must sit at the top of the folder, not inside another folder. In this zip it does.)
2. Open Netlify in your phone browser. Go to your **tourarchitex-dancespain** project, then **Deploys**.
3. Find **"Drag and drop your project folder here, or browse to upload"**. Tap **browse to upload** and pick the zip (or the unzipped folder, if Netlify asks for a folder).
4. Wait for **Published**. Then open https://tourarchitex-dancespain.netlify.app/ and refresh.

If the page looks old, close the tab and reopen it, or open it in a private tab.

The site is set to **not appear in search engines** for now (it is a preview). Remove `robots.txt` and the `noindex` line in `index.html` when you launch for real.

## B. To change photos on the Netlify preview
Edit `assets/media-config.js` and upload again (step A). See `media-assets.md`.

## C. WordPress (after the design is approved)
| File | Use it when |
|---|---|
| `dance-spain-wordpress.html` | **Start here.** Easy to read and edit. All photos are blank, so you add your real ones |
| `dance-spain-wordpress-minified.txt` | You see odd gaps after pasting (can happen in the Classic editor or a page builder). One line, so hard to edit by hand |
| `dance-spain-preview.html` | Only for looking at the page in your browser. Not for WordPress |

1. Open the file, **select all, then copy**.
2. In WordPress, open the page, tap **+** and add one **Custom HTML** block.
3. **Paste** everything into that one block. Do not split it up.
4. Fill in your real photos in the SETTINGS block (see `media-assets.md`).
5. Publish and check the page on your phone.

The WordPress files were rebuilt from this design but **not re-tested in WordPress yet**. We will do that after Jose approves the design. The page only changes things inside its own box, and it needs no plugin, no Node.js and no build step.
