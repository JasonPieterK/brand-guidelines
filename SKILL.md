---
name: brand-guidelines
description: Use when the user wants brand guidelines, a brand kit, a design system, design tokens or a one-page brand sheet for an app or product, wants a new brand (name, logo, UI style), asks to add a brand to their set, or builds or styles an app with Tonic, Outpost, Hurdle, Nightjar, Barley or Embun.
---

# Brand guidelines

Every brand from this skill has the same chapters, files, token names and checks. Every brand looks different. **Same structure, different character.** The finished brands in `brands/` show the required depth and finish.

`<skill>` below is the folder that holds this file.

## Pick the job

| The user wants | Do this |
|---|---|
| An app or page in a brand that exists | [Use a brand](#use-a-brand) |
| A new brand | [Make a brand](#make-a-brand), all steps |
| Only one part (logo, tokens) | Steps 1 and 2, the steps that the part needs, then its own step |
| Only a one-page sheet | Steps 1, 2, 3 (concepts, the pick and the master SVG files; no full kit), 4 and 7. Then the check in [templates/one-page.md](templates/one-page.md) in place of step 8 |
| A change to a brand | Change `tokens.json` or the document, then do step 8 |

## Use a brand

1. Read `brands/<brand>/DESIGN.md`. It is short and complete. Obey it over your own taste.
2. Look at `brands/<brand>/<brand>-one-page.pdf`, then at chapters 11, 12 and 15 of `guidelines.html`.
3. Copy `tokens.css` (web) or `theme.ts` (Expo), `fonts/` and the necessary `logo/` files into the app. Use semantic tokens. Do not type HEX values.
4. Do not mix two brands in one app.

| Brand | Fits | Look | Owned device | Font |
|---|---|---|---|---|
| Tonic | Health, habits, lab data | Light, flat white squircles on grey, lime | Dots: dot numbers and dot rows | Host Grotesk, Doto |
| Outpost | Maps, fleet, field work | Dark, green-black, moss, red only for alerts | Contour lines, and glass over terrain | Urbanist |
| Hurdle | Sport, training, timers | Square corners, one loud colour per screen | Tick rulers, and stepped text blocks | Archivo |
| Nightjar | Audio, voice, creators, AI | Black, pills and circles, cobalt and magenta | Fluted light | Geologica |
| Barley | Money, loans, bills | Warm paper, earth tones | Film grain, one hairline curve, folder tabs | Instrument Sans |
| Embun | White wine, tasting, cellar | White, straw gold, soft tint tiles, two-line edges | Two-line edge on solid parts | Inter |

## Make a brand

Work in the user's project, not in the skill folder:

```text
<project>/brand-guidelines/
  docs/                    brief.md, decisions.md
  brands/<slug>/
    tokens.json            the only source of values
    tokens.css, theme.ts   generated
    fonts/                 .ttf, .woff2 and the licence text
    logo/                  the full kit, logo/README.md, logo/concepts/
    guidelines.html, .pdf  16 chapters
    DESIGN.md              rules for the agent that builds the app
    onepage.html           the brand on one A3 page
    <slug>-one-page.pdf
```

If the folder exists, read `docs/` and continue at the first step that is not complete. Say which step you are on.

### 1. Brief
Fill [templates/brief.md](templates/brief.md). Ask only for what the user did not say, with your own recommendation for each question. If the user gives reference images, look at every one. Take principles from them. Do not copy a layout, a logo, a photo or a text.

### 2. Direction
Choose the character before you draw. Fill the direction table in the brief: owned device, corners, surface, numbers, colour rule, fonts, motion, tab bar, default mode.

- **One owner for each device.** The owned device must not be in the table above, or in another brand of the user. Change at least five of the nine rows from the closest brand.
- **Meaning first.** Write one sentence that says what the device, each gradient and each strong colour tell the user. No meaning, no use.
- **Names:** real, simple English words, unless the user has a name. Search the web for apps with the same name in the same category. Record what you find. This is not trademark clearance.

**Stop.** Show the brief and the direction. Continue on the user's yes.

### 3. Logo
Use the `logo-design` skill if it is installed. Make three concepts of different mark types, with a recommendation. **Stop.** The user picks one. Then build the kit from [templates/logo-kit.md](templates/logo-kit.md).

If the user said not to stop, pick your recommendation at each stop and record it in `docs/decisions.md`.

### 4. Tokens
Copy `brands/tonic/tokens.json` from the skill and change every value. Keep every key. Rules: [templates/tokens.md](templates/tokens.md). Then:

```bash
node <skill>/tools/build.mjs --root <project>/brand-guidelines
node <skill>/tools/build.mjs --check --root <project>/brand-guidelines
```

The check must pass before you draw a screen. It fails on low contrast, a missing key, a missing font file or an old generated file.

### 5. Guidelines document
Write `guidelines.html` from [templates/chapters.md](templates/chapters.md). Read it in full first: it is the contract for all 16 chapters. Build chapters 15 and 11 first, because the style is decided there. Write the file in parts.

### 6. DESIGN.md
Write it from [templates/design-md.md](templates/design-md.md), 150 lines at most.

### 7. One page
Write `onepage.html` from [templates/one-page.md](templates/one-page.md).

### 8. Check, look, repair
Do two full rounds at minimum. Run the captures in parallel:

```bash
node <skill>/tools/shot.mjs <slug> 1440 light <output> --root <project>/brand-guidelines
node <skill>/tools/shot.mjs <slug> 1440 dark  <output> --root <project>/brand-guidelines
node <skill>/tools/shot.mjs <slug> 768  light <output> --root <project>/brand-guidelines
node <skill>/tools/shot.mjs <slug> 375  light <output> --root <project>/brand-guidelines
node <skill>/tools/build.mjs --pdf <slug> --root <project>/brand-guidelines
```

The tool finds page overflow, missing chapters, script errors and external requests. It cannot see bad design. **Open every image, and the PDF pages.** An image that you did not open is not a check. Look for:

- Clipped or overlapping text, wrapped button labels, half-empty pages, tables cut across pages.
- Sample data that contradicts itself: a value, its range, its status and its date must agree.
- **The swap test:** cover the logo and remove the colour. If the page can be a different brand, the shape, type or layout is too weak. Go back to step 5.

Then report: what is complete, what you did not check, open placeholders, name conflicts.

## Rules for every brand

- Text contrast 4.5:1 or more. Body text 16 px or larger. Smallest text 13 px. Touch target 44 px or larger.
- Light and dark mode. `prefers-reduced-motion` respected.
- No external request: fonts are local, artwork is drawn in code.
- Only fonts with a licence that permits app use (for example the SIL Open Font License). Keep the licence text in `fonts/`. If the font came without it, get it from the font's own source. Do not adapt the text of another font.
- Sample data is neutral. No invented users, testimonials, statistics or medical or financial promises.
- Unknown values are placeholders: `REPLACE_ME_DOMAIN`, `REPLACE_ME_PHONE`, `REPLACE_ME_BRAND_PHOTO_01`. List them in `DESIGN.md`.
- Copy: short sentences, active voice, no em dashes. A button says its action ("Save bill"). Never "Get Started" or "Learn More".

## Common faults

| Fault | Repair |
|---|---|
| The new brand looks like Tonic with new colours | You copied a layout. Take only the method from `brands/`. Draw a new cover, grid, navigation, cards and charts |
| Another brand's device appears (ticks in a dot brand) | Remove it. Use the owned device or a plain part |
| Hover or disabled has no token | Mix it from existing tokens and write the recipe in chapter 11 |
| A number font has the wrong width | Apply `font-variation-settings: var(--font-number-variation)` |
| The one-page PDF has two pages | The body is higher than 1122 px, or `@page` has a margin |
