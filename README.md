# Happy Birthday, Kitty ❤️

This is a single-page birthday website for Kitty (version 2.2), with six sections:

1. The birthday greeting.
2. A letter for Kitty.
3. What makes you so special to me.
4. From my heart.
5. A personal note: no visible heading; called `apology` inside the code.
6. The final birthday wish.

As Kitty scrolls, each section's words gently dissolve in and out, and the roses and baby's breath move very slightly. Real rose petals float across the whole screen on a gentle breeze, from the greeting to the sunset, even when she stops scrolling. Section 5 of this README explains how that works and how to tone it down. `CHANGELOG.md` lists everything that changed since version 1.0.

It is plain HTML, CSS and a little JavaScript: no build step, no frameworks, no analytics and no trackers. Every file it needs (fonts, images and icons) is in this folder, so nothing is loaded from other websites.

```
kitty-birthday/
├── index.html          all the words live here
├── styles.css          layout, colours and typography
├── script.js           scroll fallback, pauses off-screen motion, optional music button
├── favicon.svg         browser tab icon
├── robots.txt          asks search engines not to crawl the site
├── README.md           this file
├── CHANGELOG.md        what changed in each version
└── assets/
    ├── images/         photos, backgrounds, paper textures, icons
    ├── fonts/          Great Vibes, Allura, Lora (+ their licences)
    └── audio/          empty: see "Adding music"
```

---

## 1. Preview it on your Mac

**Option A: a local web server (recommended, behaves exactly like the live site)**

1. Unzip the download. You'll get a `kitty-birthday` folder, for example in `Downloads`.
2. Open **Terminal** (press ⌘ Space, type *Terminal*, press Return).
3. Type the following and press Return after each line:
   ```
   cd ~/Downloads/kitty-birthday
   python3 -m http.server 8000
   ```
   If macOS asks to install the "command line developer tools", click **Install**, wait, and run the second line again.
4. Open Safari or Chrome and go to **http://localhost:8000**
5. To see the phone layout on the Mac:
   - **Chrome:** View → Developer → Developer Tools, then click the phone/tablet icon.
   - **Safari:** first tick Settings → Advanced → "Show features for web developers". Then use Develop → Enter Responsive Design Mode.
6. When you're done, go back to Terminal and press **Control + C**.

**Option B: double-click `index.html`.** This also works for a quick look. A local server (option A) is closer to the real thing.

To try it on your iPhone before publishing, deploy it first (section 2). Then open the private link on the phone.

---

## 2. Put it online on your own domain

Pick **one** of these. Using a subdomain such as `kitty.yourdomain.com` is the cleanest, because it doesn't touch your main website.

### Option A: Netlify (free, drag and drop, automatic HTTPS)

1. Go to **app.netlify.com** and sign in or create a free account.
2. Open your team's **Projects** page. Use **Add new project → Deploy manually**.
3. Drag the whole **`kitty-birthday` folder** onto the drop zone. Drag the folder itself: `index.html` must be at its top level.
4. Netlify gives you a temporary address like `https://something-123.netlify.app`. Open it and check the site.
5. Connect your domain:
   1. In the project, open **Domain management → Add a domain** and choose "a domain you already own".
   2. Enter the address you want, for example `kitty.yourdomain.com`.
6. Netlify then shows the DNS record to create. Do this where your domain's DNS is managed (your registrar, or Cloudflare).
   - For a subdomain it is normally a **CNAME** record:
     - name `kitty`
     - value `something-123.netlify.app`
   - Copy the exact values Netlify shows you.
7. Wait for the DNS to update. This takes minutes, sometimes a few hours.
8. Netlify then issues the HTTPS certificate automatically. Visit `https://kitty.yourdomain.com`.
9. **To update the site later**, don't use the main Netlify Drop page, because that creates a *new* site. Open this project, go to **Deploys**, and drag the updated folder into the drop area there.

### Option B: your existing web host (cPanel, Plesk or FTP)

1. Open your host's **File Manager**, or connect with an FTP app such as Cyberduck or FileZilla.
2. Inside the web root (often `public_html`), create a folder, for example `kitty`.
3. Upload **everything inside** `kitty-birthday` into that folder. Keep the `assets` folder structure as it is.
4. The site is now at `https://yourdomain.com/kitty/`.
5. Optionally, create a subdomain in your host's control panel and point it at that folder.

### Option C: Cloudflare Pages (free)

1. In the Cloudflare dashboard, go to **Workers & Pages** and create a Pages project with **direct upload**.
2. Drag in the `kitty-birthday` folder (or the ZIP).
3. In the project, open **Custom domains → Set up a domain** and follow the steps.

Menu names change from time to time. If a button has moved, the provider's help pages still use these same steps.

