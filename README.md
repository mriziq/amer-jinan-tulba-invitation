# Amer & Jinan Tulba — Engagement Invitation · Design System

A pixel-accurate, fully self-contained HTML reproduction of the **"Amer and Jinan Tulba"**
Tulba engagement invitation (source: `Amer and Jinan Tulba.pdf`), documented so anyone can
pick it up, edit the copy, and extend the same visual language across the rest of the website.

The single deliverable is **`index.html`** — open it directly in any browser. It has no build
step, no external requests at runtime (fonts and imagery are embedded as base64), and is
responsive (the card scales with the viewport via container-query units).

---

## 1. Files in this directory

| File | Purpose | Notes |
|---|---|---|
| `index.html` | The invitation page (the deliverable) | Self-contained; fonts + background + florals embedded |
| `Felfel.otf` | Arabic display font | Inlined into `index.html` as base64 |
| `Monterchi-Book.ttf` | English serif — **trial** | ⚠️ Do **not** use: digits are broken placeholders (see §8) |
| `Monterchi-Extrabold.ttf` | English serif — **trial** | ⚠️ Same broken-digit issue |
| `Monterchi-Thin.ttf` | English serif — **trial** | ⚠️ Same broken-digit issue |
| `top-floral.svg` | Top floral ornament (vector) | Inlined into `index.html` as an inline `<svg>` |
| `bottom-floral.png` | Bottom floral ornament (raster, alpha) | Inlined into `index.html` as base64 |
| `rose-panel.png` | Rose interior panel with deckle edge | Used only as an extraction intermediate |
| `Amer and Jinan Tulba.pdf` | Original design source | 360 × 504 pt (5:7), Canva export |

---

## 2. The design, in three layers

The invitation is best understood as **three stacked layers**. This is the mental model to
hold when you re-skin or extend it.

### 2.1 Background (the canvas)

| Layer | Color | What it is |
|---|---|---|
| Page backdrop | `#F2ECE3` (warm ivory) | The area *outside* the card — the page/site background. Lightened at top-center by a `#F8F3EC` radial highlight. |
| Card frame | `#4E0017` (maroon) | The outer border/ground of the card itself. |
| Interior panel | `#81585E` (rose) | The main surface everything sits on. |
| Deckle edge | `#E3D6C1` (cream) | The irregular, hand-torn-looking paper edge where the rose panel meets the maroon frame (~22–40 pt band, wavy). |
| Paper grain | subtle light texture | A faint paper texture over the rose panel, ~50% opacity. |

> **In practice:** the maroon frame, rose panel, deckle edge and paper grain are *baked into a
> single background image* (`.bg`), composited from the PDF's paper image + soft-mask blended
> over the maroon. The page backdrop behind the card is CSS (`body`).

### 2.2 Foreground (the decoration)

| Element | Color | Form |
|---|---|---|
| Top floral ornament | `#E8E2D6` (cream) | A symmetric vector flourish across the top (inline SVG, full-width). |
| Bottom floral ornament | `#541F2B` (dark maroon) | A smaller raster flourish at the bottom center (PNG with alpha). |
| Divider | `#FAF6F1` (near-white cream) | A thin horizontal line with a small diamond at each end, between the invitation and time blocks. |

### 2.3 Text

| Role | Font | Color | Size | Treatment |
|---|---|---|---|---|
| Arabic heading («جنان و عامر») | **Felfel** | `#E8E2D6` (cream) | `13.9cqw` | RTL, `line-height: 1.35`, centered |
| English body (all 8 lines) | **Monterchi Serif Regular** | `#E8E2D6` (cream) | `2.5cqw` | UPPERCASE, centered, `letter-spacing: 0.093em`, `line-height: 0.93` |

All text is **cream on the rose panel** — the only text color used. The wide tracking and
uppercase give the formal invitation feel; the Arabic sits large at the top as the display
headline.

---

## 3. Design tokens

### 3.1 Color

