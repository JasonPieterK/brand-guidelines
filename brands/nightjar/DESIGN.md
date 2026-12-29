# Nightjar: rules for an AI agent that builds an app

Full reference: `guidelines.html`. Values: `tokens.json`, `tokens.css`, `theme.ts`.

## Brand
Nightjar is a voice and audio studio for creators. It looks like a dark room with one coloured light behind ribbed glass. It is night, electric and expressive: black first, very large light type, round controls.

Dark is the default theme. Light is a full second theme.

## Tokens
Use semantic names. Do not use ramp values in product UI.

| Token | Use |
|---|---|
| `bg` | Page and screen |
| `surface` | Tiles, rows, sheets |
| `surfaceRaised` | Dialogs, menus, idle orbs |
| `surfaceSunken` | Track lanes, wells |
| `text` / `textMuted` | Primary / secondary text |
| `accent` / `accentPressed` | One primary action per screen, lit orb |
| `textOnAccent` | Text on accent |
| `accentText` | Links |
| `border` / `borderStrong` | Dividers / control outlines |
| `focus` | 2 px ring, 2 px gap |
| `success`, `warning`, `danger`, `info` (+ `Surface`, `Text`) | Status only, with icon and words |
| `chart1`..`chart3` | Played part of a waveform, left to right |
| `gradient.listening` | Flat fill when the glass cannot run and the mic is open |
| `gradient.live` | Progress fill; text only in the first 62% |
| `gradient.ready` | A finished take is ready; text only in the first 60% |

Not tokens: hover = token mixed with 10% `text` (dark) or `dusk-600` (light). Disabled = 40% opacity, no glow. A disabled text field keeps muted text and a dashed edge. Selected = `accent` plus a 2 px `focus` ring.

## Type
- Geologica only, `SHRP` 0, sentence case.
- Display: weight 300, tight tracking, 28 px or larger.
- Body 16 px / 400. Never smaller than 13 px.
- Numbers: weight 500, tabular figures. Unit small and muted.
- No capitals for labels. No wide tracking.

## Shape and layout
- Pills and circles. Tiles radius 40 (`radius.lg`), rows 28, inputs 20. No sharp corners.
- Controls are orbs: 56 px, 48 px minimum, 88 px for record and play.
- Tab bar: separate 72 px orbs (56 px in tight layouts), 12 px apart. The active orb is lit. No bar behind them.
- 4 px spacing base. Screen margin 20 px.
- One large element per screen. Uneven columns (7/5, 8/4). Keep large dark areas.
- Depth comes from surface steps and the blue glow tokens (`elevation`), not grey shadows.

## Owned device: fluted light
Meaning: audio is live. Allowed states: `listening`, `playing`, `generating`, else `null`.

Recipe:
1. Draw two to six soft colour discs on black: cobalt 500, orchid 500, amber 400. Add smaller discs with a firm edge (cobalt 400, orchid 400, amber 400).
2. Cut into ribs, pitch 24 px (scale with the surface).
3. Each rib shows a mirrored slice 3.2 times wider than the rib. Slice centre = rib centre + 0.35 * pitch * sin(i * 0.9).
4. Overlay per rib: dark groove at both edges, one thin bright edge near the right side.

Web: canvas `drawImage` per rib with negative x scale. Expo: React Native Skia, same math.

Limits:
- Never behind a static screen, form, list, settings page, app icon, splash or print card.
- One large fluted area per screen. A playing row may have one small lit orb.
- Text sits on black, or on a black scrim of 85% or more.
- Fade in 520 ms, fade out 280 ms. Stop the frame loop off screen and in the background.
- Reduced motion, 4 GB devices and print: static glass.
- Only exception, in the guidelines document: the cover moves. Chapter strips are still and move under a pointer or finger.

## Components
- Primary button: cobalt pill, 48 px (56 px on phone, full width). Press scales to 0.96.
- Secondary: raised dusk pill. Ghost: strong outline. Destructive: orchid 700, always confirm.
- Light theme: secondary buttons and orbs use a `borderStrong` edge (3:1). The record orb is `text` on `bg`.
- Every control has default, hover, pressed, focus, disabled. Add loading, error, selected where they apply.
- Loading: three bars inside the control. Skeletons are dim pills, no shimmer, never fluted.
- Waveform: round bars. Unplayed = `borderStrong`. Played = chart colours. Expose it as one slider with a time value.
- AI label: a small pill "AI-made" or "AI voice". It is not a chip. It cannot be removed.
- Voice avatar: orb with initials.
- Data: missing = `--` plus the reason. Zero = `0` plus a flat dim bar. No grids, ticks or dot charts.

## Voice and consent (hard rules)
- Every AI-made clip shows the label in lists, player, editor and export metadata.
- A voice copy needs the owner's spoken consent. Store recording, name, date. The owner can withdraw. Then the copy stops working.

## Motion
- Durations 140 / 280 / 520 / 900 ms. Curves and springs from `motion` tokens.
- Light sweep follows the touch. Waveform rises in 140 ms and falls in 280 ms with input.
- Haptics: record start Medium, stop Light twice, ready Success, failure Error.
- Never flash. Reduced motion: no drift, sweep or springs. Keep timer and progress.

## Copy
Short, exact, calm. Verb on the button ("Generate audio"). Errors say what stopped, what is safe, what to do. Say "take", "voice copy", "AI-made". No em dashes.

## Do not
1. Do not show fluted light when nothing is live.
2. Do not use a striped gradient as fake glass.
3. Do not put a gradient or glow on the logo.
4. Do not hide or remove the AI label.
5. Do not make a voice copy without recorded consent.
6. Do not use square corners.
7. Do not join the tab orbs into one bar.
8. Do not use sparkle, star or wand icons.
9. Do not use light weight under 28 px.
10. Do not carry status or played state by colour alone.

## Import
Expo: copy `theme.ts`, `fonts/Geologica-Variable.ttf`, logo PNGs. `npx expo install expo-font expo-haptics @shopify/react-native-skia`. Load the font, use `theme.color.dark`, set `backgroundColor` `#050507`, icon `app-icon-store-1024.png`.

Web: copy `tokens.css`, `fonts/`, `logo/`. Set `<html data-theme="dark">`. Add the tags from `logo/head-snippet.html`.

## Placeholders
`REPLACE_ME_DOMAIN`, `REPLACE_ME_BRAND_PHOTO_01` to `04`.
