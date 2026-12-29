# Barley design rules (for AI agents)

## Brand
Barley is a personal money record: balances, bills, loans and goals. It feels like a well-kept ledger in a warm room: warm, steady, mature. It gives facts and dates. It gives no advice and no promise of returns.

Full document: `guidelines.html`. Source of values: `tokens.json`. Do not write HEX values by hand.

## Tokens
| Need | Token |
|---|---|
| Page paper | `color.bg` |
| Ledger block, box | `color.surface` |
| Input, sheet, dialog | `color.surfaceRaised` |
| Inactive tab, disabled fill | `color.surfaceSunken` |
| Text / secondary text | `color.text` / `color.textMuted` |
| Primary button | `color.accent` + `color.textOnAccent`; pressed `color.accentPressed` |
| Links | `color.accentText` |
| Row rule / control edge | `color.border` / `color.borderStrong` |
| Focus ring | `color.focus`, 2 px, 2 px gap |
| Status | `success`, `warning`, `danger`, `info`, each with `Surface` and `Text` |

Light is the default theme. Dark uses the same token names. Show status with a word and an icon, never colour alone.

Hover and disabled have no token. Hover: mix 12 percent of `color.text` into the fill. Disabled: `color.surfaceSunken` with `color.textMuted`.

## Account tones
One account kind has one tone. One card has one tone.

| Kind | Tone | Fill (150 degrees) | Text |
|---|---|---|---|
| Spending | olive | olive.600, olive.800 at 60%, olive.900 | husk.0 |
| Savings | straw | straw.100, straw.300 | husk.850 |
| Loans | clay | clay.700, clay.900 | husk.0 |
| Bills due | rust | rust.600, rust.900 | husk.0 |

Do not use `gradient.harvest` or `gradient.kiln` on account cards. Each mixes two tone families.

## Type
- Instrument Sans only. Width: display 92, body 100, number 80. Weights 400, 500, 600. Numbers use 400.
- Scale: `type.*` tokens. Body 17. Smallest 13. One `statXL` or `statL` per screen.
- Money: currency sign small (0.45 em) and raised, decimals 0.6 em, tabular digits. Minus sign before the currency sign.
- Format with `Intl.NumberFormat` and the account currency. USD: `$1,250.00`. IDR: `Rp 1.250.000`, no decimals. Do not add two currencies into one total.

## Shape
- Cards are folder tabs. Radius 24. Tab height 30. The tab joins the card with one S curve, 36 wide. Tab holds the account name.
- Path (left tab width `t`): `M0 24 A24 24 0 0 1 24 0 H{t} C{t+18} 0 {t+18} 30 {t+36} 30 H{w-24} A24 24 0 0 1 {w} 54 V{h-24} A24 24 0 0 1 {w-24} {h} H24 A24 24 0 0 1 0 {h-24} Z`
- Stack: four folders at most. Tabs go left, middle, right. Each back card shows its tab and one strip (name, amount).
- Ledger rows: 56 high at least, 1 px rule, amount at the right. Buttons and chips are pills. Fields: 56 high, radius 12.
- Margins: 20 phone, 32 tablet, 48 desktop. Touch target 48.
- Shadow only on sheet, dialog, toast.

## Owned device
Film grain on matte earth gradients, plus at most one hairline curve with one marker on a screen, and only where a value changes over time. A screen with no such value (sign in, settings, a form) has no curve.
- Grain: 128 px tile of black and white specks, alpha 0 to 12 percent, mean zero. Clip to the card. Web: PNG data URI as the first background layer. Expo: `Image` with `resizeMode="repeat"` inside the clip.
- Curve: 1.25 px, monotone smoothing, no fill, no grid. Solid is record, dashed is plan. Marker: 14 px ring, 6 px centre.
- The curve shows real data or a stated plan. Label it for screen readers: start, end, marker value, period.
- Limits: no second curve on a screen, no decorative wave, no grain on paper or under long text, no blur, no glass.
- Weak device: flat gradient without grain.

## Components
- One primary button per screen, in the lower third. Label: verb and object ("Save bill").
- Tab bar: folder tabs that rise from the bottom edge (Home, Bills, Send, Plan). Active tab is 14 px taller. Light: ink tab and strip. Dark: `surfaceRaised` tab and strip with a 3 px `focus` line on the tab.
- Payments: review screen (amount, account, balance after, fee, arrival), then slide to send. Enter and Space also send.
- Delete: dialog that names the item. Safe choice has focus. Offer undo in a toast where possible.
- Forms: label above, error below with the fix. Keep a draft.
- Charts: one curve, stacked bands, ledger table, month tiles. No dot matrix, no ruler ticks, no neon bars.
- Every screen needs empty, loading, error and offline states. Offline shows the time of the last sync and disables sending.

## Motion
Durations: `fast` 180 (press), `base` 320 (tabs), `slow` 560 (cards, sheets), `slower` 900 (curve draw). Curves: `standard`, `enter`, `exit`, `emphasis`. Springs: `motion.spring`.
Cards enter from below, back card first, 80 ms apart. No bounce. Reduced motion: no movement, curve complete.

## Copy
Short sentences. Active voice. "You" for the person. State the number, the date, the next step. Dates: "30 Dec", add the year when not this year. Errors: what happened, what did not change, what to do. No exclamation marks, no em dashes.

## Do not
1. Put two tones in one card.
2. Use pure white, pure black or neon.
3. Use blur or glass.
4. Draw more than one curve on a screen.
5. Draw a curve without data.
6. Promise returns or give financial advice.
7. Use a real bank name or its look.
8. Show status by colour alone.
9. Use bold amounts or a full-size currency sign.
10. Celebrate payments with confetti, streaks or points.

## Import
Web: `<link rel="stylesheet" href="brands/barley/tokens.css">`, then use `var(--color-*)`, `var(--space-*)`, `var(--radius-*)`. Force a theme with `<html data-theme="light">`.

Expo: `import { theme } from './brands/barley/theme';` use `theme.color.light`, `theme.space`, `theme.radius`. Load `fonts/InstrumentSans-Variable.ttf` with `expo-font`. React Native does not set the width axis: ship a static instance at width 80 for numbers, or draw numbers with Skia. Draw folders with `react-native-svg`.

## Placeholders
`REPLACE_ME_BRAND_PHOTO_01` to `04`, `REPLACE_ME_DOMAIN`, `REPLACE_ME_PHONE`.