| Token | Hex | RGB | Semantic role | Used for |
|---|---|---|---|---|
| `--maroon` | `#4E0017` | `78 0 23` | **Primary / dark surface** | Card frame, page ground behind the panel |
| `--rose` | `#81585E` | `129 88 94` | **Surface / accent** | Interior panel (the main canvas for content) |
| `--cream` | `#E8E2D6` | `232 226 214` | **On-surface text / decor** | Body text + top floral fill |
| `--divider` | `#FAF6F1` | `250 246 241` | **Muted accent** | Divider line + diamond flourishes |
| `--floral-dark` | `#541F2B` | `84 31 43` | **Decorative (dark)** | Bottom floral ornament |
| `--deckle` | `#E3D6C1` | `227 214 193` | **Edge / border** | Paper "deckle" edge halo |
| `--backdrop` | `#F2ECE3` | `242 236 227` | **Page background** | Area behind the card (with `#F8F3EC` radial highlight) |

Color hierarchy, in order of prominence:

1. **`#E8E2D6` cream** — the star: all legible content (text + top floral) is this one color.
2. **`#81585E` rose** — the dominant surface; the largest area of the design.
3. **`#4E0017` maroon** — the grounding dark frame that contains everything.
4. **`#541F2B` dark maroon** — the bottom ornament, visually anchors the lower half.
5. **`#FAF6F1` divider** — the lightest touch, a quiet separator.
6. **`#F2ECE3` ivory** — only appears *outside* the card, on the surrounding page.

The three "cream" values are close but distinct — use them deliberately:

- **`#E8E2D6`** (text, top floral) — the "content" cream.
- **`#E3D6C1`** (deckle edge) — slightly deeper/warmer, for the paper edge.
- **`#FAF6F1`** (divider) — the lightest, for the divider only.

In the CSS, `--maroon`, `--cream`, and `--divider` are declared as variables on `:root`;
the remaining tones are baked into the embedded background image and ornament assets. To
re-skin, change the variables first, then re-bake the background (see §7).

### 3.2 Typography

| Role | Font | Weight | Size (relative) | Notes |
|---|---|---|---|---|
| English body | **Monterchi Serif Regular** | 400 | `2.5cqw` | The *exact* PDF subset (embedded) |
| Arabic display | **Felfel** | 400 | `13.9cqw` | Commercial Arabic display face |
| English fallback | Cormorant | 400–600 | — | Loaded via Google Fonts (offline-safe fallback) |
| Arabic fallback | Lateef | 400/700 | — | Loaded via Google Fonts (offline-safe fallback) |

English line spacing: `line-height: 0.93`, `letter-spacing: 0.093em`.
Arabic: `line-height: 1.35`, `direction: rtl`, `unicode-bidi: isolate`.

### 3.3 Layout & spacing

The card is a **5:7** aspect-ratio container (`width: min(90vw, 720px)`). All internal
positions and sizes are expressed in **`cqw` (container query width units)** so every element
scales proportionally with the card width — this is the key to it being a reusable system.

| Element | Position / size (of card width) |
|---|---|
| Top floral | Full-width inline SVG (preserves 360×504 viewBox) |
| Arabic heading | `top: 27.2%`, `font-size: 13.9cqw` |
| Invitation block | `top: 43.4%` |
| Divider | `top: 51.0%` (line `20.75cqw × 0.21cqw`, diamonds `0.62cqw`) |
| Time block | `top: 54.05%` |
| Date block | `top: 59.0%` |
| Venue block | `top: 62.2%` |
| Bottom floral | `left: 41.26%`, `top: 61.9%`, `13.96% × 34.08%` |

---

## 4. Card anatomy (layering)

Layers stack bottom-to-top via `z-index` inside the `.card` container:

1. **`.bg`** — the full-bleed background JPEG: maroon frame + rose panel + deckle edge +
   paper grain, composited from the PDF's background image and its soft-mask.
2. **`.floral-top`** — inline SVG ornament (cream fill).
3. **`.floral-bottom`** — raster ornament with alpha (dark maroon).
4. **`.text`** blocks (Arabic heading + four English blocks) and the **`.divider`**.

