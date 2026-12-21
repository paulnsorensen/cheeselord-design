# The design system has its own Doop canvas, mirrored into `designs/`

The Cheese Lord design system lives on a Doop canvas named "cheeselord-design" (id `TSbicD5Eao`,
https://doop.design/c/TSbicD5Eao). This repository holds a file copy of that canvas and checks its
frames in CI. The published package does not read the copy: `styles/` stays the package's source.

## What the canvas holds

The canvas is the system's design home. Site canvases import from it.

- All 93 design tokens, six named flavor themes (easy-cheese, hallouminate and sliced-bread, each
  dark and light) and the default portal theme.
- 16 system components: Button, Aside, Wheel, WheelProgress, WheelSpinner, Terminal, Header,
  Footer, CellarRow, Cellar, Hero, Cover, Eyebrow, Status, SectionHead, FlavorBand.
- The `cheese-lord` style guide.
- Two showcase frames on the page "Design system": "Components · portal flavor" and
  "Flavors · all 7 themes".

The cheeselord.dev canvas (`r-1f-GdP24`) keeps only its site-native SiteHeader, Tile and
SiteFooter. It copies a system component with `import_component` and updates it with
`sync_component`. Doop workspace libraries (`publish_library`) need the Team plan, and both
canvases are personal, so import is the only sharing route.

## How the repository links to the canvas

The repository link is the committed file `.doop/config.json`, written by `doop link TSbicD5Eao`.
Everyone who works here uses the same canvas. `.doop/.gitignore` keeps the CLI's local state
(`state.json`, `shots/`, `expanded/`) out of Git.

`doop pull --all` writes the copy:

- `designs/*.html`: the two showcase frames.
- `designs/components/<name>.{html,css,json}`: 16 components, 48 files.

`doop init` added the Doop block to `AGENTS.md` between `<!-- doop:start -->` and
`<!-- doop:end -->`. It wrote no Claude skill, because the repository has no `.claude/` folder.
The repo-specific notes sit under that block, outside the markers, so `doop init` can rewrite
the block without losing them.

Run the CLI pinned: `npx -y @doop-design/cli@0.15.0`. A non-interactive shell cannot use the
browser sign-in, so sign in with an agent key (`doop login --key <key>`).

## Why DESIGN.md is assembled, not downloaded

Doop's docs say to save the canvas's `styleguide.md` as `DESIGN.md`. That endpoint returns 401 to
agent keys (Doop issue UkMo1OrfkWmC). `DESIGN.md` is therefore built from three CLI outputs, in
the same layout as the site repository's DESIGN.md:

1. `doop tokens pull --format markdown` under "Tokens".
2. `doop tokens pull --format css` under "Tokens as CSS".
3. `doop call get_guidelines canvas_id=TSbicD5Eao name=cheese-lord agent_name=Claude` under
   "Style guides", with its headings moved down two levels.

The header of `DESIGN.md` lists the commands. Do not edit the file by hand: change the canvas,
then make the file again.

## How CI checks the canvas

`.github/workflows/doop-inspect.yml` runs `node scripts/doop-inspect.mjs` on pull requests, on
pushes to main, every Monday, and on demand. The script lists the canvas frames with
`doop frames`, runs `doop inspect <frame id> --json` on each, and fails on any problem that
`scripts/doop-inspect-allow.json` does not list. It inspects by frame id, so CI needs no pull. It
does need the committed `.doop/config.json`, so it runs from the repository root.

The script also fails when the CLI reports an error (it prints the CLI's `error` and `hint`), when
the canvas has no frames, and when a reply has no `problems` list. Those cases would otherwise pass
without inspecting anything.

The script exists because `doop inspect --fail-on-problems` cannot skip a deliberate problem. This
canvas has none: on 2026-12-20 all 18 frames (16 component main frames and 2 showcase frames)
reported 0 problems, so the allowlist is `[]`. A new allowlist entry needs a `reason`.

The job reads the `DOOP_API_KEY` Actions secret in the inspect step only, and stops after 10
minutes. Runs without the secret (pull requests from forks) skip with a notice instead of failing.
The canvas changes outside Git, so the weekly run catches drift that no pull request triggers.

## Verification on 2026-12-20

- `doop diff` reported "no differences from the canvas" for both frame files.
- `node scripts/doop-inspect.mjs` exited 0 on this canvas.
- The same script, run from a scratch folder linked to the cheeselord.dev canvas, exited 1 on
  that canvas's unlisted 358×16px headline overlap. That run proves the failure path.

Grounded in: `.doop/config.json`, `scripts/doop-inspect.mjs`, `scripts/doop-inspect-allow.json`,
`.github/workflows/doop-inspect.yml`, `DESIGN.md`, `AGENTS.md`, and the site repository's
`.hallouminate/wiki/design/doop-canvas.md`.

_Source: doop CLI 0.15.0 runs on 2026-12-20 · Updated: 2026-12-20 · Supersedes: none_
