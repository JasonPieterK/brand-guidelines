<p align="center"><img src="assets/hero.svg" width="840" alt="brand-guidelines: Same structure. Different character. Every time."></p>

<p align="center">
<img src="assets/skill.svg" alt="Claude Skill"> <img src="assets/license.svg" alt="License: MIT"> <img src="assets/brands.svg" alt="6 finished brands"> <img src="assets/gate.svg" alt="Contrast checked">
</p>

<p align="center"><a href="#flow">Flow</a> · <a href="#install">Install</a> · <a href="#use">Use</a> · <a href="#example">Six brands</a> · <a href="#rules">Rules</a> · <a href="#files">Files</a> · <a href="#license">License</a></p>

**Ask two agents for a design system and you get two different documents.** This skill gives every brand the same 16 chapters, files, token names and checks, and its own look. For Claude Code.

> [!NOTE]
> It includes six finished brands. Use one in an app today, or make a new one.

<table>
<tr>
<td align="center" width="25%"><img src="assets/icons/c1.svg" width="40" height="40" alt=""><br><b>Brief</b><br>Character first</td>
<td align="center" width="25%"><img src="assets/icons/c2.svg" width="40" height="40" alt=""><br><b>Logo</b><br>Pick 1 of 3</td>
<td align="center" width="25%"><img src="assets/icons/c3.svg" width="40" height="40" alt=""><br><b>Design system</b><br>Tokens, 16 chapters</td>
<td align="center" width="25%"><img src="assets/icons/c4.svg" width="40" height="40" alt=""><br><b>Check</b><br>Contrast, layout, PDF</td>
</tr>
</table>

<a name="flow"></a>

## <img src="assets/icons/flow.svg" width="24" height="24" alt=""> Flow

```mermaid
flowchart TD
    A[Your app idea] --> B{Brand exists?}
    B -- Yes --> C[Read its DESIGN.md]
    C --> D[Build the app with its tokens]
    B -- No --> E[Brief and direction]
    E --> F{Your OK?}
    F -- Change --> E
    F -- Yes --> G[3 logo concepts]
    G --> H{You pick one}
    H --> I[Tokens]
    I --> J{Contrast passes?}
    J -- No --> I
    J -- Yes --> K[Guidelines, DESIGN.md, one page]
    K --> L[Look at every page, repair]
    L --> M[PDFs]
    classDef ask fill:#dbeafe,stroke:#2563eb,color:#172554,stroke-width:2px
    class A,E ask
    classDef work fill:#ede9fe,stroke:#7c3aed,color:#2e1065,stroke-width:2px
    class C,G,I,K,L work
    classDef gate fill:#fef3c7,stroke:#d97706,color:#451a03,stroke-width:2px
    class B,F,H,J gate
    classDef done fill:#dcfce7,stroke:#16a34a,color:#052e16,stroke-width:2px
    class D,M done
```

<a name="install"></a>

## <img src="assets/icons/install.svg" width="24" height="24" alt=""> Install

