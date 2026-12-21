# DESIGN.md

This file is the design contract for the Cheese Lord design system. It comes from the Doop canvas
"cheeselord-design" (https://doop.design/c/TSbicD5Eao), which `.doop/config.json` links to this
repository. Do not edit it by hand. Change the canvas, then make this file again.

That canvas holds the system: its tokens, the six named flavor themes plus the default portal theme,
the system components (Button, Aside, Wheel, WheelProgress, WheelSpinner, Terminal, Header, Footer,
CellarRow, Cellar, Hero, Cover, Eyebrow, Status, SectionHead, FlavorBand), the `cheese-lord` style
guide, and two showcase frames. Site canvases, such as cheeselord.dev's
(https://doop.design/c/r-1f-GdP24), keep only their own components and import system components
from this canvas.

It has the same parts as the canvas's `styleguide.md`: the tokens as tables, the tokens as CSS,
then each style guide on the canvas. To make it again:

```sh
doop tokens pull --format markdown -o tokens.md
doop tokens pull --format css -o tokens.css
doop call get_guidelines canvas_id=TSbicD5Eao name=cheese-lord agent_name=Claude > guide-cheese-lord.txt
```

Then replace the three parts of this file: put `tokens.md` under "Tokens", put `tokens.css` in the
fenced block under "Tokens as CSS", and put `guide-cheese-lord.txt` under "Style guides" with each
heading moved down two levels (`#` becomes `###`). Keep this header.

The published package takes its styles from `styles/`, not from this file.

## Tokens

### Color

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--color-bg` | `oklch(16.9% 0.007 156)` | `oklch(17.5% 0.012 65)` | `oklch(97.5% 0.005 95)` | `oklch(16.5% 0.006 50)` | `oklch(17.2% 0.011 80)` | `oklch(97.8% 0.004 80)` | `oklch(97.7% 0.006 90)` | Page background (plain layer bg). Dark: the flavor's ink (portal cellar green, easy-cheese espresso, hallouminate charcoal, sliced-bread rye). Light: the flavor's paper. |
| `--color-surface` | `oklch(19.5% 0.01 140)` | `oklch(20.5% 0.0108 55)` | `oklch(94.8% 0.01 92)` | `oklch(19.5% 0.0054 40)` | `oklch(20.2% 0.0099 70)` | `oklch(94.8% 0.007 80)` | `oklch(94.9% 0.01 88)` | One step off the field (cl-panel): tile image slots, hovered rows, terminal blocks. Renders #131612. Tile images use this as their background. |
| `--color-text` | `oklch(91% 0.021 156)` | `oklch(90.5% 0.021 65)` | `oklch(20% 0.008 65)` | `oklch(90.5% 0.021 50)` | `oklch(90.5% 0.021 80)` | `oklch(20% 0.008 50)` | `oklch(20% 0.008 80)` | Primary text on bg and surface, 13:1 or better in every theme. Default (portal) is bone, which the live site uses; the system's portal text is 90.5% (see --color-sl-white). |
| `--color-text-muted` | `oklch(61% 0.02 156)` | `oklch(66% 0.02 65)` | `oklch(53% 0.014 65)` | `oklch(66% 0.02 50)` | `oklch(66% 0.02 80)` | `oklch(53% 0.014 50)` | `oklch(53% 0.014 80)` | Secondary text: eyebrows, descriptions, labels, footers (4.7:1 or better). The portal uses its own dim; other flavors use Starlight gray-3. |
| `--color-border` | `#d7e6db21` | `oklch(28% 0.012 65)` | `oklch(90% 0.008 65)` | `oklch(28% 0.012 50)` | `oklch(28% 0.012 80)` | `oklch(90% 0.008 50)` | `oklch(90% 0.008 80)` | Decorative rules and box outlines. Portal: hairline (bone at 13%). Other flavors: Starlight gray-5. Not for controls. |
| `--color-border-strong` | `oklch(52% 0.018 156)` | `oklch(52% 0.018 65)` | `oklch(65% 0.014 65)` | `oklch(52% 0.018 50)` | `oklch(52% 0.018 80)` | `oklch(65% 0.014 50)` | `oklch(65% 0.014 80)` | Control outlines that carry meaning (3:1 on bg). |
| `--color-accent` | `oklch(83% 0.155 88)` | `oklch(71% 0.14 64)` | `oklch(51% 0.126 64)` | `oklch(79% 0.12 70)` | `oklch(71% 0.135 48)` | `oklch(51% 0.108 70)` | `oklch(51% 0.1215 48)` | The flavor's one accent: links, the tinted hero word, ●, focus, selection, wheel dots. Portal default is cheeselord.dev's ember yellow (renders #f1c035); the package's portal gold is --color-accent-aged. easy-cheese caramel, hallouminate ember, sliced-bread toasted crust. Light themes darken it to 51% for 5.5:1 on paper. |
| `--color-accent-low` | `oklch(28% 0.0455 78)` | `oklch(28% 0.049 64)` | `oklch(93% 0.035 64)` | `oklch(28% 0.042 70)` | `oklch(28% 0.0473 48)` | `oklch(93% 0.03 70)` | `oklch(93% 0.0338 48)` | Accent tint behind accent-high text: asides, badges. |
| `--color-accent-high` | `oklch(84% 0.091 78)` | `oklch(84% 0.098 64)` | `oklch(46% 0.09 64)` | `oklch(84% 0.084 70)` | `oklch(84% 0.0945 48)` | `oklch(46% 0.095 68)` | `oklch(46% 0.09 48)` | Accent text on accent-low. |
| `--color-on-accent` | `var(--color-bg)` | | | | | | | Text on an accent fill (selection, a filled badge). |
| `--color-focus` | `var(--color-accent)` | | | | | | | Focus ring: 2px solid, 3px offset. No second colour for focus. |
| `--color-flame` | `oklch(66% 0.17 60)` | | | | | | | Glow and warmth only, never a flat fill: the fire's light behind the ember, the base of the h1 gradient, the glow behind a tile image's focal element. Renders #db7300. |
| `--color-glow` | `#1c31248c` | `#3828188c` | `#3828188c` | `#3a261b8c` | `#3529178c` | `#3a261b8c` | `#3529178c` | Ceiling wash at the top of the field: an ellipse 60rem x 40rem at 50% -10%. The field's own hue at 29% / 0.035, 55% alpha. Starlight suppresses it in light mode. |
| `--color-wax` | `oklch(62% 0.17 25)` | | `oklch(50% 0.17 25)` | | | `oklch(50% 0.17 25)` | `oklch(50% 0.17 25)` | Gouda wax red. Two jobs only: the spoiled state (errors, destructive actions) and slot 5 of the cheese board. Never decoration. |
| `--color-spoiled` | `oklch(72% 0.15 25)` | | `oklch(50% 0.17 25)` | | | `oklch(50% 0.17 25)` | `oklch(50% 0.17 25)` | Danger text, always with the word or the ✗ symbol, never colour alone. |
| `--color-spoiled-low` | `oklch(27% 0.055 25)` | | `oklch(95% 0.025 25)` | | | `oklch(95% 0.025 25)` | `oklch(95% 0.025 25)` | Tint behind spoiled text: the danger aside. |
| `--color-on-wax` | `var(--color-bg)` | | | | | | | Text on a wax fill. |
| `--color-cheddar` | `oklch(66% 0.15 55)` | | `oklch(60% 0.15 55)` | | | `oklch(60% 0.15 55)` | `oklch(60% 0.15 55)` | Cheese board 1. Charts, project tags and identity marks only, never UI chrome. Use in order: cheddar, bleu, sage, lavender, board-wax. |
| `--color-bleu` | `oklch(62% 0.115 245)` | | `oklch(52% 0.11 245)` | | | `oklch(52% 0.11 245)` | `oklch(52% 0.11 245)` | Cheese board 2. Charts and tags only. |
| `--color-sage` | `oklch(64% 0.11 145)` | | `oklch(55% 0.11 145)` | | | `oklch(55% 0.11 145)` | `oklch(55% 0.11 145)` | Cheese board 3. Charts and tags only. |
| `--color-lavender` | `oklch(62% 0.11 300)` | | `oklch(52% 0.12 300)` | | | `oklch(52% 0.12 300)` | `oklch(52% 0.12 300)` | Cheese board 4. Charts and tags only. |
| `--color-board-wax` | `var(--color-wax)` | | | | | | | Cheese board 5 (alias of wax). Charts and tags only. |
| `--color-accent-aged` | `oklch(73.5% 0.13 78)` | `oklch(71% 0.14 64)` | `oklch(71% 0.14 64)` | `oklch(79% 0.12 70)` | `oklch(71% 0.135 48)` | `oklch(79% 0.12 70)` | `oklch(71% 0.135 48)` | Flavor primitive cl-amber, unmodified: the package's accent at full strength in both modes. The portal's aged gold before cheeselord.dev swapped in the ember yellow. Cover art uses it. |
| `--color-rind` | `oklch(46% 0.09 78)` | `oklch(46% 0.09 64)` | `oklch(46% 0.09 64)` | `oklch(46% 0.095 68)` | `oklch(46% 0.09 48)` | `oklch(46% 0.095 68)` | `oklch(46% 0.09 48)` | Flavor primitive cl-rind: the accent pushed dark. Cover art and Starlight accent-high in light mode. Not for components. |
| `--color-paper` | `oklch(97.5% 0.005 95)` | `oklch(97.5% 0.005 95)` | `oklch(97.5% 0.005 95)` | `oklch(97.8% 0.004 80)` | `oklch(97.7% 0.006 90)` | `oklch(97.8% 0.004 80)` | `oklch(97.7% 0.006 90)` | Flavor primitive cl-paper: the light-mode field. Use --color-bg in new work. |
| `--color-warm-paper` | `oklch(94.8% 0.01 92)` | `oklch(94.8% 0.01 92)` | `oklch(94.8% 0.01 92)` | `oklch(94.8% 0.007 80)` | `oklch(94.9% 0.01 88)` | `oklch(94.8% 0.007 80)` | `oklch(94.9% 0.01 88)` | Flavor primitive cl-warm-paper: the light-mode panel. Use --color-surface in new work. |
| `--color-card-dim` | `oklch(68% 0.02 156)` | `oklch(68% 0.02 65)` | `oklch(68% 0.02 65)` | `oklch(68% 0.02 50)` | `oklch(68% 0.02 80)` | `oklch(68% 0.02 50)` | `oklch(68% 0.02 80)` | Social cards only: secondary text, dim lifted to 68% so it survives a thumbnail; on the flavor's ink. |
| `--color-sl-black` | `var(--color-bg)` | | | | | | | Starlight mapping: the page field. Use only in Starlight CSS; it equals --color-bg in every theme. |
| `--color-sl-white` | `oklch(90.5% 0.021 156)` | `oklch(90.5% 0.021 65)` | `oklch(20% 0.008 65)` | `oklch(90.5% 0.021 50)` | `oklch(90.5% 0.021 80)` | `oklch(20% 0.008 50)` | `oklch(20% 0.008 80)` | Starlight mapping: primary text (13:1 or better). Starlight CSS only. |
| `--color-sl-gray-1` | `oklch(88% 0.02 156)` | `oklch(88% 0.02 65)` | `oklch(28% 0.01 65)` | `oklch(88% 0.02 50)` | `oklch(88% 0.02 80)` | `oklch(28% 0.01 50)` | `oklch(28% 0.01 80)` | Starlight neutral ramp, strongest step: headings and emphasized text. Starlight CSS only. |
| `--color-sl-gray-2` | `oklch(80% 0.02 156)` | `oklch(80% 0.02 65)` | `oklch(40% 0.012 65)` | `oklch(80% 0.02 50)` | `oklch(80% 0.02 80)` | `oklch(40% 0.012 50)` | `oklch(40% 0.012 80)` | Starlight neutral ramp: body copy (8.5:1 or better). Starlight CSS only. |
| `--color-sl-gray-3` | `oklch(66% 0.02 156)` | `oklch(66% 0.02 65)` | `oklch(53% 0.014 65)` | `oklch(66% 0.02 50)` | `oklch(66% 0.02 80)` | `oklch(53% 0.014 50)` | `oklch(53% 0.014 80)` | Starlight neutral ramp: muted labels (4.9:1 or better). Starlight CSS only. |
| `--color-sl-gray-4` | `var(--color-border-strong)` | | | | | | | Starlight neutral ramp: borders and swatch outlines, not text. Equals --color-border-strong in every theme. |
| `--color-sl-gray-5` | `oklch(28% 0.012 156)` | `oklch(28% 0.012 65)` | `oklch(90% 0.008 65)` | `oklch(28% 0.012 50)` | `oklch(28% 0.012 80)` | `oklch(90% 0.008 50)` | `oklch(90% 0.008 80)` | Starlight neutral ramp: hairlines and subtle fills, not text. Starlight CSS only. |
| `--color-sl-gray-6` | `var(--color-surface)` | | | | | | | Starlight: panels and sidebars. Equals --color-surface in every theme. |
| `--color-sl-accent` | `oklch(73.5% 0.13 78)` | `oklch(71% 0.14 64)` | `oklch(51% 0.126 64)` | `oklch(79% 0.12 70)` | `oklch(71% 0.135 48)` | `oklch(51% 0.108 70)` | `oklch(51% 0.1215 48)` | Starlight: the one accent. Starlight's purple, orange, green, red and blue all alias it. Starlight CSS only. |
| `--color-sl-accent-low` | `var(--color-accent-low)` | | | | | | | Starlight: accent tint. Equals --color-accent-low in every theme. |
| `--color-sl-accent-high` | `var(--color-accent-high)` | | | | | | | Starlight: accent text on accent-low. Equals --color-accent-high in every theme. |

### Radius

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--radius-square` | `0` | | | | | | | Everything. The shell draws hairlines, not rounded cards. No shadows. |
| `--radius-wheel` | `50%` | | | | | | | The dot-matrix wheel and nothing else. |

### Spacing

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--spacing-1` | `0.25rem` | | | | | | |  |
| `--spacing-2` | `0.5rem` | | | | | | |  |
| `--spacing-3` | `0.75rem` | | | | | | |  |
| `--spacing-4` | `1rem` | | | | | | | Row inline padding, gaps between row columns. |
| `--spacing-6` | `1.5rem` | | | | | | | The minimum page gutter each side of the wrap. |
| `--spacing-8` | `2rem` | | | | | | |  |
| `--spacing-12` | `3rem` | | | | | | |  |
| `--spacing-16` | `4rem` | | | | | | |  |
| `--spacing-22` | `5.5rem` | | | | | | |  |
| `--spacing-focus-width` | `2px` | | | | | | | Focus outline width, solid, in --color-focus. |
| `--spacing-focus-offset` | `3px` | | | | | | | Focus outline offset. |
| `--spacing-head-y` | `0.55rem` | | | | | | | Shell: block padding of the cellar head. |
| `--spacing-row-y` | `0.85rem` | | | | | | | Shell: block padding of a cellar row. |
| `--spacing-row-x` | `var(--spacing-4)` | | | | | | | Shell: inline padding of cellar rows and head; gap between row columns. |
| `--spacing-header-pad` | `1.1rem` | | | | | | | Shell: block padding of header and footer bars. |
| `--spacing-gutter` | `var(--spacing-6)` | | | | | | | Shell: minimum inline gutter each side of the wrap. |
| `--spacing-hero-gap` | `var(--spacing-12)` | | | | | | | Shell: gap between the hero copy column and the hero artifact; also the hero's bottom padding. |
| `--spacing-cellar-top` | `3.2rem` | | | | | | | Shell: space above the cellar listing. |
| `--spacing-footer-top` | `var(--spacing-16)` | | | | | | | Shell: space above the footer. |
| `--spacing-hero-top` | `var(--spacing-22)` | | | | | | | Shell: hero top padding (3.5rem under 56rem width). |
| `--spacing-row-name` | `11rem` | | | | | | | Shell: width of the project-name column in a cellar row (grid 11rem 1fr auto). |

### Container

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--container-lede` | `34rem` | | | | | | | Max width of a lede paragraph. |
| `--container-wrap` | `68rem` | | | | | | | Max page width: min(68rem, 100% - 3rem). |

### Breakpoint

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--breakpoint-narrow` | `30rem` | | | | | | | At or under this width, a large tile stacks its image above its text. |
| `--breakpoint-stage` | `56rem` | | | | | | | At or under this width, the page is one column: the altar above the shelf. |

### Font family

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, monospace` | | | | | | | The identity face: header, labels, tile names, small-tile lines, footer, body. Weight 400 only: emphasise with the accent colour, never bold. |
| `--font-display` | `Fraunces, Georgia, serif` | | | | | | | The h1 only, one time on each page. Weight 560, font-variation-settings 'SOFT' 0, 'WONK' 1. |

### Font weight

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--font-weight-regular` | `400` | | | | | | | Every IBM Plex Mono use. |
| `--font-weight-display` | `560` | | | | | | | Fraunces headlines. |

### Font size

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--text-label` | `0.72rem` | | | | | | | Uppercase section heads, letter-spacing 0.18em. |
| `--text-tile-line` | `0.74rem` | | | | | | | Small tile name and line. |
| `--text-footer` | `0.75rem` | | | | | | | Footer line. |
| `--text-eyebrow` | `0.78rem` | | | | | | | Eyebrows and large tile names. |
| `--text-brand` | `0.82rem` | | | | | | | Header brand and header link. |
| `--text-row` | `0.88rem` | | | | | | | Listing rows. |
| `--text-lede` | `0.95rem` | | | | | | | Lede paragraph. |
| `--text-tile` | `1.55rem` | | | | | | | Large tile headline (Fraunces). Live site: clamp(1.3rem, 1.8vw, 1.55rem). |
| `--text-hero-min` | `3.4rem` | | | | | | | h1 floor on narrow screens. |
| `--text-hero` | `5.6rem` | | | | | | | h1 (Fraunces). Live site: clamp(3.4rem, 7.5vw, 5.6rem). |
| `--text-site-title` | `var(--text-lede)` | | | | | | | Starlight site title (the brand breadcrumb), tracking --tracking-site-title. |
| `--text-cover` | `6.5rem` | | | | | | | Social card name (104px on a 960x320 card). |

### Line height

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--leading-display` | `0.95` | | | | | | | The h1. |
| `--leading-tile` | `1.08` | | | | | | | Large tile headlines. |
| `--leading-line` | `1.45` | | | | | | | Small tile lines. |
| `--leading-copy` | `1.7` | | | | | | | Mono body copy and ledes. |
| `--leading-block` | `1.6` | | | | | | | Terminal blocks and asides. |

### Letter spacing

| Token | Value | easy-cheese-dark | easy-cheese-light | hallouminate-dark | sliced-bread-dark | hallouminate-light | sliced-bread-light | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--tracking-display` | `-0.045em` | | | | | | | The h1. |
| `--tracking-tile` | `-0.03em` | | | | | | | Large tile headlines. |
| `--tracking-brand` | `0.02em` | | | | | | | Header brand and tile names. |
| `--tracking-label` | `0.18em` | | | | | | | Uppercase section heads. |
| `--tracking-eyebrow` | `0.22em` | | | | | | | Uppercase eyebrows, after an accent dot. |
| `--tracking-site-title` | `0.03em` | | | | | | | Starlight site title. |
| `--tracking-status` | `0.08em` | | | | | | | Status badges. |

## Tokens as CSS

```css
:root{--color-bg:oklch(16.9% 0.007 156);--color-surface:oklch(19.5% 0.01 140);--color-text:oklch(91% 0.021 156);--color-text-muted:oklch(61% 0.02 156);--color-border:#d7e6db21;--color-border-strong:oklch(52% 0.018 156);--color-accent:oklch(83% 0.155 88);--color-accent-low:oklch(28% 0.0455 78);--color-accent-high:oklch(84% 0.091 78);--color-on-accent:var(--color-bg);--color-focus:var(--color-accent);--color-flame:oklch(66% 0.17 60);--color-glow:#1c31248c;--color-wax:oklch(62% 0.17 25);--color-spoiled:oklch(72% 0.15 25);--color-spoiled-low:oklch(27% 0.055 25);--color-on-wax:var(--color-bg);--color-cheddar:oklch(66% 0.15 55);--color-bleu:oklch(62% 0.115 245);--color-sage:oklch(64% 0.11 145);--color-lavender:oklch(62% 0.11 300);--color-board-wax:var(--color-wax);--color-accent-aged:oklch(73.5% 0.13 78);--color-rind:oklch(46% 0.09 78);--color-paper:oklch(97.5% 0.005 95);--color-warm-paper:oklch(94.8% 0.01 92);--color-card-dim:oklch(68% 0.02 156);--color-sl-black:var(--color-bg);--color-sl-white:oklch(90.5% 0.021 156);--color-sl-gray-1:oklch(88% 0.02 156);--color-sl-gray-2:oklch(80% 0.02 156);--color-sl-gray-3:oklch(66% 0.02 156);--color-sl-gray-4:var(--color-border-strong);--color-sl-gray-5:oklch(28% 0.012 156);--color-sl-gray-6:var(--color-surface);--color-sl-accent:oklch(73.5% 0.13 78);--color-sl-accent-low:var(--color-accent-low);--color-sl-accent-high:var(--color-accent-high);--radius-square:0;--radius-wheel:50%;--spacing-1:0.25rem;--spacing-2:0.5rem;--spacing-3:0.75rem;--spacing-4:1rem;--spacing-6:1.5rem;--spacing-8:2rem;--spacing-12:3rem;--spacing-16:4rem;--spacing-22:5.5rem;--spacing-focus-width:2px;--spacing-focus-offset:3px;--spacing-head-y:0.55rem;--spacing-row-y:0.85rem;--spacing-row-x:var(--spacing-4);--spacing-header-pad:1.1rem;--spacing-gutter:var(--spacing-6);--spacing-hero-gap:var(--spacing-12);--spacing-cellar-top:3.2rem;--spacing-footer-top:var(--spacing-16);--spacing-hero-top:var(--spacing-22);--spacing-row-name:11rem;--container-lede:34rem;--container-wrap:68rem;--breakpoint-narrow:30rem;--breakpoint-stage:56rem;--font-mono:'IBM Plex Mono', ui-monospace, monospace;--font-display:Fraunces, Georgia, serif;--font-weight-regular:400;--font-weight-display:560;--text-label:0.72rem;--text-tile-line:0.74rem;--text-footer:0.75rem;--text-eyebrow:0.78rem;--text-brand:0.82rem;--text-row:0.88rem;--text-lede:0.95rem;--text-tile:1.55rem;--text-hero-min:3.4rem;--text-hero:5.6rem;--text-site-title:var(--text-lede);--text-cover:6.5rem;--leading-display:0.95;--leading-tile:1.08;--leading-line:1.45;--leading-copy:1.7;--leading-block:1.6;--tracking-display:-0.045em;--tracking-tile:-0.03em;--tracking-brand:0.02em;--tracking-label:0.18em;--tracking-eyebrow:0.22em;--tracking-site-title:0.03em;--tracking-status:0.08em}
:root[data-doop-theme="easy-cheese-dark"],[data-doop-theme="easy-cheese-dark"]{--color-bg:oklch(17.5% 0.012 65);--color-surface:oklch(20.5% 0.0108 55);--color-text:oklch(90.5% 0.021 65);--color-text-muted:oklch(66% 0.02 65);--color-border:oklch(28% 0.012 65);--color-border-strong:oklch(52% 0.018 65);--color-accent:oklch(71% 0.14 64);--color-accent-low:oklch(28% 0.049 64);--color-accent-high:oklch(84% 0.098 64);--color-on-accent:var(--color-bg);--color-focus:var(--color-accent);--color-flame:oklch(66% 0.17 60);--color-glow:#3828188c;--color-wax:oklch(62% 0.17 25);--color-spoiled:oklch(72% 0.15 25);--color-spoiled-low:oklch(27% 0.055 25);--color-on-wax:var(--color-bg);--color-cheddar:oklch(66% 0.15 55);--color-bleu:oklch(62% 0.115 245);--color-sage:oklch(64% 0.11 145);--color-lavender:oklch(62% 0.11 300);--color-board-wax:var(--color-wax);--color-accent-aged:oklch(71% 0.14 64);--color-rind:oklch(46% 0.09 64);--color-paper:oklch(97.5% 0.005 95);--color-warm-paper:oklch(94.8% 0.01 92);--color-card-dim:oklch(68% 0.02 65);--color-sl-black:var(--color-bg);--color-sl-white:oklch(90.5% 0.021 65);--color-sl-gray-1:oklch(88% 0.02 65);--color-sl-gray-2:oklch(80% 0.02 65);--color-sl-gray-3:oklch(66% 0.02 65);--color-sl-gray-4:var(--color-border-strong);--color-sl-gray-5:oklch(28% 0.012 65);--color-sl-gray-6:var(--color-surface);--color-sl-accent:oklch(71% 0.14 64);--color-sl-accent-low:var(--color-accent-low);--color-sl-accent-high:var(--color-accent-high);--radius-square:0;--radius-wheel:50%;--spacing-1:0.25rem;--spacing-2:0.5rem;--spacing-3:0.75rem;--spacing-4:1rem;--spacing-6:1.5rem;--spacing-8:2rem;--spacing-12:3rem;--spacing-16:4rem;--spacing-22:5.5rem;--spacing-focus-width:2px;--spacing-focus-offset:3px;--spacing-head-y:0.55rem;--spacing-row-y:0.85rem;--spacing-row-x:var(--spacing-4);--spacing-header-pad:1.1rem;--spacing-gutter:var(--spacing-6);--spacing-hero-gap:var(--spacing-12);--spacing-cellar-top:3.2rem;--spacing-footer-top:var(--spacing-16);--spacing-hero-top:var(--spacing-22);--spacing-row-name:11rem;--container-lede:34rem;--container-wrap:68rem;--breakpoint-narrow:30rem;--breakpoint-stage:56rem;--font-mono:'IBM Plex Mono', ui-monospace, monospace;--font-display:Fraunces, Georgia, serif;--font-weight-regular:400;--font-weight-display:560;--text-label:0.72rem;--text-tile-line:0.74rem;--text-footer:0.75rem;--text-eyebrow:0.78rem;--text-brand:0.82rem;--text-row:0.88rem;--text-lede:0.95rem;--text-tile:1.55rem;--text-hero-min:3.4rem;--text-hero:5.6rem;--text-site-title:var(--text-lede);--text-cover:6.5rem;--leading-display:0.95;--leading-tile:1.08;--leading-line:1.45;--leading-copy:1.7;--leading-block:1.6;--tracking-display:-0.045em;--tracking-tile:-0.03em;--tracking-brand:0.02em;--tracking-label:0.18em;--tracking-eyebrow:0.22em;--tracking-site-title:0.03em;--tracking-status:0.08em}
:root[data-doop-theme="easy-cheese-light"],[data-doop-theme="easy-cheese-light"]{--color-bg:oklch(97.5% 0.005 95);--color-surface:oklch(94.8% 0.01 92);--color-text:oklch(20% 0.008 65);--color-text-muted:oklch(53% 0.014 65);--color-border:oklch(90% 0.008 65);--color-border-strong:oklch(65% 0.014 65);--color-accent:oklch(51% 0.126 64);--color-accent-low:oklch(93% 0.035 64);--color-accent-high:oklch(46% 0.09 64);--color-on-accent:var(--color-bg);--color-focus:var(--color-accent);--color-flame:oklch(66% 0.17 60);--color-glow:#3828188c;--color-wax:oklch(50% 0.17 25);--color-spoiled:oklch(50% 0.17 25);--color-spoiled-low:oklch(95% 0.025 25);--color-on-wax:var(--color-bg);--color-cheddar:oklch(60% 0.15 55);--color-bleu:oklch(52% 0.11 245);--color-sage:oklch(55% 0.11 145);--color-lavender:oklch(52% 0.12 300);--color-board-wax:var(--color-wax);--color-accent-aged:oklch(71% 0.14 64);--color-rind:oklch(46% 0.09 64);--color-paper:oklch(97.5% 0.005 95);--color-warm-paper:oklch(94.8% 0.01 92);--color-card-dim:oklch(68% 0.02 65);--color-sl-black:var(--color-bg);--color-sl-white:oklch(20% 0.008 65);--color-sl-gray-1:oklch(28% 0.01 65);--color-sl-gray-2:oklch(40% 0.012 65);--color-sl-gray-3:oklch(53% 0.014 65);--color-sl-gray-4:var(--color-border-strong);--color-sl-gray-5:oklch(90% 0.008 65);--color-sl-gray-6:var(--color-surface);--color-sl-accent:oklch(51% 0.126 64);--color-sl-accent-low:var(--color-accent-low);--color-sl-accent-high:var(--color-accent-high);--radius-square:0;--radius-wheel:50%;--spacing-1:0.25rem;--spacing-2:0.5rem;--spacing-3:0.75rem;--spacing-4:1rem;--spacing-6:1.5rem;--spacing-8:2rem;--spacing-12:3rem;--spacing-16:4rem;--spacing-22:5.5rem;--spacing-focus-width:2px;--spacing-focus-offset:3px;--spacing-head-y:0.55rem;--spacing-row-y:0.85rem;--spacing-row-x:var(--spacing-4);--spacing-header-pad:1.1rem;--spacing-gutter:var(--spacing-6);--spacing-hero-gap:var(--spacing-12);--spacing-cellar-top:3.2rem;--spacing-footer-top:var(--spacing-16);--spacing-hero-top:var(--spacing-22);--spacing-row-name:11rem;--container-lede:34rem;--container-wrap:68rem;--breakpoint-narrow:30rem;--breakpoint-stage:56rem;--font-mono:'IBM Plex Mono', ui-monospace, monospace;--font-display:Fraunces, Georgia, serif;--font-weight-regular:400;--font-weight-display:560;--text-label:0.72rem;--text-tile-line:0.74rem;--text-footer:0.75rem;--text-eyebrow:0.78rem;--text-brand:0.82rem;--text-row:0.88rem;--text-lede:0.95rem;--text-tile:1.55rem;--text-hero-min:3.4rem;--text-hero:5.6rem;--text-site-title:var(--text-lede);--text-cover:6.5rem;--leading-display:0.95;--leading-tile:1.08;--leading-line:1.45;--leading-copy:1.7;--leading-block:1.6;--tracking-display:-0.045em;--tracking-tile:-0.03em;--tracking-brand:0.02em;--tracking-label:0.18em;--tracking-eyebrow:0.22em;--tracking-site-title:0.03em;--tracking-status:0.08em}
:root[data-doop-theme="hallouminate-dark"],[data-doop-theme="hallouminate-dark"]{--color-bg:oklch(16.5% 0.006 50);--color-surface:oklch(19.5% 0.0054 40);--color-text:oklch(90.5% 0.021 50);--color-text-muted:oklch(66% 0.02 50);--color-border:oklch(28% 0.012 50);--color-border-strong:oklch(52% 0.018 50);--color-accent:oklch(79% 0.12 70);--color-accent-low:oklch(28% 0.042 70);--color-accent-high:oklch(84% 0.084 70);--color-on-accent:var(--color-bg);--color-focus:var(--color-accent);--color-flame:oklch(66% 0.17 60);--color-glow:#3a261b8c;--color-wax:oklch(62% 0.17 25);--color-spoiled:oklch(72% 0.15 25);--color-spoiled-low:oklch(27% 0.055 25);--color-on-wax:var(--color-bg);--color-cheddar:oklch(66% 0.15 55);--color-bleu:oklch(62% 0.115 245);--color-sage:oklch(64% 0.11 145);--color-lavender:oklch(62% 0.11 300);--color-board-wax:var(--color-wax);--color-accent-aged:oklch(79% 0.12 70);--color-rind:oklch(46% 0.095 68);--color-paper:oklch(97.8% 0.004 80);--color-warm-paper:oklch(94.8% 0.007 80);--color-card-dim:oklch(68% 0.02 50);--color-sl-black:var(--color-bg);--color-sl-white:oklch(90.5% 0.021 50);--color-sl-gray-1:oklch(88% 0.02 50);--color-sl-gray-2:oklch(80% 0.02 50);--color-sl-gray-3:oklch(66% 0.02 50);--color-sl-gray-4:var(--color-border-strong);--color-sl-gray-5:oklch(28% 0.012 50);--color-sl-gray-6:var(--color-surface);--color-sl-accent:oklch(79% 0.12 70);--color-sl-accent-low:var(--color-accent-low);--color-sl-accent-high:var(--color-accent-high);--radius-square:0;--radius-wheel:50%;--spacing-1:0.25rem;--spacing-2:0.5rem;--spacing-3:0.75rem;--spacing-4:1rem;--spacing-6:1.5rem;--spacing-8:2rem;--spacing-12:3rem;--spacing-16:4rem;--spacing-22:5.5rem;--spacing-focus-width:2px;--spacing-focus-offset:3px;--spacing-head-y:0.55rem;--spacing-row-y:0.85rem;--spacing-row-x:var(--spacing-4);--spacing-header-pad:1.1rem;--spacing-gutter:var(--spacing-6);--spacing-hero-gap:var(--spacing-12);--spacing-cellar-top:3.2rem;--spacing-footer-top:var(--spacing-16);--spacing-hero-top:var(--spacing-22);--spacing-row-name:11rem;--container-lede:34rem;--container-wrap:68rem;--breakpoint-narrow:30rem;--breakpoint-stage:56rem;--font-mono:'IBM Plex Mono', ui-monospace, monospace;--font-display:Fraunces, Georgia, serif;--font-weight-regular:400;--font-weight-display:560;--text-label:0.72rem;--text-tile-line:0.74rem;--text-footer:0.75rem;--text-eyebrow:0.78rem;--text-brand:0.82rem;--text-row:0.88rem;--text-lede:0.95rem;--text-tile:1.55rem;--text-hero-min:3.4rem;--text-hero:5.6rem;--text-site-title:var(--text-lede);--text-cover:6.5rem;--leading-display:0.95;--leading-tile:1.08;--leading-line:1.45;--leading-copy:1.7;--leading-block:1.6;--tracking-display:-0.045em;--tracking-tile:-0.03em;--tracking-brand:0.02em;--tracking-label:0.18em;--tracking-eyebrow:0.22em;--tracking-site-title:0.03em;--tracking-status:0.08em}
:root[data-doop-theme="sliced-bread-dark"],[data-doop-theme="sliced-bread-dark"]{--color-bg:oklch(17.2% 0.011 80);--color-surface:oklch(20.2% 0.0099 70);--color-text:oklch(90.5% 0.021 80);--color-text-muted:oklch(66% 0.02 80);--color-border:oklch(28% 0.012 80);--color-border-strong:oklch(52% 0.018 80);--color-accent:oklch(71% 0.135 48);--color-accent-low:oklch(28% 0.0473 48);--color-accent-high:oklch(84% 0.0945 48);--color-on-accent:var(--color-bg);--color-focus:var(--color-accent);--color-flame:oklch(66% 0.17 60);--color-glow:#3529178c;--color-wax:oklch(62% 0.17 25);--color-spoiled:oklch(72% 0.15 25);--color-spoiled-low:oklch(27% 0.055 25);--color-on-wax:var(--color-bg);--color-cheddar:oklch(66% 0.15 55);--color-bleu:oklch(62% 0.115 245);--color-sage:oklch(64% 0.11 145);--color-lavender:oklch(62% 0.11 300);--color-board-wax:var(--color-wax);--color-accent-aged:oklch(71% 0.135 48);--color-rind:oklch(46% 0.09 48);--color-paper:oklch(97.7% 0.006 90);--color-warm-paper:oklch(94.9% 0.01 88);--color-card-dim:oklch(68% 0.02 80);--color-sl-black:var(--color-bg);--color-sl-white:oklch(90.5% 0.021 80);--color-sl-gray-1:oklch(88% 0.02 80);--color-sl-gray-2:oklch(80% 0.02 80);--color-sl-gray-3:oklch(66% 0.02 80);--color-sl-gray-4:var(--color-border-strong);--color-sl-gray-5:oklch(28% 0.012 80);--color-sl-gray-6:var(--color-surface);--color-sl-accent:oklch(71% 0.135 48);--color-sl-accent-low:var(--color-accent-low);--color-sl-accent-high:var(--color-accent-high);--radius-square:0;--radius-wheel:50%;--spacing-1:0.25rem;--spacing-2:0.5rem;--spacing-3:0.75rem;--spacing-4:1rem;--spacing-6:1.5rem;--spacing-8:2rem;--spacing-12:3rem;--spacing-16:4rem;--spacing-22:5.5rem;--spacing-focus-width:2px;--spacing-focus-offset:3px;--spacing-head-y:0.55rem;--spacing-row-y:0.85rem;--spacing-row-x:var(--spacing-4);--spacing-header-pad:1.1rem;--spacing-gutter:var(--spacing-6);--spacing-hero-gap:var(--spacing-12);--spacing-cellar-top:3.2rem;--spacing-footer-top:var(--spacing-16);--spacing-hero-top:var(--spacing-22);--spacing-row-name:11rem;--container-lede:34rem;--container-wrap:68rem;--breakpoint-narrow:30rem;--breakpoint-stage:56rem;--font-mono:'IBM Plex Mono', ui-monospace, monospace;--font-display:Fraunces, Georgia, serif;--font-weight-regular:400;--font-weight-display:560;--text-label:0.72rem;--text-tile-line:0.74rem;--text-footer:0.75rem;--text-eyebrow:0.78rem;--text-brand:0.82rem;--text-row:0.88rem;--text-lede:0.95rem;--text-tile:1.55rem;--text-hero-min:3.4rem;--text-hero:5.6rem;--text-site-title:var(--text-lede);--text-cover:6.5rem;--leading-display:0.95;--leading-tile:1.08;--leading-line:1.45;--leading-copy:1.7;--leading-block:1.6;--tracking-display:-0.045em;--tracking-tile:-0.03em;--tracking-brand:0.02em;--tracking-label:0.18em;--tracking-eyebrow:0.22em;--tracking-site-title:0.03em;--tracking-status:0.08em}
:root[data-doop-theme="hallouminate-light"],[data-doop-theme="hallouminate-light"]{--color-bg:oklch(97.8% 0.004 80);--color-surface:oklch(94.8% 0.007 80);--color-text:oklch(20% 0.008 50);--color-text-muted:oklch(53% 0.014 50);--color-border:oklch(90% 0.008 50);--color-border-strong:oklch(65% 0.014 50);--color-accent:oklch(51% 0.108 70);--color-accent-low:oklch(93% 0.03 70);--color-accent-high:oklch(46% 0.095 68);--color-on-accent:var(--color-bg);--color-focus:var(--color-accent);--color-flame:oklch(66% 0.17 60);--color-glow:#3a261b8c;--color-wax:oklch(50% 0.17 25);--color-spoiled:oklch(50% 0.17 25);--color-spoiled-low:oklch(95% 0.025 25);--color-on-wax:var(--color-bg);--color-cheddar:oklch(60% 0.15 55);--color-bleu:oklch(52% 0.11 245);--color-sage:oklch(55% 0.11 145);--color-lavender:oklch(52% 0.12 300);--color-board-wax:var(--color-wax);--color-accent-aged:oklch(79% 0.12 70);--color-rind:oklch(46% 0.095 68);--color-paper:oklch(97.8% 0.004 80);--color-warm-paper:oklch(94.8% 0.007 80);--color-card-dim:oklch(68% 0.02 50);--color-sl-black:var(--color-bg);--color-sl-white:oklch(20% 0.008 50);--color-sl-gray-1:oklch(28% 0.01 50);--color-sl-gray-2:oklch(40% 0.012 50);--color-sl-gray-3:oklch(53% 0.014 50);--color-sl-gray-4:var(--color-border-strong);--color-sl-gray-5:oklch(90% 0.008 50);--color-sl-gray-6:var(--color-surface);--color-sl-accent:oklch(51% 0.108 70);--color-sl-accent-low:var(--color-accent-low);--color-sl-accent-high:var(--color-accent-high);--radius-square:0;--radius-wheel:50%;--spacing-1:0.25rem;--spacing-2:0.5rem;--spacing-3:0.75rem;--spacing-4:1rem;--spacing-6:1.5rem;--spacing-8:2rem;--spacing-12:3rem;--spacing-16:4rem;--spacing-22:5.5rem;--spacing-focus-width:2px;--spacing-focus-offset:3px;--spacing-head-y:0.55rem;--spacing-row-y:0.85rem;--spacing-row-x:var(--spacing-4);--spacing-header-pad:1.1rem;--spacing-gutter:var(--spacing-6);--spacing-hero-gap:var(--spacing-12);--spacing-cellar-top:3.2rem;--spacing-footer-top:var(--spacing-16);--spacing-hero-top:var(--spacing-22);--spacing-row-name:11rem;--container-lede:34rem;--container-wrap:68rem;--breakpoint-narrow:30rem;--breakpoint-stage:56rem;--font-mono:'IBM Plex Mono', ui-monospace, monospace;--font-display:Fraunces, Georgia, serif;--font-weight-regular:400;--font-weight-display:560;--text-label:0.72rem;--text-tile-line:0.74rem;--text-footer:0.75rem;--text-eyebrow:0.78rem;--text-brand:0.82rem;--text-row:0.88rem;--text-lede:0.95rem;--text-tile:1.55rem;--text-hero-min:3.4rem;--text-hero:5.6rem;--text-site-title:var(--text-lede);--text-cover:6.5rem;--leading-display:0.95;--leading-tile:1.08;--leading-line:1.45;--leading-copy:1.7;--leading-block:1.6;--tracking-display:-0.045em;--tracking-tile:-0.03em;--tracking-brand:0.02em;--tracking-label:0.18em;--tracking-eyebrow:0.22em;--tracking-site-title:0.03em;--tracking-status:0.08em}
:root[data-doop-theme="sliced-bread-light"],[data-doop-theme="sliced-bread-light"]{--color-bg:oklch(97.7% 0.006 90);--color-surface:oklch(94.9% 0.01 88);--color-text:oklch(20% 0.008 80);--color-text-muted:oklch(53% 0.014 80);--color-border:oklch(90% 0.008 80);--color-border-strong:oklch(65% 0.014 80);--color-accent:oklch(51% 0.1215 48);--color-accent-low:oklch(93% 0.0338 48);--color-accent-high:oklch(46% 0.09 48);--color-on-accent:var(--color-bg);--color-focus:var(--color-accent);--color-flame:oklch(66% 0.17 60);--color-glow:#3529178c;--color-wax:oklch(50% 0.17 25);--color-spoiled:oklch(50% 0.17 25);--color-spoiled-low:oklch(95% 0.025 25);--color-on-wax:var(--color-bg);--color-cheddar:oklch(60% 0.15 55);--color-bleu:oklch(52% 0.11 245);--color-sage:oklch(55% 0.11 145);--color-lavender:oklch(52% 0.12 300);--color-board-wax:var(--color-wax);--color-accent-aged:oklch(71% 0.135 48);--color-rind:oklch(46% 0.09 48);--color-paper:oklch(97.7% 0.006 90);--color-warm-paper:oklch(94.9% 0.01 88);--color-card-dim:oklch(68% 0.02 80);--color-sl-black:var(--color-bg);--color-sl-white:oklch(20% 0.008 80);--color-sl-gray-1:oklch(28% 0.01 80);--color-sl-gray-2:oklch(40% 0.012 80);--color-sl-gray-3:oklch(53% 0.014 80);--color-sl-gray-4:var(--color-border-strong);--color-sl-gray-5:oklch(90% 0.008 80);--color-sl-gray-6:var(--color-surface);--color-sl-accent:oklch(51% 0.1215 48);--color-sl-accent-low:var(--color-accent-low);--color-sl-accent-high:var(--color-accent-high);--radius-square:0;--radius-wheel:50%;--spacing-1:0.25rem;--spacing-2:0.5rem;--spacing-3:0.75rem;--spacing-4:1rem;--spacing-6:1.5rem;--spacing-8:2rem;--spacing-12:3rem;--spacing-16:4rem;--spacing-22:5.5rem;--spacing-focus-width:2px;--spacing-focus-offset:3px;--spacing-head-y:0.55rem;--spacing-row-y:0.85rem;--spacing-row-x:var(--spacing-4);--spacing-header-pad:1.1rem;--spacing-gutter:var(--spacing-6);--spacing-hero-gap:var(--spacing-12);--spacing-cellar-top:3.2rem;--spacing-footer-top:var(--spacing-16);--spacing-hero-top:var(--spacing-22);--spacing-row-name:11rem;--container-lede:34rem;--container-wrap:68rem;--breakpoint-narrow:30rem;--breakpoint-stage:56rem;--font-mono:'IBM Plex Mono', ui-monospace, monospace;--font-display:Fraunces, Georgia, serif;--font-weight-regular:400;--font-weight-display:560;--text-label:0.72rem;--text-tile-line:0.74rem;--text-footer:0.75rem;--text-eyebrow:0.78rem;--text-brand:0.82rem;--text-row:0.88rem;--text-lede:0.95rem;--text-tile:1.55rem;--text-hero-min:3.4rem;--text-hero:5.6rem;--text-site-title:var(--text-lede);--text-cover:6.5rem;--leading-display:0.95;--leading-tile:1.08;--leading-line:1.45;--leading-copy:1.7;--leading-block:1.6;--tracking-display:-0.045em;--tracking-tile:-0.03em;--tracking-brand:0.02em;--tracking-label:0.18em;--tracking-eyebrow:0.22em;--tracking-site-title:0.03em;--tracking-status:0.08em}
```

## Style guides

### Cheese Lord design system

Cheese Lord is the shared visual contract for cheeselord.dev and its projects: easy-cheese, hallouminate and sliced-bread. It looks like a developer tool: dark fields, mono type, one accent. The cheese is in the words, the names, the wheel and the brand art. It is not in textures or surface materials. The rule: when you open a cheeselord site, you know it.

Source: claude.ai design system "Cheese Lord", synced from paulnsorensen/cheeselord-design at 9e8c80f (v0.5.0). The package is `@cheeselord/design`. cheeselord.dev vendors it in the site's `styles/vendor/`.

#### Flavors are themes

Each site is one **flavor**. A flavor has a stage (the field), a material (its ink and neutrals) and an edge (its one accent). Sites change only **colours, names and assets**. Type, layout and components stay the same.

| Doop theme | Field | Accent | Notes |
| --- | --- | --- | --- |
| default (portal) | cellar green | aged gold | cheeselord.dev. **Dark only.** This canvas uses the site's ember-yellow accent override (see the saved decision). |
| `easy-cheese-dark` / `-light` | espresso brown / milk white | caramel | Hero with full WONK. |
| `hallouminate-dark` / `-light` | neutral charcoal / brine white | ember | Hero with WONK 0 (`Hero wonk="off"`). Sear lines: 2px every 16px. |
| `sliced-bread-dark` / `-light` | dark rye / flour white | toasted crust | Slice hairlines: 1px every 88px. |

- Switch a frame or a subtree with `data-doop-theme="hallouminate-dark"` (or any theme above).
- Dark mode changes only the stage. It does not change the material or the edge. Light and dark must look like the same world.
- Do not write a colour that is not a token of this canvas.

#### Colour

**Use the plain layer for all new work.** It is correct in every theme.

- Page: `--color-bg`. Panels, hovered rows, terminal blocks: `--color-surface`.
- Text: `--color-text`. Secondary text: `--color-text-muted`.
- Decorative rules: `--color-border`. Control outlines: `--color-border-strong`.
- The accent: `--color-accent`. Text on an accent fill: `--color-on-accent`. Accent text on a tint: `--color-accent-high` on `--color-accent-low`.
- Focus ring: `var(--spacing-focus-width) solid var(--color-focus)` at `outline-offset: var(--spacing-focus-offset)`.

**One accent, one exception.**

- Each flavor has one accent. Links, the tinted hero word, `●`, focus, selection and wheel dots use it. Do not add a second accent.
- The exception is **gouda wax red**, `--color-wax`. It has two jobs only: the `spoiled` state (danger, errors, destructive actions) and slot 5 of the cheese board. Danger text is `--color-spoiled`, on `bg`, `surface` or `--color-spoiled-low`. Text on a wax fill is `--color-on-wax`.

**The cheese board** is a categorical palette for charts, project tags and identity marks: `--color-cheddar`, `--color-bleu`, `--color-sage`, `--color-lavender`, `--color-board-wax`.

- Use it in this order. Do not skip or change the order.
- Do not use it for interface parts: text, links, buttons, borders or backgrounds.
- Write chart labels in `text` or `text-muted`, not in the board colours.
- For more than five series, put the others in "other".

**Other layers.** `--color-sl-*` is the Starlight mapping: use it only for Starlight documentation pages. `--color-flame` and `--color-glow` are warmth only (glows), never a flat fill. `--color-rind` and `--color-accent-aged` are for the Cover art.

Every text pair has 4.5:1 contrast or more, in every theme. Control outlines and chart marks have 3:1 or more.

#### Type

- One font pair on every site. **IBM Plex Mono** (`--font-mono`) is the identity face: nav, header, eyebrows, labels, listings, portal body, footers. **Fraunces** (`--font-display`) is for the h1 only, one time on each page.
- Starlight documentation body text uses the system face.
- Hero: `--text-hero`, down to `--text-hero-min` on narrow screens. Weight `--font-weight-display` (560), line height `--leading-display` (0.95), tracking `--tracking-display` (−0.045em), `font-variation-settings: "SOFT" 0, "WONK" 1` (hallouminate: `"WONK" 0`). You can tint one word in `accent`. It stays upright.
- Eyebrow: `--text-eyebrow`, uppercase, `text-muted`, after an `accent` `●` (component **Eyebrow**). Section heads: `--text-label`, uppercase, `--tracking-label`.
- Lede: `--text-lede`, `text-muted`, no wider than `--container-lede`. Header: `--text-brand`. Rows: `--text-row`. Footer: `--text-footer`.
- Plex Mono ships at weight 400 only. To emphasise mono text, use the colour `accent`. Do not use bold.
- Self-host the WOFF2 files. Do not load fonts from Google at runtime. Keep the OFL licence files with the fonts.

#### Space and shape

- For new work, use the scale `--spacing-1` to `--spacing-22`. The shell tokens (`--container-wrap`, `--spacing-gutter`, `--spacing-hero-top`, `--spacing-hero-gap`, `--spacing-cellar-top`, `--spacing-footer-top`, `--spacing-header-pad`, `--spacing-row-y`, `--spacing-row-x`, `--spacing-head-y`, `--spacing-row-name`) are the exact values of the portal. Do not change them.
- Page width: `--container-wrap`, with `--spacing-gutter` or more on each side.
- Corners: `--radius-square` everywhere. Use hairlines, not rounded cards. Do not use shadows.
- `--radius-wheel` (50%) is for the wheel only.
- Breakpoints: one column at `--breakpoint-stage` (56rem) or less. `--breakpoint-narrow` (30rem) is the small-phone step.

#### The wheel and the brand art

- Each page has **one** hero artifact: the dot-matrix **Wheel** or the brand video. Do not use both.
- The wheel is a disc of round `accent` dots on a 7px grid, with eight holes in `bg` (the Swiss wheel). Below 8rem, use `Wheel size="small"`: three holes. Also: **WheelProgress** (filled dots = done steps, always with the count) and **WheelSpinner** (unknown duration, "aging…").
- Texture stays faint and regular: the portal's five star dots and the `glow` wash, hallouminate's sear lines, sliced-bread's slice lines. Do not use wax seals, ash lines, rind stamps or marble textures.

##### Brand asset: the Cheese Lord sacrifice

A Swiss wedge full of holes and runes, burning gold on a Norse rune circle, over a green-black field. It is monochrome gold on a background that matches `cellar`, so it sits in the portal without a frame.

- `cheese-lord-sacrifice.mp4`: 5 s loop, 624 × 624, H.264. The cheeselord.dev hero video. Autoplay, muted, looped, inline, with the poster. Under `prefers-reduced-motion`, show the poster instead.
- `cheese-lord-sacrifice-poster.jpg`: a 624 × 624 still (frame at 4.2 s). Use it for the reduced-motion fallback, social cards (`norse-cheese-lord`), 404 and about pages, and avatars at 128 px or larger.
- On this canvas: the site's own poster is https://doop.design/a/brDu--iZ5y.jpg. The design system's mp4 and poster files were not copied (see "Not synced").

Rules:
- It is the brand's **illustration**, not a logo mark. Use it at 128 px and up only. For small sizes use the 🧀 favicon or the `cheeselord.dev` wordmark in `--text-brand` type.
- Only on dark grounds (`bg` in a dark theme). It has a baked-in near-black background and no alpha: never place it on a light theme or a coloured block.
- One per page. It counts as that page's one hero artifact.
- Never recolour it, crop into the wedge, add text over it, or put a frame or shadow around it.

#### States

- The five states have a cheese word and a symbol. Always show both (component **Status**).
  - `fresh` ○: new. `aging` ◐: in progress. `ripe` ✓: done or ready. `spoiled` ✗: failed or dangerous. `moldy` ~: deprecated.
- Hover: rows change to `surface`; names and arrows change to `accent`.
- Selection: `accent` fill with `on-accent` text.
- Motion: short transitions (0.15 s) only. With `prefers-reduced-motion`, stop all animation and show the static state.

#### Components on this canvas

| Component | Use |
| --- | --- |
| Header | System header: `cheeselord.dev / <project>` breadcrumb, bracket nav. |
| Hero | Eyebrow, the one Fraunces h1, lede, one artifact slot. |
| Eyebrow | `●` + uppercase muted label. |
| Cellar, CellarRow | The project list: `~/cellar · N wheels`, name, plain description, arrow. |
| Wheel, WheelProgress, WheelSpinner | The hero artifact, step progress, waiting. |
| Terminal | Real CLI output: `$` muted, commands and ✓ accent, ✗ spoiled. |
| Status | The five states. |
| Aside | note, caution, spoiled callouts. |
| Button | primary (one per view), secondary, danger (✗, deletes data only). |
| Footer | System footer: one accent word, one 🧀, licence and repository link. |
| Cover | 960 × 320 social and repository card. |
| SiteHeader, Tile, SiteFooter | cheeselord.dev only (the shelf page). |

#### Voice

**Two registers.**

1. **Technical documentation** (install steps, reference, API, errors, READMEs): write in **ASD-STE100 Simplified Technical English**.
   - One topic in each sentence. Procedures: 20 words or fewer for each sentence. Descriptions: 25 words or fewer.
   - Instructions in the imperative: "Install the package." One instruction in each sentence.
   - Active voice. Approved words, with one meaning for each word.
   - No puns, cheese words or 🧀 in technical text. Product and command names (`/cheese`, `/cure`) stay as they are.
2. **Headings and small open-source marketing** (hero lines, taglines, repository descriptions, the footer, empty states): **minimal deadpan dairy** is permitted. One pun at most, then stop. Put the pun in the name and write the description plainly: "hallouminate: grounding CLI."

**For both registers:**

- **No em-dashes.** Use a colon, a comma, a full stop or ` · `.
- Names and interface text in lowercase. Full sentences in sentence case.
- Write as "I" for one person's work. Do not write "we".
- Canonical lines: "The cheese must flow." · "The cellar is open." · "Don't know what to do? Just *cheese* it." · "milk in, wheels out 🧀"

**Glossary.** One meaning for each word.

| Word | Meaning |
| --- | --- |
| cellar | the project list |
| wheel | one project |
| curds | messages, logs |
| aging | running, in progress |
| ripe | done, ready |
| spoiled | failed, error |
| moldy | deprecated |
| board | a group of related things (the cheese-board palette) |

**Where the puns stop.** No puns in error text, security notes, licence text, install commands or data-loss warnings. There, write what happened and what to do.

**Microcopy.**

- Empty list: "The cellar is empty."
- 404: "This wheel was never made." Then a link: "back to the cellar →"
- Loading: "aging…"
- Done: "✓ ripe"

#### Emoji

- 🧀 is the tab title and favicon on every site.
- The page body has **three emoji at most**, from this set only, and 🧀 **one time at most**. Each has one meaning:
  - 🧀 the brand, a sign-off (the footer; the last line of CLI output only when the page has no other 🧀)
  - 🫕 melting, in progress (a long run in CLI output)
  - 🥛 raw input (the first step in a pipeline diagram)
  - 🔪 slicing (sliced-bread only)
- Permitted in: the footer, empty states, CLI output, changelogs and release notes.
- Not permitted in: navigation, buttons, headings, list bullets, technical documentation or error text.

#### Social cards

Each flavor has one composition, sized in container units: `fresh-wheel` (easy-cheese), `signal-through-the-melt` (hallouminate), `since-sliced-bread` (sliced-bread), `norse-cheese-lord` (the portal). The poster still of the brand video is correct for `norse-cheese-lord`. Secondary text: `--color-card-dim`. Component **Cover** is the base layout.

#### Token names: source to Doop

| Source (design system / package) | Doop token |
| --- | --- |
| `bg`, `surface`, `text`, `text-muted`, `border`, `border-strong` | `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-border-strong` |
| `accent`, `accent-low`, `accent-high`, `on-accent`, `focus` | `--color-accent`, `--color-accent-low`, `--color-accent-high`, `--color-on-accent`, `--color-focus` |
| `wax`, `spoiled`, `spoiled-low`, `on-wax` | `--color-wax`, `--color-spoiled`, `--color-spoiled-low`, `--color-on-wax` |
| `cheddar`, `bleu`, `sage`, `lavender`, `board-wax` | `--color-cheddar` … `--color-board-wax` |
| portal `cellar`, `bone`, `dim`, `gold`, `hairline`, `glow` | `--color-bg`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-border`, `--color-glow` (default theme) |
| `cl-ink`, `cl-amber`, `cl-rind` | `--color-bg`, `--color-accent`, `--color-rind` |
| `card-dim` | `--color-card-dim` |
| `sl-color-black`, `-white`, `-gray-1` … `-gray-6`, `-accent`, `-accent-low`, `-accent-high` | `--color-sl-black`, `--color-sl-white`, `--color-sl-gray-1` … `--color-sl-gray-6`, `--color-sl-accent`, `--color-sl-accent-low`, `--color-sl-accent-high` |
| design system `space-1` … `space-22` (not the package's `--space-1` … `--space-9`, a different scale) | `--spacing-1` … `--spacing-22` |
| `wrap`, `lede-max` | `--container-wrap`, `--container-lede` |
| `gutter`, `hero-top`, `row-y`, `focus-width`, `focus-offset` | `--spacing-gutter`, `--spacing-hero-top`, `--spacing-row-y`, `--spacing-focus-width`, `--spacing-focus-offset` |
| `hero`, `hero-min`, `eyebrow`, `label`, `lede`, `brand`, `row`, `footer` | `--text-hero`, `--text-hero-min`, `--text-eyebrow`, `--text-label`, `--text-lede`, `--text-brand`, `--text-row`, `--text-footer` |
| `square`, `wheel` (radius) | `--radius-square`, `--radius-wheel` |
| `mono`, `display` | `--font-mono`, `--font-display` |

#### Not synced

- **Brand video files:** `cheese-lord-sacrifice.mp4` and its poster are stored as binary assets in the claude.ai design system. They could not be fetched, so they are not on this canvas. The site's own poster is uploaded instead.
- **Calculated colours:** the source calculates some colours with relative colour syntax, `light-dark()` and `calc()`. This canvas keeps the results as fixed values. The portal's star-dot gradients are not tokens.
- **Astro components:** `Header.astro` and `Brand.astro` are Astro. The Doop components copy their markup.
- **Package differences (v0.6.0):** the package ships its own layer in `styles/semantic.css` and `styles/components.css`. Its spacing scale (`--space-1` … `--space-9`, 4px to 88px), radii (`--radius-sm`, `--radius-md`, `--radius-lg`), `--shadow-float` and classes (`cl-btn`, `cl-term`) differ from this canvas, which keeps square corners and no shadows. The package wheel in `styles/cheeselord.css` has three holes; this canvas's Wheel has eight. These differences are open decisions: reconcile the canvas and the package before a site uses either side.
- **Not in the package:** the plain layer, `wax` and the `spoiled` tokens, the cheese board, the states, the emoji and voice rules, and the Status, Aside and WheelProgress/WheelSpinner components. They are additions of the design system. The package's `AGENTS.md` must change before sites use them.
