# `validateFlavor` accepts a narrow color grammar and checks no contrast

`validateFlavor()` in `src/index.ts` checks the colors of a flavor definition. It uses a small fixed grammar. It rejects some legal CSS colors. It never checks contrast. Read this page before you author a flavor definition or widen the grammar.

## What the grammar accepts

Each accent and surface value must match one of two shapes:

- A six-digit hex color, such as `#ffe4ae`. Shorthand hex and `rgb()` fail.
- An `oklch()` color with exactly one space between channels. Lightness is a percent of one or two integer digits with an optional fraction, or exactly `100%`; `100.0%` fails. Chroma is `0` or starts with `0.`. Hue is one to three integer digits with an optional fraction.

These legal colors fail the check:

- A color with an alpha channel, such as `oklch(55% 0.15 45 / 50%)`.
- A hue with a unit, such as `45deg`.
- A chroma of `1` or more.
- A lightness of `100` with a fraction, such as `oklch(100.0% 0 0)`.
- Two or more spaces between channels, such as `oklch(50%  0.1 45)`.

The check also rejects the comma-separated form, such as `oklch(55.7%, 0.153, 45)`. That form is not valid CSS, because `oklch()` has no comma syntax. `test/contracts.test.mjs` pins this rejection on purpose.

The error text is the same for all of them: `must be a six-digit hex or oklch() color`. The text does not say which part failed.

## Two parsers, two grammars

`scripts/check.mjs` has its own color resolver. See [[contrast-checker-oklch-syntax]]. That resolver reads the stylesheets and understands `light-dark()`, `var()`, and relative `oklch(from ...)`. It rejects hex and `rgb()`. The `validateFlavor` grammar accepts hex and rejects relative color syntax. The two grammars overlap only on the literal `oklch(l c h)` shape.

A value that passes one parser can fail the other. Do not assume that a flavor which validates will also pass `npm run check`.

## What the validator does not check

- **Contrast.** `core.minimumContrast` (4.5) is enforced only by `scripts/check.mjs`, on the stylesheets. `validateFlavor` does not read it.
- **Name and composition.** The validator never reads `name` or `socialCard`. See [[flavor-set-layers]].
- **Value ranges.** The pattern allows at most three integer digits for the hue, but it does not enforce a 360-degree maximum. `oklch(50% 0.1 999)` passes, and `oklch(50% 0.1 1000)` fails.

## Open follow-up

Issue #13 proposes a real color parser, or a shared one that reuses the contrast math in `scripts/check.mjs`. No code does this yet. If you widen the grammar, add a test for each new shape in `test/contracts.test.mjs`. Keep one parser for both consumers, so the two grammars stop drifting.

Grounded in: `src/index.ts` (`hexColor`, `oklchColor`, `isColor`, `validateFlavor`), `scripts/check.mjs`, `test/contracts.test.mjs`, issue #13.
