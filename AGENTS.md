# Agent guidance for @cheeselord/design

## Local verification

- Run only tests that exercise the changed code. For a bug fix, show the focused test failing before the fix and passing afterward.
- Skip local checks for prose-only changes.
- Leave the full suite and repository-wide checks (`npm test`, `npm run check`, and `npm run pack:check`) to CI. Run them locally only when the user explicitly asks.
- Always let mandatory Git hooks run.

## Design direction: dev-tool aesthetic, cheese in the copy

The visual language for every cheeselord surface follows the modern developer-tool school (reference set: getfresh.dev, zed.dev, superplane.com, agent-memory.dev, tuicr.dev, graphify.com):

- Dark-first, near-black fields; light mode is the same world with the stage flipped to near-white.
- Type-led heroes. Fraunces appears exactly once per page (the h1, full WONK on cheeselord/easy-cheese), with at most one word tinted in the accent. Everything else is quiet.
- IBM Plex Mono is the identity type: nav, eyebrows, labels, listings, footers.
- **Exactly one accent color per flavor** (easy-cheese/portal: gold; hallouminate: ember). No accent families.
- One engineered hero artifact per page at most (the dot-matrix wheel). Texture stays systematic and faint (constellation dots, sear lines) — never literal or organic.
- The cheese lives in copy, naming, and the wheel — **not** in surface materials. Wax seals, ash lines, rind stamps, and paste/marble staging were tried and rejected; do not reintroduce metaphor-as-decoration.

## Brand invariants (Paul, 2026-08-01): "if you visit a cheeselord site, you should know it"

The homepage (cheeselord.dev, repo paulnsorensen.github.io) is the source of truth for these. Per-site variation is limited to **colors, names, and assets** — nothing else.

1. **One font pair everywhere.** IBM Plex Mono as identity type + Fraunces for the single serif moment per page, on every site. No per-site font choices.
2. **🧀 in the tab, plus at most one in-page accent use per site.** Every site keeps the 🧀 title/favicon identity; the page body may use 🧀 exactly once, tastefully (e.g. in the footer wit). Never as repeated decoration.
3. **Header brand is a homelink.** Every site's mono header reads breadcrumb-style — `cheeselord.dev / <project>` — with the `cheeselord.dev` part linking back to the portal. Always top-left.
4. **Package-driven components.** Header, footer, hero shell, and listing come from `@cheeselord/design` and are byte-identical across sites. Invariants are enforced mechanically, not by convention.

## Hard requirement: light and dark are the same material world

Every flavor is a stage (the field), a material (its identity), and an edge (its single accent). **Dark mode flips only the stage — never the material or the edge.** The two modes must read as the same world in different light, not as two unrelated themes. A mode that falls back to a generic light or dark palette is a defect, even if every contrast check passes.

For any change to `styles/`:

- Derive paired values from the flavor's own primitives (relative color syntax / `light-dark()`), so coherence holds by construction.
- Verify both modes in a real browser before claiming done — screenshot light and dark side by side. Text and accents must hold the core 4.5:1 contrast floor in both.
- `cheeselord` (the portal) is dark-only by design and exempt from pairing, not from the material logic.

<!-- doop:start -->
## Doop

Designs for this project live on a Doop canvas (`.doop/config.json`). Work on them with the
`doop` CLI: run `doop guide` once and follow it, then `doop pull`, edit the HTML files,
`doop push`, and check with `doop screenshot <file>`. `doop wait` blocks until a person leaves
feedback. `doop help` lists every command.
<!-- doop:end -->

`doop init` owns the block above. In this repository:

- Run the CLI pinned: `npx -y @doop-design/cli@0.15.0 <command>`.
- A non-interactive shell cannot use the browser sign-in. Make an agent key at doop.design (Settings → Agent keys), then run `doop login --key <key>`. Never commit the key.
- After a canvas change to tokens or the `cheese-lord` style guide, make `DESIGN.md` again with the commands in its header.
- Run `node scripts/doop-inspect.mjs` after a canvas change. It must report no open problems. CI (`doop-inspect.yml`) runs it with the `DOOP_API_KEY` secret, and also once a week. A deliberate problem goes in `scripts/doop-inspect-allow.json` with a reason.
- This canvas ("cheeselord-design", https://doop.design/c/TSbicD5Eao) holds the system: tokens, themes, system components, the `cheese-lord` guide and the showcase frames. The cheeselord.dev canvas (https://doop.design/c/r-1f-GdP24) keeps only its site-native SiteHeader, Tile and SiteFooter. It copies a system component with `import_component` and updates it with `sync_component`; it does not redraw it.
- Doop workspace libraries (`publish_library`) need the Team plan. These canvases are personal, so they share components by import instead.