### After publishing (any option)

- Open the link in a **private/incognito window**, both on your phone and on a computer. That way you see exactly what Kitty will see, without being signed in anywhere.
- **Link preview:** iMessage, WhatsApp and similar apps need a full address for the preview picture.
  1. In `index.html`, find this line:
     ```html
     <meta property="og:image" content="assets/images/share-preview.jpg">
     ```
  2. Change it to your real address, for example:
     ```html
     <meta property="og:image" content="https://kitty.yourdomain.com/assets/images/share-preview.jpg">
     ```
  3. Upload again.

### Privacy: "noindex" is not a password

The page tells search engines not to list it: a `noindex` tag in `index.html`, plus `robots.txt`. Google and other well-behaved search engines respect this.

**It is not protection.** Anyone who has the link, or guesses it, can open the page.

- Use an address that isn't easy to guess, and only share it with Kitty.
- For real privacy, use a password or access feature from your host. Examples are Netlify's site protection, Cloudflare Access, or a password-protected folder in cPanel. Availability depends on your plan.

---

## 3. Edit the words

All the text is in **`index.html`**.

**Which editor to use:**

- A code editor is best, for example Visual Studio Code (free) or BBEdit.
- If you use **TextEdit**, first open TextEdit → Settings → **Open and Save** and tick **"Display HTML files as HTML code instead of formatted text"**. Then open the file.

**How to edit:**

1. Use ⌘F to find the sentence you want to change, for example `On your special day`.
2. Change only the words between the tags. Leave anything inside `< >` as it is.
3. Save the file and refresh the browser to check.

Where each part lives:

| What | Look for this text in `index.html` |
|---|---|
| Big greeting | `<span class="hero__line">Happy</span>` (three lines: Happy / Birthday, / Kitty) |
| Supporting message | `I wanted to make something special for you` |
| Letter heading and message | `To My Kitty,` and `On your special day` |
| Section 3 heading | `What Makes You So Special to Me…` |
| Section 3 list | each `<li>…<span>The way you stay true to yourself</span></li>` line; copy a whole `<li>` line to add one |
| From my heart | the three `<p>` paragraphs starting `I don’t know what the future holds` |
| Section 5 (personal note) | the `<p>` starting `I know I hurt you when I left` |
| Final wish | `Of all the things I could wish for today` |
| Final greeting | `Happy Birthday <span class="nowrap">once again,</span>` |
| Signature | `With love,` and `Your Aron` |
| Browser tab title | the `<title>` line at the top |

**Tips:**

- The hearts after "Kitty" are drawn illustrations. The `<span class="sr-only"> ❤️</span>` right after them is invisible text for screen readers, so leave it.
- The text uses curly apostrophes (’) to match the elegant fonts. A straight ' works too.
- Browsers show several spaces in a row as a single space. This affects the three spaces in "believe in   prayers.": they are kept in the file exactly as you wrote them, but on screen they appear as one.
- If you make a line much longer, check it on your phone. The layout adapts automatically, but long words in the script font take up more room.

---

## 4. Adding music (optional)

There is **no music** by default, and nothing ever plays on its own.

1. Use only a song you have the right to use: your own recording, an original piece, or a properly licensed track. Don't use copyrighted songs.
2. Put the file in `assets/audio/`, for example `assets/audio/our-song.mp3`. An `.mp3` or `.m4a` file works on iPhone and Android.
3. In `index.html`, change `<body data-music="">` to `<body data-music="assets/audio/our-song.mp3">`.

A small **Play music** button then appears in the bottom-right corner. Kitty can tap it to play and tap again to pause.

---

## 5. The movement: dissolves, flowers and petals

**What happens:**

- **Words:** each section's words fade in and rise a few pixels as it scrolls into view. They're fully clear before they reach the middle of the screen. As a section leaves through the top, its words and flowers soften while the next section arrives. Scrolling back up reverses this exactly.
- **Roses:** they sway very slowly (under 1°, a few pixels) and move at a slightly different speed from the page.
- **Baby's breath:** it sways from the base of its stems.
- **Floating petals:** real rose petals are carried across the whole screen by a gentle breeze and keep moving when the scrolling stops.
  - **How many:** about 10 are on screen at once on a phone and about 16 on desktop.
  - **How they move:** each petal has its own size, depth, speed and curved path: diagonal, sideways or falling. Each tumbles in 3D as it goes, and nearer petals are larger and faster.
  - **How they repeat:** when a petal leaves the screen, it gets a fresh path while it's out of sight, so nothing jumps.
  - **On top of the page:** they float above every section on a see-through layer that never blocks a tap or a scroll.
- **Kept still:** the gift, the candle, the golden heart pin and the lantern.

