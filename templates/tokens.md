# tokens.json

`tokens.json` is the only source. `tokens.css` and `theme.ts` are generated. Never edit them.

All brands have the same keys. Only ramp names, gradient names and font axes are free. The model is `brands/tonic/tokens.json`.

| Key | Rule |
|---|---|
| `meta` | `name`, `slug` (same as the folder), `tagline`, `defaultMode`, `accentNeedsEdge` |
| `font` | Roles `display`, `body`, `number`. Each has `family`, `file` (woff2 in `fonts/`, one file for each role: use a variable font, or one static weight for each role), `fallback`, `weights`, `variation` |
| `type` | `display`, `h1`, `h2`, `h3`, `body` (16 or larger), `bodySmall`, `label`, `caption` (13 or larger), `statXL`, `statL`, `statM`. A weight must be in the list of its font role |
| `primitive` | Colour ramps in HEX with names from the brand's world: `moss.600`, `volt.400`. Not `primary` |
| `semantic.light`, `semantic.dark` | Point to primitives: `{moss.600}`, or with alpha `{moss.600/0.6}` |
| `gradient` | `stops`, `angle` or `centre`, `textColor`, `textZone` (the percent range that holds text), `meaning` (one sentence) |
| `space` | 4 px base, `0` to `12` |
| `radius` | `none`, `xs`, `sm`, `md`, `lg`, `xl`, `full`. A square brand has 0 for all |
| `border`, `elevation`, `blur` | Web and React Native values |
| `motion` | Durations in ms, curves, springs that match the motion words of the brief |
| `layout` | Breakpoints, margins, gutters, maximum width, tab bar height, touch target (44 or larger) |

## Semantic colours
`bg`, `surface`, `surfaceRaised`, `surfaceSunken`, `text`, `textMuted`, `textOnAccent`, `accent`, `accentPressed`, `accentText`, `border`, `borderStrong`, `focus`, `overlay`, `chart1` to `chart6`, and for `success`, `warning`, `danger`, `info`: the colour, its `Surface` and its `Text`.

## Colour rules
- Neutral ramps carry the tint of the brand: green-black, warm brown, blue-black. Pure grey is a choice, not a default.
- To pass contrast, change lightness first. Keep the hue.
- An accent that cannot reach 3:1 on `bg` (lime on white) gets `accentNeedsEdge: true`. Then every accent fill has a `borderStrong` edge or a `text` label.
- Status is never colour alone. Add a word and an icon.

## Contrast that the check tests, in both modes
| Pair | Minimum |
|---|---|
| `text`, `textMuted` on all four surfaces | 4.5 |
| `textOnAccent` on `accent` and `accentPressed` | 4.5 |
| `accentText` on `bg` and `surface` | 4.5 |
| Each status `Text` on its `Surface` | 4.5 |
| Gradient `textColor` in its `textZone` | 4.5 |
| `focus`, `borderStrong`, `accent` on `bg`; charts on `surface` | 3 |

`node <skill>/tools/build.mjs --report <slug> --root <folder>` prints all ratios as JSON. Use it for the contrast table in chapter 4.
