# Changelog

## V2.4 (28 December 2026): iPhone 17 responsiveness polish

- **Safe-area breathing room:** `--pad` now adds `1rem` past `env(safe-area-inset-left/right)` so content stays cleanly separated from the iPhone 17 Dynamic Island in landscape (`874 × 402`).
- **Portrait hero framing:** Moderated vertical top spacing (`22svh`) and title scaling (`clamp(2.85rem, 12.2vw, 5.6rem)`) so the greeting card, message, and divider sit balanced on both Safari (`402 × 712`) and full-screen Home Screen views (`402 × 874`).
- **Complete landscape layout (all 6 sections):**
  - Section 3 ("What Makes You So Special to Me…") uses a compact card with baby's breath beside it instead of overflowing below.
  - Section 5 (`apology`) switches to a 2-column card-and-rose layout in phone landscape instead of stacking a 286px rose underneath.
  - Section 6 (`wish`) respects `env(safe-area-inset-bottom)` for the Home Indicator and scales to fit cleanly inside Safari's `~330px` landscape viewport height.
- **Rotation-aware floating petals:** `script.js` recalibrates petal paths on portrait ↔ landscape rotation while ignoring vertical-only Safari address bar collapse, and `.petal-sky` uses `100lvh` with GPU compositing to prevent bottom-bar gaps on iOS Safari.
- **iOS touch & status bar polish:** `.music` meets Apple's `44px` minimum touch target (`touch-action: manipulation`), and `index.html` sets `theme-color` to `#2a1510` with translucent web-app status bar metadata.
- Files changed: `index.html`, `styles.css`, `script.js`, `CHANGELOG.md`, `README.md`.

## V2.3 (28 December 2026): phones turned sideways

- The greeting card and message now fit on the first screen.
- The letter shows the rose beside the words.
- The final section places the lantern beside the words and sizes it to the screen height.
- Side padding keeps words clear of the Dynamic Island.
- Sideways phones use the phone number and size of floating petals.
- The upright phone design is unchanged. Files changed: `styles.css`, `script.js`, `CHANGELOG.md`.

## V2.2 (11 December 2026): signature

- In the final section, the signature now reads **"With love, / Your Aron"** (previously "With love, / Aron"). The spelling "Aron" is unchanged.
- The font (Allura), size, colour, alignment, spacing and the swash underneath are exactly as before.
- Nothing else on the website changed. The only edit is one line in `index.html`. All other files, images, petals, dissolves, music settings and layouts are byte-for-byte identical to V2.1.
- `README.md` was updated for the new version number and the signature line in the editing table.

## V2.1 (10 December 2026): floating rose petals

V2.1 changes only the rose petals. Every word, font, background, section layout, rose, dissolve and image is exactly as approved in V2.0. `index.html` and all image files are unchanged.

- **Petals that travel across the screen.** A full-screen decorative layer now carries real rose petals on a gentle breeze through all six sections, from the greeting to the sunset. It reuses the existing petal photos, mirrored and turned for variety.
  - **Counts:** 20 petals on desktop (about 16 on screen at once), 17 on tablets, and 15 on phones (about 10 on screen at once).
  - **Paths:** each petal crosses the screen on its own gently curved path. Most travel diagonally with the breeze, some drift sideways, some fall almost straight down, and the odd one is carried the other way.
  - **Movement:** each petal sways side to side with a soft lift and drop, every 2.6–4.6 seconds. That is about 2–3 times faster than V2.0's 9.5-second cycle. Each also tumbles in 3D, either fully flipping or rocking.
  - **Randomness:** size, speed, start position, direction and tumble are random for every petal, and new on every visit.
  - **Depth:** about 45% are small, slower and a little translucent (far away), 35% are mid-distance, and 20% are larger, faster and fully vivid (close by).
- **Continuous and seamless.**
  - Petals keep moving when Kitty stops scrolling, and they move independently of the section dissolves.
  - Each petal starts and ends every crossing fully off-screen. Its next path is chosen while it's out of sight, so petals never jump.
- **Performance.**
  - Only CSS `transform` and `opacity` are animated, and no libraries were added.
  - The layer has pointer events disabled, so taps and native scrolling work as before.
  - Everything pauses while the browser tab is hidden.