**How it's built:**

- Only native scrolling is used: no snapping, no hijacking.
- Only `transform` and `opacity` are animated, which phones handle smoothly.
- Each section's flower movement pauses while that section is off-screen.
- Safari 26 and later, and Chrome or Edge 115 and later, use built-in CSS scroll-driven animations. Older browsers, including iPhones on iOS versions before 26, get the same effect from a small script.

**Reduce Motion:** if Kitty's iPhone has Reduce Motion turned on (Settings → Accessibility → Motion), the page is completely still. Everything is shown in place.

**To tone the movement down or switch it off,** open `styles.css` and find the section titled "Motion (V2)":

- **Fewer floating petals:** in `script.js`, find `var count = vw >= 1100 ? 20 : vw >= 700 ? 17 : 15;` and lower the numbers. They are for desktop, tablet and phone. About a third of them are off-screen at any moment.
- **Slower floating petals:** in the same function, lower the `(48 + depth * 82)` speed figures, in pixels per second.
- **No floating petals:** in `script.js`, delete the line `setupPetalSky();`. The resting petals from version 2.0 then return in their places.
- **Less sway:** lower `--sr` (rotation) in the `.sway`, `.sway--rose-side`, `.sway--flower` and `.sway--petal` rules.
- **No flower sway at all:** in that section, change `animation: sway-rose 13s …` to `animation: none;`.
- **No dissolves at all:** in `script.js`, delete the line `if (!reduceMotion) setupMotion();`. The page then looks exactly like the Reduce Motion version.

---

## 6. About the images (please read)

The photographic pieces come from the reference collage you approved:

- the roses
- the gift and candle
- the letter rose
- the baby's breath
- the golden heart
- the petals
- the lantern with roses

Each piece was cut out separately, cleaned, given soft transparent edges and upscaled 2×. The page rebuilds each section from these separate images, with real HTML text; the collage is never just stretched across the page.

The other pieces were generated in code from colours sampled from that reference:

- the candle-light bokeh and wooden table
- the sunset sky and blurred city
- the vintage paper textures
- the brush stroke

The heart illustrations are drawn as SVG in `index.html`.

The source pieces in the collage were small (about 250–400 pixels each). They look good on phones, but on a large or Retina desktop screen they are a little softer than true high-resolution photography.

**For the sharpest result**, replace them with higher-resolution versions. Keep the same filenames and the same kind of composition:

| File in `assets/images/` | Where it appears | Now | Recommended | Notes |
|---|---|---|---|---|
| `hero-roses.webp` | Section 1, top-left | 512×800 | 1024×1600 | Red roses on a dark wooden table. Must touch the left and top edges; transparent fade on the right and bottom. |
| `hero-gift-candle.webp` | Section 1, top-right | 516×800 | 1032×1600 | Cream gift box with a red satin ribbon and a lit candle in glass. Must touch the right edge; transparent fade on the left, top and bottom. |
| `hero-bg-mobile.webp` | Section 1 background, phones | 1080×1920 | 1290×2796 | Warm bokeh lights above a dark wooden table, no objects. |
| `hero-bg-desktop.webp` | Section 1 background, wide screens | 1920×1200 | 2880×1800 | Same scene, landscape. |
| `letter-rose.webp` | Section 2, left; also Section 5, mirrored on the right | 724×500 | 1448×1000 | A single red rose with stem on soft cream light. Must touch the left edge; fade on the other sides. |
| `babys-breath.webp` | Section 3 (beside the card), and faint in Sections 4 and 5 | 576×552 | 1152×1104 | Delicate white baby's breath, soft background, faded edges. |
| `gold-heart.webp` | Section 3, the "pin" on the card | 218×188 | 436×376 | Small golden wire heart, transparent background. |
| `petal-1.webp`, `petal-2.webp`, `petal-3.webp` | The floating petals (15–20, some mirrored), and the seven resting petals shown with Reduce Motion | about 200×180 | 2× that | Single red rose petals, transparent background. |
| `sunset-bg-mobile.webp` / `sunset-bg-desktop.webp` | Section 6 sky | 1080×1920 / 1920×1200 | 1290×2796 / 2880×1800 | Dusk sky with a blurred city at the very **bottom** edge. The table is drawn by the CSS, so leave it out. |
| `lantern-roses.webp` | Section 6, bottom-right | 728×752 | 1456×1504 | Glowing lantern with red roses on a table. Must touch the right and bottom edges. The table's top edge should sit about 30% of the image height above its bottom. If yours differs, change `--table-h` in `styles.css` (the `.wish` rule). |
| `paper-cream.webp`, `paper-card.webp` | Paper textures | 512×512 | 512–1024 | Must tile seamlessly. |
| `brush-stroke.webp` | Section 6, behind "Happy Birthday once again" | 1400×420 | 2800×840 | Cream paint stroke on a transparent background. |
| `share-preview.jpg` | Link preview picture | 1200×630 | 1200×630 | Any image; currently a screenshot of the greeting. |
| `apple-touch-icon.png` | iPhone home-screen icon | 180×180 | 180×180 | |

