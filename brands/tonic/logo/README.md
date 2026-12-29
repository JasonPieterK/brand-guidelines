# Tonic logo kit

## Files
| File | Content |
|---|---|
| `symbol.svg` | Symbol, 256 x 256 |
| `symbol-small.svg` | Cut for 16 to 24 px |
| `wordmark.svg` | Name only |
| `horizontal.svg` | The wordmark is the lockup. `horizontal.svg` is the same drawing as `wordmark.svg`. |
| `stacked.svg` | Symbol above the name |
| `construction.svg` | Construction, grid and clear space. Reference only, not a logo file |
| `*-black.svg`, `*-white.svg`, `-mono-ddf500` | One-colour versions of the five masters |
| `symbol-square.svg` | Symbol on a square canvas, for avatars |
| `symbol-app-icon.svg`, `symbol-app-icon-1024.png` | App icon: mark #111111 on #DDF500. The mark stays in the Android safe zone (centre 66 percent) |
| `symbol-favicon.svg`, `favicon.svg`, `favicon.ico`, `favicon-16/32/48.png` | Browser tab, from the small cut |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png` | Web app icons, from the full symbol |
| `site.webmanifest`, `head-snippet.html` | Web setup. Paths assume the files are at the site root |
| `splash-512.png` | Splash mark #111111, transparent. Set the splash background to #DDF500 |

## Clear space
Keep a space of X around the logo. X = the diameter of the dot above the i (lockups) or of the small dot (symbol). See `construction.svg`.

## Minimum sizes
| Version | Screen (width) | Print (width) |
|---|---|---|
| `symbol.svg` | 32 px | 8 mm |
| `symbol-small.svg` | 16 px | 4 mm |
| `horizontal.svg` | 64 px | 16 mm |
| `stacked.svg` | 64 px | 16 mm |

Print sizes are not proofed on paper.

## Which file to use
| Place | File |
|---|---|
| Website or app header | `horizontal.svg` |
| Narrow or square space | `stacked.svg` |
| Avatar, social profile | `symbol-square.svg` |
| 16 to 24 px | `symbol-small.svg` |
| Browser tab | `favicon.ico` and `favicon.svg` |
| iOS and Android app | `symbol-app-icon-1024.png`, `splash-512.png` |
| One-colour print | `*-black.svg` or `*-white.svg` |

## Colour
Icon background #DDF500, icon mark #111111. The brand colour has low contrast on white. Use the ddf500 files only on dark backgrounds.

## Store icon

- `app-icon-store-1024.png`: opaque square for the App Store and the Expo `icon` field. The system rounds the corners.
