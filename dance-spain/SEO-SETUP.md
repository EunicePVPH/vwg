# Dance Spain 2027: SEO Setup (WordPress)

The page already has real headings, real text, photo descriptions and a fast mobile layout. I also added **structured data** (JSON-LD) inside the WordPress file. It tells Google the event name, the dates (March 19 to 27, 2027), the places (Murcia, Granada, Madrid) and the organizer. It has **no price**, because none was given. You do not need to do anything for it.

The parts below are set **in WordPress**, not in the page. Copy and paste the words.

---

## 1. Page title (SEO title)
```
Dance Spain 2027 | Southern Spain Dance Immersion for Teens | Tour Architex
```
(75 characters. Google may cut the end. If your plugin shows red, use this shorter one:)
```
Dance Spain 2027 | Teen Dance Trip to Spain | Tour Architex
```

## 2. Meta description
```
Dance in Madrid, Granada and Murcia, March 19-27, 2027. Flamenco, hip hop, Latin and lyrical for all levels. Students travel with their own dance teacher.
```
(About 155 characters.)

## 3. Page link (slug)
```
dance-spain-2027
```

## 4. Focus keyphrase (Yoast or Rank Math)
```
dance trip to Spain
```
It is fine to leave this empty. The page does not need to score green.

## 5. Social share image
Pick one real, good photo (about 1200 x 630 px). Until your real photos are ready, you can leave it empty or use one of the temporary photos. Do not present AI photos as real students.

---

## Where the SEO settings are in WordPress

**A. On the page itself (the most important one)**
Open the page in the editor. Find your SEO plugin's box:
- **Yoast SEO:** a box called **Yoast SEO** below the page content, and a Yoast icon in the top-right menu. Open **SEO** for the title, slug and description. Open **Social** for the share image.
- **Rank Math:** a **Rank Math** icon at the top right of the editor. Tap it, then **Edit Snippet**. The **Social** tab has the share image.
- **All in One SEO:** a box called **AIOSEO Settings** below the content. Use the **General** tab, then the **Social** tab.

If you cannot find one of these, you may have no SEO plugin yet. Yoast SEO, Rank Math or All in One SEO are all fine. Pick one only.

**B. Make sure the page is allowed in search (check these three)**
1. **Settings > Reading:** the box **"Discourage search engines from indexing this site"** must be **unticked**. This is the one most people miss. If it is ticked, nothing on the site shows in Google.
2. **In the page's SEO box, "Advanced":** **"Allow search engines to show this page"** must be **Yes** (Yoast), or **Index** (Rank Math and AIOSEO). It must not say noindex.
3. **Page status:** **Published**, not Draft, Private or Password-protected.

**C. Link style**
**Settings > Permalinks:** choose **Post name**. Then the page link looks like `tourarchitex.com/dance-spain-2027/`.

**D. After you publish**
- Open `tourarchitex.com/sitemap_index.xml` (Yoast) or `/sitemap_index.xml` (Rank Math). Your page should be listed.
- In **Google Search Console**, paste the page link into the top bar and tap **Request indexing**. If you have not set up Search Console for tourarchitex.com yet, it is free and takes a few minutes.
- Test the structured data at **search.google.com/test/rich-results** by pasting the page link.

---

## Two things to avoid
- **Do not add a second main heading (H1).** The page already has one ("Dance Spain"). If your theme also shows the page title at the top, hide it: in the page's settings, turn off the title, or choose a **blank or full-width template**.
- **Do not copy the Netlify preview's `noindex` and `robots.txt`.** They are only there to keep the preview out of Google.

## What I tested and what I could not
- The structured data reads correctly as JSON in both WordPress files.
- I could **not** open Google's test tool, your WordPress site, or your SEO plugin from my work area. Please run the Rich Results test above after you publish. If Google reports a warning about a missing image or price, that is fine. We do not have a price to add yet.
