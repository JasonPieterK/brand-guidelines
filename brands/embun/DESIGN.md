# DESIGN.md: Embun

## Brand
A white wine identity and app system. White surfaces, one straw-gold action, two-line edges. Light by default.

## Values
Use tokens.css or theme.ts. See guidelines.pdf (page 6 = edges). Blank templates: blank/*.svg.

## Colour
- accent: the one main action, progress, focus. Text on it is textOnAccent.
- graphite gradient: a selected choice. White text.
- pear, sea, peach: ready, information, alert. Tints name choices.

## Type
Inter; Inter Display from 24. Body 16 or larger, smallest 13. Sentence case.

## Shape: the edges (points)
- Solid: outer line 1.15 (dark tone), inner line 1.15 (light tone), vertical fill, soft inner edge blur 3.
  - straw: out #D48600, in #FFE08A, fill #F9AE00 > #FFC42B > #FAA700, edge #F29A00, halo #FFE7AE
  - graphite: out #1B1B1D, in #545457, fill #222224 > #242426, bottom light #8A8A90
- Tint: one line 1.1, pale on top, strong at bottom; white inner light on top.
- White card: line #F4F4F6 > #E6E6EA; shadow 0 4 7 at 5 percent.
- Dark card: line #4A4A4C > #222224; fill #1A1A1B.
- Radius 8, 14, 18, 24, 32, pill. Continuous corners (smoothing 60 percent).

CSS start point (not tested in a browser):

    .solid { corner-shape: squircle; border: 1px solid #D48600; box-shadow: inset 0 0 0 1px #FFE08A, inset 0 0 6px #F29A00; background: linear-gradient(#F9AE00, #FFC42B 55%, #FAA700); }

## Layout
Margin 16, card gap 16, tile gap 10, touch target 48, tab bar 68.

## Components
See guidelines.pdf pages 8 and 9.

## Motion
Press 120 ms, state 220, sheet 360, pour 600. Reduced motion: fade only.

## Copy
Short and plain. A button names its action. No "Get Started".

## Do not
Flat buttons, white text on straw, a third outline, two gold actions, sharp arcs, typed HEX, gold foil, party scenes, stretched logo, recoloured logo.

## Import
Web: link tokens.css. Expo: import { theme } from "./theme". Fonts: fonts/.

## Placeholders
REPLACE_ME_DOMAIN, _EMAIL, _PHONE, _PRICE, _ABV, _LABEL_LEGAL, _WARNING, _BRAND_PHOTO_01
