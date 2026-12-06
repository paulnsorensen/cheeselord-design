# Cheeselord Design

`@cheeselord/design` is the shared visual contract for easy-cheese, hallouminate, sliced-bread-architecture, and cheeselord.dev.

## Starlight

Install the package and register its plugin in the existing Starlight integration:

```js
import { cheeselordTheme } from "@cheeselord/design/starlight";

starlight({
  plugins: [cheeselordTheme({ flavor: "hallouminate" })],
});
```

The plugin also adds the 🧀 favicon to every docs site as an inline SVG data URI, so a site needs no `public/favicon.svg`. Plain HTML pages import the same string as `cheeseFavicon` from the package root.

Use a site-local bridge for documented Starlight component override paths. The bridge imports `@cheeselord/design/components/Header.astro` and forwards `Astro.props`, the default slot, and named slots. `Header.astro` renders the brand as the breadcrumb homelink `cheeselord.dev / <project>` (see the invariants in AGENTS.md) — pass `project`, and `projectHref` if the project segment shouldn't link to `/`. For Starlight sites, bridge `components/Brand.astro` into a `SiteTitle` override instead so the breadcrumb sits inside Starlight's own header chrome (pass `projectHref={import.meta.env.BASE_URL}` when the site has a base path).

## Portal pages (non-Starlight)

A plain Astro or HTML page takes the portal shell from `cheeselord.css` and its colours from a flavor sheet:

```js
import "@cheeselord/design/styles/cheeselord.css";
import "@cheeselord/design/styles/flavors/easy-cheese.css";
```

The shell's own cellar green is a flavor like any other: `cheeselord.css` imports `styles/flavors/cheeselord.css` into a CSS cascade layer, and because unlayered declarations outrank layered ones, a flavor sheet the page adds wins in either import order — the page re-maps nothing, and `cheeselord.css` alone still renders cellar green. `styles/flavors/*.css` is the single producer of the `--cl-*` tokens; the Starlight themes import the same files, so a released token change moves docs pages, portal pages, and social cards together.

Three tokens exist so a page never has to restate a shorthand:

- `--glow` is the ceiling wash inside the `body` background's seven layers. It defaults to the field's own hue (`oklch(from var(--cellar) 29% 0.035 h / 55%)`), so a flavored page arrives retinted; override the one token to tune it instead of repeating every layer. The Starlight themes declare their own `--glow` the same way, suppressed to `transparent` in light mode.
- `--mono` names the identity face once, in `styles/fonts.css`. Every stylesheet here reads it and Starlight's `--sl-font-mono` is set from it, so a face swap is a one-token edit.
- `--cl-bone` and `--cl-dim` are the neutral ramp. Both take their hue from `--cl-ink`, so the text reads as the same material as the field rather than a grey imported into it; the portal's `--bone`/`--dim`, the social card's `--card-bone`/`--card-dim`, and every step of Starlight's `--sl-color-white`/`--sl-color-gray-*` ramp are derived from them. Retinting `--cl-ink` moves all three surfaces at once.

## Components

Generic UI that two or more surfaces would otherwise hand-roll comes from `components.css` and takes its colours from a flavor sheet:

```js
import "@cheeselord/design/styles/components.css";
import "@cheeselord/design/styles/flavors/easy-cheese.css";
```

The classes are `.cl-btn` (with `--fill`, `--sm`, and a disabled state), `.cl-nav`, `.cl-eyebrow`, `.cl-term` with `.cl-term-dots`, `.cl-code`, `.cl-chip`, `.cl-steps`, and `.cl-table-wrap` with `.cl-table`. The sheet also sets the `:focus-visible` ring and `::selection` to the flavor's accent.

`components.css` imports `semantic.css`, which derives unprefixed tokens (`--field`, `--panel`, `--text`, `--accent`, spacing, radius) from the `--cl-*` primitives with `light-dark()`. Text has three tiers:

- `--text` for primary copy, headings, and values;
- `--text-soft` for reading copy that sits below primary text, such as step descriptions and terminal output;
- `--text-dim` for labels, captions, and metadata.

