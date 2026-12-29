# guidelines.html: the 16 chapters

One HTML file. A designer or an agent must be able to build an app from it with no question.

## Method
- Values come from `tokens.css` custom properties. Vanilla JavaScript only for the theme switch, component states, motion demos and copy-a-token.
- The document is designed in the brand's own style: cover, navigation, chapter openings, grid. It must not look like a documentation template or like another brand.
- **Show, then tell.** Each rule has a live specimen. Do and do-not examples are drawn.
- Components are real HTML that works, with the keyboard also.
- Phone screens are built at 390 x 844 and then scaled.
- Print: A4 landscape, each chapter on a new page, backgrounds on, animation off in its final state, navigation hidden, no component cut across pages, table headers repeated.
- Works at 375, 768 and 1440 px with no sideways scroll, in both themes.

## Chapters, in this order, with these ids

| # | `id` | Contents |
|---|---|---|
| 1 | `brand` | Story, purpose, audience, three personality words with their effect on the UI, what the brand is not |
| 2 | `voice` | Tone, word list (use, avoid), sample text: buttons, errors, empty states, notifications |
| 3 | `logo` | Idea, construction, lockups, clear space, minimum size, small cut, colour versions, backgrounds, misuse drawn |
| 4 | `colour` | Primitive ramps and semantic tokens in both modes, with token name, HEX, RGB, OKLCH and approximate CMYK. Contrast table, use ratios, gradients with their meaning, chart colours |
| 5 | `type` | Families, scale, weights, number style, line length, fallback, licence |
| 6 | `layout` | Spacing, grid, breakpoints, safe areas, density, thumb zone |
| 7 | `shape` | Radius, borders, depth, surface recipe, fallback for weak devices |
| 8 | `icons` | Grid, stroke, corners, 24 icons or more as inline SVG, the owned device and its limits |
| 9 | `image` | Subject, light, crop, treatment, marked photo slots |
| 10 | `data` | Stat tiles, charts, progress, status, zero data, missing data |
| 11 | `components` | Buttons, inputs, selection controls, cards, lists, tabs, nav, sheets, dialogs, toasts, chips, avatars, skeletons. States: default, hover, pressed, focus, disabled, loading, error, selected |
| 12 | `patterns` | Ten phone screens: onboarding, sign in, home, detail, form, search, settings, empty, error, offline |
| 13 | `motion` | Durations, curves, springs, transitions, haptics, reduced motion. Live demos |
| 14 | `accessibility` | Contrast, targets, focus, text scaling, colour-blind use, screen readers |
| 15 | `applications` | App icon, splash, five phone screens of a sample app, a desktop or tablet screen, a landing page hero, a social post, a business card |
| 16 | `use` | Import for Expo and web, naming, do and do not, release checklist |

Chapter 15 is the best part of the document: exact spacing, one large element on each screen, strong contrast of scale.

## Sample data
Neutral and plausible. Sample people have a first name or initials. Dates are not later than the document date in history data. One value has one range, one status and one date everywhere.
