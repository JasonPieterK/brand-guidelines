# onepage.html: the brand on one page

A3 landscape, one page. It must also be readable on A4. Models: `brands/*/<brand>-one-page.pdf`.

## Page
```css
@page { size: 420mm 297mm; margin: 0 }
html  { print-color-adjust: exact; -webkit-print-color-adjust: exact }
body  { width: 1587px; height: 1122px; margin: 0; position: relative; overflow: hidden }
```
Link `tokens.css`. Smallest text outside the phone screens 13 px. No link to a remote file.

## Parts, all of them, once each
| Part | Contents |
|---|---|
| Opening | Logo, tagline in the brand's display style, one paragraph, three personality words |
| Screens | Three phone screens of the sample app. The largest part of the page. Draw them as HTML in the page, or crop them from the captures of chapter 15 and save them in `onepage/`. Text in a screen is 9 px or larger on the page |
| Logo | Mark, idea, clear space, smallest size, permitted colours |
| Colour | Each main colour with name, HEX and use. The colour rule in one sentence. Gradients with meaning |
| Type | Families, a large specimen, a number specimen, sizes and weights |
| Owned device | Drawn, with its meaning and its limit |
| Components | Main and second button, status chips or a row, the tab bar, sizes |
| Shape, space, motion | Radius, margins, durations |
| Always and never | Three to five of each. Name `tokens.css` and `theme.ts` |

## Layout
Each brand arranges the parts in its own way: tiles, a map with panels, touching blocks, light over cards, paper with rules. Do not reuse the arrangement of another brand.

## Check
```bash
node <skill>/tools/shot.mjs <slug> 1587 light <output> --page onepage.html --root <folder>
node <skill>/tools/build.mjs --pdf <slug> --root <folder>
```
`--pdf` fails if the file has more than one page. `overflow: hidden` hides text that is too long, so open the image and read the end of every block.