```html
<div class="card">
  <div class="bg"></div>
  <svg class="floral-top" viewBox="0 0 360 504">…</svg>
  <div class="text arabic" dir="rtl" lang="ar">جنان و عامر</div>
  <div class="text block invite">…</div>
  <div class="divider"><span class="diamond"></span><span class="line"></span><span class="diamond"></span></div>
  <div class="text block time">…</div>
  <div class="text block date">…</div>
  <div class="text block venue">…</div>
  <div class="floral-bottom"><img …></div>
</div>
```

---

## 5. Content (the copy)

| Block | Text |
|---|---|
| Arabic (RTL) | **جنان و عامر** — *Jinan and Amer* |
| Invite | TOGETHER WITH THEIR FAMILIES INVITE · YOU TO THEIR TULBA ENGAGEMENT · CELEBRATION |
| Time | ONE O'CLOCK IN THE · AFTERNOON |
| Date | JANUARY 16, 2027 |
| Venue | NEW REZA'S: 40 N TOWER RD, · OAK BROOK, 60523 |

Apostrophes are typographic `U+2019` (`&rsquo;`). The Arabic names read **Jinan and Amer**
(updated from the PDF's "Hanan and Amr" per the couple's correction).

---

## 6. Editing the copy

Everything editable is plain HTML text in `index.html` — no image text:

- **Names** → edit the `.text.arabic` div (e.g. `جنان و عامر`).
- **English lines** → edit the `.text.block` divs; `<br>` breaks lines.
- **Date / venue** → edit the `date` and `venue` blocks.

Because fonts are embedded, any new characters you type still render correctly, as long as
they exist in the embedded fonts. ⚠️ The embedded English subset only contains the glyphs
used in the invitation (letters, digits 0–7, `, : ' —`). If you need other characters
(P, Q, X, 8, 9, lowercase, etc.), swap in a fuller Monterchi weight — see §8.

---

## 7. Recoloring / re-skinning

1. **Quick palette change** — edit the three variables in `:root`:
   ```css
   --maroon: #4E0017;
   --cream: #E8E2D6;
   --divider: #FAF6F1;
   ```
   Text and the divider follow immediately.
2. **Full re-color (rose panel / frame / florals)** — the surface is a baked JPEG, so
   regenerate it: take the rose-panel base color + the deckle-edge soft-mask and blend over
   the new maroon (the blend is `pixel = mask·paper + (1−mask)·maroon`). The florals are
   separate assets and can be tinted independently (top = SVG `fill`, bottom = PNG).

---

## 8. Font gotchas (important)

- **The trial Monterchi `.ttf` files are broken for digits.** All numerals (`0`–`9`) share a
  single hollow placeholder glyph, so they look identical and wrong. Do **not** use them.
- The working English font is the **subset embedded inside the PDF** (`MonterchiSerif-Regular`),
  which has correct proportional digits and is what ships inside `index.html`.
- If you need the *full* Monterchi character set (lowercase, punctuation, all digits, bold
  weights), license the complete family from the foundry — the trial files are not a valid
  substitute for text beyond this invitation's limited glyph set.

---

## 9. Extending this as a website design system

This card encodes a reusable visual language. To carry it across pages:

- **Treat the tokens in §3 as your palette & type scale** — maroon `#4E0017` for dark
  surfaces, cream `#E8E2D6` for text on dark, rose `#81585E` as the accent surface, the
  `#F2ECE3`/`#F8F3EC` warm ivory for page backgrounds.
- **Monterchi Serif** is the English display/body serif; **Felfel** is the Arabic display
  face. Use Cormorant / Lateef as the web-font fallbacks.
- **The floral ornaments** (`top-floral.svg`, `bottom-floral.png`) are the brand motif —
  reuse them as section dividers, corners, or watermarks.
- **Proportional layout** — the `cqw` pattern generalizes: put type and ornaments inside a
  `container-type: inline-size` element and size them in `cqw` so every page scales identically
  from mobile to desktop.
- **Motif spacing** — the card uses ~1:1.4–1:1.5 line height on English small caps-style
  uppercase with wide tracking (`0.093em`), which is what gives it the formal invitation feel.

Suggested next steps: extract the tokens into a `tokens.css` shared by other pages, split the
fonts out of the HTML into `/fonts`, and turn the floral SVGs into a reusable `<Flourish/>`
component.
