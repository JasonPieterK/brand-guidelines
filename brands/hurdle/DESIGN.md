# Hurdle design rules (for agents that build an app)

## Brand
Hurdle is an interval training brand: loud, fast, physical. The look is a race poster and a steel ruler.
It tells a person what to do now and for how long, readable from 3 metres. Light is the default theme.

## Source of values
Use `tokens.css` (web) or `theme.ts` (Expo). Do not type HEX values. Full specimens: `guidelines.html`.

## Colour
- One loud colour on each screen: red (`accent`), lime (`successSurface` light, `--volt-400`) or orange (`--blaze-400`).
- All other areas use `bg`, `surface`, `surfaceRaised`, `surfaceSunken`, `text`.
- Red: work interval, main action, today. Text on it is `textOnAccent`.
- Lime: rest, done, saved, record. Text on it is black.
- Orange: warm-up and plan. Text on it is black.
- Red text on grey or white: use `accentText`, not `accent`.
- Surge (blue) is for information messages only.
- `gradient.work`, `rest`, `warmup` are two flat fields with a hard edge. Move the edge to show time used. Never fade.
- Hover: mix 15 percent of `text` into the fill. Pressed: 30 percent, or `accentPressed`. No token exists for these.
- Disabled: `surfaceSunken` fill, `textMuted` text.
- Delete button: no tint on hover or press. Add a `dangerText` edge (2 px, then 4 px).
- Dark theme: the white stepped block stays true white with black text. Secondary, text and delete buttons get a 2 px `borderStrong` edge.
- The primary button on a lime result screen is lime with black text.

## Type
- One family: Archivo. Headlines: width 125, weight 900, uppercase at 26 px and larger.
- Body: width 100, weight 500 to 700, sentence case, 16 px minimum.
- Numbers: width 62, weight 900, tabular figures, very large (up to the screen width), with a small unit.
- Always apply `font-variation-settings` from `--font-*-variation`.
- React Native: export static cuts (125/900, 62/900) if the variable axis does not apply on a platform.

## Shape
- Radius 0 on everything: buttons, inputs, avatars, switches, radios, chart ends, sheets. No exception.
- The phone frame in a mockup is the only round object.
- No shadow, blur, soft gradient or thin grey rule. Blocks touch with 0 gap, or use a 4 px `borderStrong` rule.
- Control edge 2 px. Focus ring 3 px in `focus`, or in the block text colour on a loud block.

## Layout
- Full-width blocks. Padding 16 phone, 24 tablet, 40 desktop.
- Touch target 56 minimum. Tab bar 72 high.
- One large element on each screen. Primary action in the bottom third, full width.

## Owned device
1. Tick ruler: short marks, a long mark every 4 or 5, one coloured marker. The marker shows a real value
   (time, round, chapter). No marker when there is no value. Do not stack rulers.
2. Stepped text blocks: each headline line has its own solid block and its own indent (0, about 1.1, about 2.2 em).
   2 to 4 lines, one stepped headline per screen. Never for body text.

## Components
- Button: square, 56 high, uppercase label, verb and object. One primary per screen.
- Field: label above, unit inside, 2 px edge, 4 px in focus and error. Error has an icon and text.
- Stepper for times and rounds. Slider is a square thumb on a bar with a ruler.
- Switch, checkbox, radio: square, with a 56 px target.
- Card: one flat fill, the whole card is the target. Selected is black.
- List: 64 high rows, alternate `surfaceRaised` and `surface`, no lines.
- Tab bar: four full-width square blocks, the active block is filled with `text`. It does not float.
- Sheet: bottom, square, 4 px top rule. Dialog: names the thing; the safe choice has focus.
- Toast confirms a save. Banner stays until the cause goes.
- Charts: square bars from zero, ruler scales, block grids for weeks. No dots, curves or round ends.
  Highlight one bar with chart1. Other bars use `text` and chart6.
- Missing data shows `--` and a reason. Zero shows `0`.
- Icons: 24 grid, 2 px stroke, square ends, mitre joins, straight segments only.

## Motion
- Hard cut (`instant`, 0 ms) for tabs, screens and timer digits.
- Wipe (`clip-path`) in `slow` 180 ms, `ease.enter`, for sheets and interval changes.
- Press 60 ms. Toast 120 ms. No fade, spring overshoot or bounce. Stay under 180 ms.
- Reduce motion: every wipe becomes a cut.
- Each interval change has a sound and a haptic. The last 3 seconds tick.

## Copy
- Short sentences, active voice, numbers with units, time as m:ss.
- Words: round, work, rest, session, record, not done.
- No body talk, no food talk, no guilt, no medical or result promises, no exclamation marks.

## Do not
1. Do not round any corner.
2. Do not use two loud colours on one screen.
3. Do not add shadow, blur, glow or a soft gradient.
4. Do not separate items with a thin grey line.
5. Do not use pale grey text.
6. Do not set numbers at width 100 or with a large unit.
7. Do not draw the logo as outline, rotate it, stretch it or round it.
8. Do not use stepped blocks for paragraphs.
9. Do not use a ruler marker without a value.
10. Do not write "Get Started", "Learn More" or shame copy.

## Import: Expo
1. Copy `theme.ts` and `fonts/` into the app.
2. Load `Archivo-Variable.ttf` (or the static cuts) with `expo-font`.
3. Use `theme.color.light` by default, `theme.color.dark` when the person selects dark.
4. Set `icon` to `logo/app-icon-store-1024.png`. Splash: `logo/splash-512.png` on `#E3262E` (the `accent` value).

## Import: web
1. Link `tokens.css`. Keep `fonts/` next to it.
2. Set `<html data-theme="light">`. Remove the attribute to follow the system.
3. Add `logo/head-snippet.html` to the head.

## Placeholders
`REPLACE_ME_DOMAIN`, `REPLACE_ME_PHONE`, `REPLACE_ME_BRAND_PHOTO_01` to `03`.
The name "Hurdle" is used by another app. Check it before you publish.