The semantic sheet sets no `color-scheme`. The page or theme owns it: a portal page is dark, a Starlight page follows the theme toggle. Every uppercase label tracks its capitals with the one `--tracking-caps` token from `fonts.css`.

A class enters this sheet only when two or more surfaces duplicate it. A piece that one app alone uses stays in that app.

## Social cards

`generateSocialCard({ flavor, title, description, dimensions })` returns the card HTML plus an `assets` list of every file it needs, mirroring `generatePortal`. The HTML links the flavor primitives first, then `styles/social-card.css`, whose four compositions map one per flavor: `fresh-wheel` (easy-cheese, the wheel stage right), `signal-through-the-melt` (hallouminate, sear lines, no wonk), `since-sliced-bread` (sliced-bread, slice hairlines on a wide rhythm), and `norse-cheese-lord` (cheeselord, centered on the constellation field). Type is sized in container units, so any requested dimensions keep the proportions. Place the HTML next to the copied assets (the `dist/styles/` layout), screenshot at `width`×`height`, and hand the resulting URL to `generatePortal({ ogImage })` for the matching `og:image` tag.

## Guarantees

`npm run check` enforces the style contracts mechanically, and CI runs it on every pull request and every push to `main` as well as before publish:

- no runtime Google Fonts in any stylesheet or component;
- visible `:focus-visible` in each theme and the portal shell, and reduced-motion behavior in every sheet that renders a page;
- no colored literal (chroma above 0.025) outside `styles/flavors/`, so a value cannot stop tracking its flavor — write it as `oklch(from var(--cl-…) …)` instead;
- `core.version` equal to the package version;
- for every flavor, in both modes, the text and accent token pairs holding `core.minimumContrast` (4.5:1) — including linked code chips, which paint `--sl-color-accent-high` on `--sl-color-accent-low` rather than on the field;
- for every flavor, in both modes (`cheeselord` dark only), the semantic layer holding 4.5:1 for `--text`, `--text-soft`, `--text-dim`, and `--accent` on `--field`, `--panel`, and `--field-sunk`, for `--on-accent` on both accent fills, and for `--accent-high` and `--text` on `--accent-low`, with the `--edge` control border holding the 3:1 non-text floor on the same three surfaces;
- `components.css` held to the same focus, reduced-motion, and no-colored-literal rules as the themes.

Set `CONTRAST_VERBOSE=1` to print the computed ratios.

`npm test` adds the component contracts: `semantic.css` derives every colour token from a `--cl-*` primitive, `components.css` reads only semantic tokens, names the mono face through `--mono`, and asks for no weight but the shipped 400, and every uppercase label reads `--tracking-caps`.

## Releases

`npm run build` emits `dist/release-manifest.json`. Its version, source commit, input hashes, and output hashes must agree with the matching GitHub release assets. The package publishes publicly; the release workflow must use npm 2FA or trusted publishing.

Publishing is automated by `.github/workflows/publish.yml` via npm OIDC trusted publishing: cut a GitHub release tagged `v<version>` (matching `package.json`, enforced by the workflow) and the job tests and publishes with provenance — no token or OTP in CI. One-time prerequisite: on npmjs.com, add a trusted publisher to the package (GitHub Actions · `paulnsorensen/cheeselord-design` · workflow `publish.yml`).

Set `SOURCE_COMMIT=<40-hex-sha>` to pin the manifest's `sourceCommit` explicitly (an invalid value throws); without it, the build reads `git rev-parse HEAD` and falls back to a `0`-filled sentinel commit when no `.git` directory is present (GitHub "Download ZIP", vendored source, `COPY . .` Docker builds).

Fonts are shipped as pinned WOFF2 files under `assets/fonts/`. No style requests a runtime Google Fonts asset.

## Installing from git

Installing this package directly from a git URL (rather than the npm registry) requires npm lifecycle scripts (`prepare`) to build `dist/` and `assets/fonts/`. `npm install --ignore-scripts` (or pnpm's script-skipping default) against a git dependency leaves the package empty and `import("@cheeselord/design")` unresolvable. Install from the registry, or allow lifecycle scripts to run, when depending on a git ref.
