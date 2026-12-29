# Logo kit

Build it after the user picks a concept. Do not redesign the mark. If the `logo-design` skill is installed, its scripts make the variants, the icons and the audit.

| File in `logo/` | Content |
|---|---|
| `symbol.svg`, `wordmark.svg`, `horizontal.svg`, `stacked.svg` | Masters |
| `symbol-small.svg` | Redrawn for 16 to 24 px: wider gaps, fewer details |
| `*-black.svg`, `*-white.svg`, `*-mono-<hex>.svg` | One-colour versions of the masters |
| `symbol-square.svg` | For avatars |
| `symbol-app-icon.svg`, `symbol-app-icon-1024.png`, `app-icon-store-1024.png`, `maskable-512.png` | The mark stays in the centre 66 percent |
| `favicon.svg`, `favicon.ico`, `favicon-16/32/48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`, `head-snippet.html` | Web set, from the small cut |
| `splash-512.png` | Transparent |
| `construction.svg` | Real geometry, unit grid and clear space. Reference only |
| `README.md` | File list, clear space, minimum sizes, which file to use where |
| `concepts/` | The concepts, also the rejected ones |

## Rules
- One idea that fits in one sentence. It must work in black at 16 px.
- Paths only. No live text, raster, filter or mask in a master.
- Clear space is measured with a part of the logo, not with pixels.
- Name the minimum size for the symbol, the small cut and each lockup.

## Check
Render each master and the small cut at 512, 32 and 16 px on white and on black. Open the images. Repair clipped shapes, closed gaps and bad centring.
