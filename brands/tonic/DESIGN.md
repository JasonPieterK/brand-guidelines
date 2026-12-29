# Tonic design rules

Rules for an agent that builds an app or a site with the Tonic brand. The full document is `guidelines.html`. All values come from `tokens.json`.

## Brand
Tonic is for apps that hold health readings, habits and lab results. It is calm, clear and kind. Each screen shows one number, its range, its source and its date, and then it lets the person go on with the day.

## Before you start
- Read this file, then look at chapters 11, 12 and 15 in `guidelines.html`.
- Use semantic tokens (`--color-*`, `theme.color.light.*`). Do not type a HEX value.
- The name needs a second word before a public launch. See `docs/name-check.md`.

## Colour tokens
| Token | Use |
|---|---|
| `bg` | Page. Always grey in light mode |
| `surface` | Cards, tiles, rows |
| `surfaceRaised` | Tab bar, sheet, dialog |
| `surfaceSunken` | Icon plate, segmented control, disabled control |
| `text` | Text, icons, dots, primary button fill |
| `textMuted` | Label, caption, second part of a title |
| `accent` + `textOnAccent` | Tag "New", switch on, completed habit, app icon, splash |
| `border` | Line between rows, range band in a chart |
| `borderStrong` | Edge of a control, hollow dot |
| `focus` | Focus ring |
| `success*`, `warning*`, `danger*` | In range, near the limit, out of range |
| `info*` | Neutral notice |
| `chart1` to `chart6` | Data series. Use ink, grey and hollow dots first |

Gradients. Each one is a health status. Ink text only.
Use one large gradient tile per screen, for the main status. Then use two to four small gradients, only where a row, tile or dot has its own status. No status, no gradient.
| Gradient | Status | Word | Icon |
|---|---|---|---|
| `optimal` | In the range. Keep text in the top 60 percent | In range | check |
| `watch` | At the limit | Near the limit | triangle |
| `outOfRange` | Outside the range | Above range, Below range | arrow |
| `signal` | Not opened yet | New | report |

Small form: the same colours and stops, `radial-gradient(76% 76% at 36% 30%, ...)`, with a 1 px edge: `leaf.600`, `ember.600`, `berry.500`, signal `lime.800` (dark: `lime.400`). Icons on it are ink.
- **Range marker**, also in table rows. On a large gradient tile the marker is ink.
- **Status plate:** 44 px icon plate of a list row. Grey if the row has no status.
- **Label bead:** 20 px, icon 14 px.
- **Day field:** a day at the limit is ember, a day outside is berry. Other days are ink.
- **Half tile:** the lower 46 px of a small tile, linear, when a goal is met. The rest stays white.

## Type
- Host Grotesk for all text. Weights 400, 500, 600.
- Doto, weight 900 (`statM`: 700), `"ROND" 100`, for measured values only. Minimum size 40 px.
- Above 96 px, draw the figure as SVG circles on a 5 x 7 grid (component `Figure`).
- Body is 16 px. The minimum size is 13 px.
- Left align text. Sentence case. Two-tone title: first part `text`, second part `textMuted`.
- Put the unit in Host Grotesk beside the figure, on its baseline.

## Shape and space
- Cards and tiles: radius 32, squircle. Sheet 40. Banner 24. Input, chip and icon plate 16. Tag 8. Button and tab bar full.
- Web: `corner-shape: squircle` with radius x 1.6 inside `@supports`. If not supported, use the token radius.
- iOS: `borderCurve: 'continuous'`. Android: plain radius.
- 8 px between tiles, 32 px between groups, 16 px phone margin, 20 px tile padding.
- Cards have no shadow and no outline. Only floating parts have a shadow: tab bar and toast (`mid`), sheet and dialog (`high`).
- In dark mode a higher surface is lighter.

