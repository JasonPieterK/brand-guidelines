# Outpost design rules

## Brand
Outpost is a field operations app for vehicles, sites, routes, incidents and shift handover.
It is a control room at night: alert, quiet, exact.
Tagline: "Hold the point." Dark is the default theme.

## Sources
- `tokens.json` is the only source. `tokens.css` and `theme.ts` come from the build.
- `guidelines.html` shows each rule with live specimens. `guidelines.pdf` is the print copy.
- Use semantic tokens in components. Do not use a primitive such as `flare-400` in a component.

## Colour tokens
| Token | Use |
|---|---|
| bg | Page and map ground |
| surface | Panels, tiles, rows on glass |
| surfaceRaised | Dialogs and tooltips |
| surfaceSunken | Fields, rail, disabled fill |
| text / textMuted | Main text / second line and faded digits |
| textOnAccent | Text on moss |
| accent / accentPressed | Primary action and selected tab / pressed primary |
| accentText | Links and moss text |
| border / borderStrong | Disabled edge / control edge |
| focus | 2 px focus ring, 2 px offset |
| success, successSurface, successText | Calm state |
| warning, warningSurface, warningText | A fault that can wait (watch) |
| danger, dangerSurface, dangerText | A person must act. Nothing else |
| info, infoSurface, infoText | Neutral notice |
| overlay | Behind a dialog |
| chart1 to chart6 | Chart series. None is red |

- `accentNeedsEdge` is true: give a moss button a 1 px borderStrong edge.
- Red button text: `bg` in dark, `night-0` in light.
- Hover has no token: accent with 10 percent textOnAccent; secondary with 8 percent text.
- Disabled has no token: surfaceSunken fill, textMuted text, border edge.

## Type
- One family: Urbanist. Numbers 200 or 300. Reading 500. Labels 700.
- Weights 200 and 300 start at 28 px. Body is 16 px. Smallest text is 13 px (caption).
- Sizes: display 44, h1 30, h2 22, h3 18, body 16, bodySmall 14, label 14, caption 13.
- Numbers: statXL 80, statL 52, statM 32. Use tabular figures in data.
- Decimals or last digits fade to textMuted. The unit is small and bold.

## Shape
- Radius: marks 4 (xs), chips 8 (sm), controls 12 (md), panels 16 (lg), sheet top 24 (xl).
- Only the tab capsule is fully round.
- Panels sit 4 to 8 px apart. Inside a panel use space 12 to 24. Use space-3, not space-4.
- Hairlines separate rows. Elevation only lifts panels off the map.
- Targets: 44 px minimum, 48 px for actions, 64 px phone rows.

## Owned device: contour lines and dark glass
- Make a seeded height field (noise plus gaussians). Draw contours with marching squares as SVG.
- Every fifth line is an index line. Add soft moss light on a few slopes.
- Use two or three tiles and reuse them.
- Glass: surface at 72 percent, blur md, radius lg, 1 px inner edge (text at 11 percent).
- Solid fallback (surface at 100 percent, elevation low, no blur) when blur is not supported,
  on Android with 4 GB of memory or less, in power saving, with reduce transparency, and in print.
- Limits: contours carry no data. Never concentric circles. No terrain behind long text,
  inside buttons, or on cards smaller than A7. No dot grid, grain or fluted light.
- The `gradient-glass` and `gradient-terrain` tokens are dark in both themes.

## Components
- Primary button is moss. The red button exists only inside an open incident.
- A destructive action is not red. Use the secondary style and a confirm step.
- Field: label above, sunken fill, error text with an icon next to the field.
- Status: shape, word and colour together: act, watch, calm, info, no signal.
- Lists: 40 px icon box, two lines, one value or status. The whole row is the target.
- Tab bar: one glass capsule with four places. Each has an icon and a word.
- Sheet keeps the map in view. Dialog only confirms a loss. Both close with Escape.
- Toast confirms one act and offers Undo. An incident is never a toast.
- Unit drawings are thin side views. Fill only the part with a problem.
- Charts use the map language. Do not use tick marks or rulers: they belong to another brand.
  - Time line and lanes: one thin line with hour labels. Solid route line: movement. Small open
    square: stop. Dashed line: no signal. Unit arrow: playhead. Red square: open incident.
  - Handover: neutral for the past, moss for the plan, red only for the unit that needs a person.
  - Range line: thin line, normal band as a thicker moss segment, value as a node.
  - Many readings: step line or filled step profile. Time runs left to right.
  - Progress: a route with one node for each site, with the count in words.
  - Loading: a moving route dash. Switch knob: a small square node.
- Selected row: neutral fill (surfaceRaised) and a light edge. Never moss on a row that has a red state.
- Disabled button: surfaceSunken and textMuted, also for the red button.
  Do not join a line across missing data. Zero is a value; missing is words and a gap.

## Icons
24 grid, 2 px padding, 1.5 stroke, square ends, sharp joins, colour of the row text.

## Motion
| Token | Value | Use |
|---|---|---|
| instant | 0 ms | Reduced motion, data refresh |
| fast | 100 ms | Press, alert in (emphasis curve) |
| base | 200 ms | Toggle, toast, fade, screen push |
| slow | 600 ms | Unit move, playhead settle |
| slower | 1200 ms | Map pan and recentre (standard curve) |

- Springs (damping, stiffness, mass): press 30/500/0.8, move 30/90/1.2, sheet 32/180/1.
- Slow map, fast alert. An alert arrives once, then stays still.
- With reduced motion, stop all pans and slides. Keep state changes.

## Copy
- Order: who, what, where, then what to do. Put the action first in an alert.
- Sentence case. No exclamation marks. A button names the action, for example "Call Ilan".
- Every value has a unit and a time. Write 14:09 and "Monday 28 December".
- First names or initials only. Do not blame the person.
- Words: unit, site, route, incident, watch, handover. Not asset, ticket, case, critical.

## Do not
1. Do not use red for brand, decoration, headings, charts or delete.
2. Do not put content in white cards.
3. Do not draw concentric circles as terrain.
4. Do not nest glass panels.
5. Do not pulse, blink or loop an alert.
6. Do not add a second floating bar.
7. Do not use bold or extra decimals in large numbers.
8. Do not redraw, rotate, stretch or recolour the mark red.
9. Do not show a map without a list of the same content.
10. Do not rank drivers or use streaks, badges or scores.

## Import: Expo
1. Copy `theme.ts` and `fonts/` into the app.
2. `useFonts({ Urbanist: require('./fonts/Urbanist-Variable.ttf') })`.
3. `const c = theme.color[useColorScheme() === 'light' ? 'light' : 'dark']`.
4. Glass: `expo-blur` BlurView with `intensity={theme.blur.md}`. Use a plain View for the fallback.
5. If the variable axis fails on a device, add one font file for each weight.

## Import: web
1. Copy `tokens.css` and `fonts/`.
2. Set `<html data-theme="dark">` and link `tokens.css` before your styles.
3. Set `data-theme="light"` for the light theme.

## Placeholders
`REPLACE_ME_DOMAIN`, `REPLACE_ME_PHONE`, `REPLACE_ME_BRAND_PHOTO_01` to `05`.