WebP is used because it is small and supported by current Safari, Chrome, Firefox and Edge. If you replace an image with a JPG or PNG, update its filename in `index.html` (and in `styles.css` for the paper textures and brush stroke).

---

## 7. What was tested

**Version 2.2 (signature).** The only change to the website is the signature, which now reads "Your Aron". In Chromium, at all nine sizes:

- the new name stays on one line
- it keeps the same Allura font, size, champagne colour and centring
- every section keeps exactly the same height
- the floating petals are unchanged
- there are no errors


**Version 2.1 (floating petals).** These tests ran in Chromium 158, headless, at all nine sizes listed below.

- **Counts:** about 10 petals on screen on a 390 px phone (5–15 over time), and about 16 on a 1440 px desktop (11–19).
- **Recycling:** in 70-second real-time runs on a phone and a desktop, all 207 restarts happened completely off-screen.
- **Readability:** on average about 2% of the visible text sits behind a passing petal at any instant, with a peak of 4–9%. Each petal passes in well under a second.
- **Tab and settings:**
  - Hiding the tab pauses every petal, and showing it again resumes them. I simulated hiding the tab in the browser.
  - With Reduce Motion, there's no petal layer and no animation, and the seven resting petals are shown.
- **No side effects:**
  - no horizontal scrolling and no errors at any size
  - `index.html` and every image are byte-for-byte identical to version 2.0, so all words, layouts, roses, typography and dissolves are untouched

The version 2.0 tests below still apply to everything else.


All tests ran on version 2.0, in Chromium 158 (headless, via Playwright), with phone sizes in mobile emulation.

**Sizes:**

- phones: 320, 375, 390 and 430 px
- tablets: 768 (portrait) and 1024 (landscape)
- desktop: 1440 and 1920
- a phone in landscape: 844×390

**At every size:**

- no horizontal scrolling
- no text running off-screen
- every image and font loads from the local files, with no failed requests and no JavaScript errors
- body text is at least 17 px
- no layout shift while loading and scrolling (layout-shift score 0)
- nothing is loaded from outside the site (21 local files, about 450 KB)

**Words:** every heading, sentence and list line was compared automatically with the text in your V2.0 brief, and all of them match exactly. The word "Apology" appears nowhere on the page.

**Dissolves:**

- The page was sampled at many scroll positions going down, then at the same positions coming back up. Every opacity and position value was identical in both directions.
- Words in the middle part of the screen are never dimmed while being read.
- Both versions were tested: the native CSS version, and the script fallback for older browsers (forced on). They agree to within 0.07 opacity and 1.5 px.

**Flowers and petals:**

- **Size of the movement:**
  - roses sway under 1° and up to 4 px
  - baby's breath sways up to 1.4°
  - petals drift ±12–24 px and turn 6–12°, plus a small float of 5° and up to 6 px
  - cycles last 9.5–13 seconds
- **Pausing:** each section's swaying runs only while that section is on screen.
- **Overlaps:** text was checked against the moving decorations at every sampled scroll position. Petals never touch the words. The only overlaps are intended ones, where flowers or roses sit behind the opaque paper cards, and the letter rose's transparent bottom fade brushing its heading by 2–3 px.

**Other cases:**

- **Reduce Motion:** nothing animates, and all words and flowers are fully visible.
- **JavaScript turned off:** all content is visible.
- **Opened straight from disk:** works in Chromium.
- **Music button:** unchanged from version 1.0 and still hidden by default.
- **Comparison with version 1.0:** the first screen matches. The only difference is that the greeting's roses are about 7% larger, because their edges are over-scanned so the sway never reveals a gap.
- **Contrast** of the new and changed text: 8:1 or better.

**Not tested:** (also for versions 2.1 and 2.2)

- real iPhones or iPads (Safari/WebKit), real Android phones, or Firefox
- frame rate on a real phone (headless Chromium can't measure that meaningfully)
- your live domain

Before sending the link, open it on your iPhone and scroll through slowly once, then quickly once.

---

## 8. Licences

- **Great Vibes, Allura and Lora:** SIL Open Font License 1.1. The licence files are in `assets/fonts/`. They allow free use, including on websites.
- **Photographic pieces:** taken from the reference image you supplied.
- **Everything else** (code, generated textures, illustrations) was made for this project.