You need [Node.js](https://nodejs.org) 22 or later and Google Chrome. Tested on Windows 11.

```bash
git clone https://github.com/JasonPieterK/brand-guidelines ~/.claude/skills/brand-guidelines
```

For one project only, clone into `.claude/skills/brand-guidelines` inside it. If a `logo-design` skill is installed, this skill uses it for logos.

<a name="use"></a>

## <img src="assets/icons/use.svg" width="24" height="24" alt=""> Use

```text
Make brand guidelines for my plant-care app.
```

| You say | It does |
|---|---|
| `use Hurdle for this app` | Builds with the tokens and rules of that brand |
| `make a brand for ...` | Brief, logo, tokens, guidelines, one page |
| `only the one-page sheet` | One A3 page, and the parts it needs |
| `only the tokens` | `tokens.json`, CSS and TypeScript |

Check or export by hand:

```bash
node ~/.claude/skills/brand-guidelines/tools/build.mjs --check
node ~/.claude/skills/brand-guidelines/tools/build.mjs --pdf tonic
```

<a name="example"></a>

## <img src="assets/icons/example.svg" width="24" height="24" alt=""> Six brands

The apps on the screens are samples with invented data.

<p align="center"><a href="brands/tonic/tonic-one-page.pdf"><img src="assets/brands/tonic.jpg" width="98%" alt="Tonic on one page: logo, screens, colour, type, components and rules"></a></p>
<p align="center">
<a href="brands/outpost/outpost-one-page.pdf"><img src="assets/brands/outpost.jpg" width="48%" alt="Outpost on one page: logo, screens, colour, type, components and rules"></a>
<a href="brands/hurdle/hurdle-one-page.pdf"><img src="assets/brands/hurdle.jpg" width="48%" alt="Hurdle on one page: logo, screens, colour, type, components and rules"></a>
<a href="brands/nightjar/nightjar-one-page.pdf"><img src="assets/brands/nightjar.jpg" width="48%" alt="Nightjar on one page: logo, screens, colour, type, components and rules"></a>
<a href="brands/barley/barley-one-page.pdf"><img src="assets/brands/barley.jpg" width="48%" alt="Barley on one page: logo, screens, colour, type, components and rules"></a>
<a href="brands/embun/embun-one-page.pdf"><img src="assets/brands/embun.jpg" width="48%" alt="Embun on one page: logo, screens, colour, type, components and rules"></a>
</p>

| Brand | For | Read | PDF |
|---|---|---|---|
| **Tonic** | Health, habits, lab data | [DESIGN.md](brands/tonic/DESIGN.md) | [one page](brands/tonic/tonic-one-page.pdf) · [full](brands/tonic/guidelines.pdf) |
| **Outpost** | Maps, fleet, field work | [DESIGN.md](brands/outpost/DESIGN.md) | [one page](brands/outpost/outpost-one-page.pdf) · [full](brands/outpost/guidelines.pdf) |
| **Hurdle** | Sport, training, timers | [DESIGN.md](brands/hurdle/DESIGN.md) | [one page](brands/hurdle/hurdle-one-page.pdf) · [full](brands/hurdle/guidelines.pdf) |
| **Nightjar** | Audio, voice, creators | [DESIGN.md](brands/nightjar/DESIGN.md) | [one page](brands/nightjar/nightjar-one-page.pdf) · [full](brands/nightjar/guidelines.pdf) |
| **Barley** | Money, loans, bills | [DESIGN.md](brands/barley/DESIGN.md) | [one page](brands/barley/barley-one-page.pdf) · [full](brands/barley/guidelines.pdf) |
| **Embun** | White wine, tasting | [DESIGN.md](brands/embun/DESIGN.md) | [one page](brands/embun/embun-one-page.pdf) · [full](brands/embun/guidelines.pdf) |

<a name="rules"></a>

## <img src="assets/icons/rules.svg" width="24" height="24" alt=""> Rules

- **One owner for each device.** Dots belong to Tonic, rulers to Hurdle. A new brand gets its own.
- **No meaning, no use.** Each gradient and strong colour says something.
- **You approve** the direction and the logo before the long work starts.
- **Text contrast** is 4.5:1 or more, in light and dark. The check fails if it is not.
- **Every page is looked at.** A passed script is not a design review.
- **Names are not cleared.** Tonic and Outpost are close to existing products. See [name check](docs/name-check.md).

<a name="files"></a>

## <img src="assets/icons/files.svg" width="24" height="24" alt=""> Files

```text
SKILL.md      the skill
templates/    brief, logo kit, tokens, chapters, DESIGN.md, one page
brands/       six finished brands
tools/        token build, contrast check, PDF, screenshots
assets/       banner, badges, icons, previews
```

<a name="license"></a>

## <img src="assets/icons/license.svg" width="24" height="24" alt=""> License

[MIT](LICENSE), except the names and logos of the brands, which stay with the author. Fonts: SIL Open Font License, see each `fonts/` folder. Icons: [Phosphor Icons](https://phosphoricons.com), MIT, see [assets/icons/LICENSE](assets/icons/LICENSE).