- **Reduce Motion.** With Reduce Motion turned on (or JavaScript off), the floating layer isn't created and the page shows the approved V2.0 static design, including its seven resting petals. With motion on, those resting petals are hidden, because petals now travel instead of staying in fixed positions.

Files changed: `styles.css` (one new "Floating rose petals (V2.1)" block added; no existing rule changed), `script.js` (new `setupPetalSky()`), `README.md` and `CHANGELOG.md`.

## V2.0 (10 December 2026)

V2.0 is a refinement of the approved V1.0 design, not a rebuild. All images, fonts, colours, paper textures and the sunset scene are the V1.0 ones. No new image files were added, and none were edited.

### Words

- **Section 2, the letter:** the message is replaced with the new text, including the Malayalam line, exactly as supplied.
- **Section 3:**
  - The heading is now "What Makes You So Special to Me…".
  - The list has five new lines, exactly as supplied, and keeps the drawn heart bullets.
  - The heading is a little smaller so the longer title fits in two lines on phones. It is still large script, about 34px on an iPhone.
- **Section 4, From my heart:** the first paragraph is longer, and the last line now ends "— as always."
- **Section 5 is new.** Its message sits on a paper card with soft deckled edges, on warm vintage paper with soft light. Around it:
  - a deep-red rose (the existing rose photo, mirrored)
  - faint baby's breath
  - two petals
  - a small rose-pink heart

  The section has no visible heading. Inside the code it is identified as `apology`.
- **Section 6, the final wish:** the words are unchanged. It is now the sixth section.

### Scroll-linked dissolves

- Each section's words fade in and rise very slightly as it scrolls into view. They are fully clear by the time they reach the middle of the screen.
- As a section leaves through the top of the screen, its words and flowers soften to about 20% while the next section fades in. This creates a gentle cross-dissolve, and scrolling back up reverses it exactly.
- Section backgrounds never fade, so there are no dark screens or gaps. Scrolling is completely native: no snapping and no scroll hijacking.
- Two section joins now dissolve softly instead of meeting at a straight line: letter into Section 3, and Section 4 into the new Section 5. The torn-paper edges are kept: greeting into letter, Section 3 into 4, and Section 5 into the sunset.
- Browsers with CSS scroll-driven animations (Safari 26 and later, Chrome and Edge 115 and later) run the effect natively in `styles.css`. Other browsers, including older iPhones, get the same effect from a small `requestAnimationFrame` loop in `script.js`.
- This replaces V1.0's one-time fade-in, which only ran once and could not reverse.

### Living flowers

- **Roses** (the greeting bouquet, the letter rose and the new rose):
  - very slow sway of under 1° and about 2–4px, over 12–13 second cycles
  - a slight scroll parallax of 12–26px
  - the photo edges that touch the screen edge are slightly over-scanned, so the movement never reveals a gap
- **Baby's breath:** a gentle sway from the base of the stems (about 1.4°, 10.5 seconds) plus a slight parallax. On the two lighter papers only the white blossoms show, not the photo's square background.
- **Rose petals:** seven petals using the three existing petal photos, mirrored and turned for variety.
  - Each drifts 12–24px and turns 6–12° as you scroll, at its own speed.
  - On top of that, each floats very slightly on its own (about 4–6px and 5°, 9.5 seconds).
  - Each has a soft shadow so it seems to float above the paper.
  - All are placed in the margins, away from the words.
- **Kept still on purpose:** the gift box and candle (only a slight parallax), the golden heart pin, and the lantern. The lantern photo has the table built into it, so moving it would visibly detach it from the table.
- Separate leaf images don't exist in this project; the leaves are part of the rose photos. So the leaves move with their rose and aren't animated on their own, as the brief asked.

### Performance and accessibility

- Only `transform` and `opacity` are animated: no blur, canvas, WebGL or libraries.
- Each section's flower movement runs only while that section is on (or near) the screen.
- With "Reduce Motion" turned on (iPhone: Settings → Accessibility → Motion), nothing moves. Every word and flower is shown in its resting position.
- No new files, fonts or network requests were added.

### Files changed

- `index.html`: new words, Section 5, and wrappers around the decorative photos so they can move.
- `styles.css`: Section 5 styles, soft section joins, the motion layer, and the decoration changes listed above.
- `script.js`: the scroll fallback and pausing off-screen motion. The music button is unchanged.
- `README.md`: updated.
- `CHANGELOG.md`: new.