## Owned device: dots
- A dot stands for something that was measured or counted.
- Forms: figure, range, meter, field, columns, month, ring. Do not add a form.
- Solid is done, hollow is missed or left, tiny is outside the range or to come.
- One figure and one chart in a tile.
- Range spacing: all clear gaps are equal, edge to edge. With a range dot pitch of 10: gap 4.4, range dot 5.6, scale dot 2.27, marker 15.6.
- The marker does not cover a dot. It replaces two range dots or three scale dots, so all rows keep one width. Copy `rangeDots()` from the script in `guidelines.html`.
- Not permitted: background pattern, divider, words in dots, dates or prices in dots.
- The three dots of a loading button are the one exception.

## Components
- **Button:** 48 high, main action 56. Primary is `text` with `surface` text. One primary per screen. Label is a verb and an object.
- **Input:** 56 high, label above, unit inside at the right, help or error below.
- **Tile:** name at top left, status or icon at top right, figure, chart, then range, source and date.
- **Status label:** ink icon in a gradient bead, word, tinted surface. Never colour alone.
- **Tab bar:** floating white pill, 64 high, 16 from the sides, 28 from the bottom. Four places at most. The active one is ink and shows its name. A round ink plus button (64) adds a reading.
- **From 1024 px:** the tab bar is a text pill at the top.
- **Sheet:** for a task. **Dialog:** for one decision, with the exact count. **Toast:** for a saved state, 5 seconds, with undo. Never put an error in a toast.
- **Switch, checkbox, radio:** ink with a lime mark in light mode, lime with an ink mark in dark mode.
- Each control has default, hover, pressed, focus and disabled states. Data tiles also have loading, empty, error, old and offline states.
- Targets are 48 x 48 or larger, with 8 px between them.

## Motion
| Event | Value |
|---|---|
| Dot fill | 120 ms per dot, 24 ms between columns, 600 ms maximum, opacity only |
| Press | scale 0.97 (tile 0.98), 120 ms, `standard` |
| Tab, toast | 220 ms, `standard`, `enter` |
| Sheet in, out | 360 ms `enter`, 220 ms `exit` |
| After a drag | `spring.sheet` |
| Habit check | 220 ms, `emphasis` |

- A new value fills one time. Do not count up through values that were not measured.
- Reduced motion: show complete values at once.

## Copy
- State the value, unit, range, source and date. Then stop.
- Do not name a condition, a cause, a risk or a treatment.
- Do not write good, bad, normal, healthy. Write "in range", "near the limit", "above range".
- A missed day is a fact. No streaks, no guilt, no praise.
- Errors say what happened and what to do. Keep the part that worked.
- "Add a reading", not "Log". "Sign in", not "Log in".
- Numbers: `62 bpm`, `7 h 20 min`, `3.9 to 5.6`, `22 December`.

## Do not
1. Do not use a gradient without a status, or two large gradients on one screen.
2. Do not show more than one hero number on a screen.
3. Do not use dots for text, decoration or dates.
4. Do not use lime for a button, a page or text on white.
5. Do not show a value without its unit and range.
6. Do not show a status with colour alone.
7. Do not add a shadow or an outline to a card.
8. Do not show a health value on the lock screen.
9. Do not show sample data in an empty state.
10. Do not use glass, grain, contour lines or tick rulers. They belong to other brands.

## Import: web
1. Copy `brands/tonic` to `brand/`.
2. Link `brand/tokens.css`. It includes the fonts and both modes.
3. Mode follows the system. To force one, set `data-theme="light"` or `"dark"` on `<html>`.
4. Add the icons with `logo/head-snippet.html`.

## Import: Expo
1. Copy `brands/tonic` to `brand/` and import `{ theme }` from `brand/theme`.
2. Make fixed font files (400, 500, 600) with `fonttools varLib.instancer`. Load them with `expo-font`.
3. Read `theme.color[scheme]` with `useColorScheme()`.
4. Draw figures with `react-native-svg`. The `Figure` code is in chapter 16.
5. Icon: `logo/app-icon-store-1024.png`. Splash: `logo/splash-512.png` on `lime.400`.
