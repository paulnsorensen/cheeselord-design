import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { core, validateFlavor } from "../dist/index.js";
import { generatePortal } from "../dist/portal.js";
import { generateSocialCard } from "../dist/social-card.js";

test("accepts a declared fresh-wheel flavor", () => {
  const report = validateFlavor(core, {
    name: "easy-cheese",
    accents: { accent: "#bd6d12", accentMuted: "#ffe4ae", accentStrong: "#763909" },
    surfaces: { paper: "#fff8e7", ink: "#2a1909" },
    socialCard: { composition: "workshop" },
  });
  assert.deepEqual(report, { valid: true, errors: [] });
});

test("accepts oklch() flavor colors and rejects malformed ones", () => {
  const valid = validateFlavor(core, {
    name: "hallouminate",
    accents: { accent: "oklch(55.7% 0.153 45)", accentMuted: "oklch(92.3% 0.052 69)", accentStrong: "oklch(37.8% 0.108 41)" },
    surfaces: { paper: "oklch(98.2% 0.014 74)", ink: "oklch(21.8% 0.029 49)" },
    socialCard: { composition: "signal" },
  });
  assert.deepEqual(valid, { valid: true, errors: [] });

  const invalid = validateFlavor(core, {
    name: "hallouminate",
    accents: { accent: "oklch(55.7%, 0.153, 45)", accentMuted: "#ffe4ae", accentStrong: "#763909" },
    socialCard: { composition: "signal" },
  });
  assert.ok(invalid.errors.includes("accent accent must be a six-digit hex or oklch() color"));
});

test("rejects unknown and locked flavor overrides", () => {
  const report = validateFlavor(core, {
    name: "cheeselord",
    accents: { accent: "#c9962e", accentMuted: "#0d1612", accentStrong: "#f0e2c3", forbidden: "#ffffff" },
    surfaces: { focus: "#ffffff" },
    socialCard: { composition: "monument" },
  });
  assert.deepEqual(report.errors, ["unknown accent token: forbidden", "locked core token override: focus", "undeclared surface override: focus"]);
});

test("generates a dark portal with keyboard-navigable project links and the wheel", () => {
  const portal = generatePortal({
    projects: [{ href: "https://example.test/hallouminate", label: "hallouminate", description: "Grounded knowledge." }],
    version: "0.1.0",
  });
  assert.match(portal.html, /color-scheme" content="dark"/);
  assert.match(portal.html, /href="https:\/\/example.test\/hallouminate"/);
  assert.match(portal.html, /~\/cellar · 1 wheel</);
  assert.match(portal.html, /The cellar is open · v0\.1\.0/);
  assert.match(portal.html, /class="wheel" role="img"/);
});

test("portal enforces the brand invariants: brand is a homelink, tab is 🧀", () => {
  const portal = generatePortal({ projects: [] });
  assert.match(portal.html, /<a class="brand" href="\/">cheeselord<b>\.dev<\/b><\/a>/);
  assert.match(portal.html, /<title>🧀<\/title>/);
  assert.match(portal.html, /<link rel="icon" href="data:image\/svg\+xml,[^"]*%F0%9F%A7%80[^"]*">/, "the 🧀 favicon is part of the tab identity");
});

test("portal head carries a description and OpenGraph identity, og:image only when given", () => {
  const portal = generatePortal({ projects: [] });
  assert.match(portal.html, /<meta name="description" content="[^"]+">/);
  assert.match(portal.html, /<meta property="og:type" content="website">/);
  assert.match(portal.html, /<meta property="og:title" content="cheeselord\.dev">/);
  assert.match(portal.html, /<meta property="og:description" content="[^"]+">/);
  assert.doesNotMatch(portal.html, /og:image/);

  const shared = generatePortal({ projects: [], description: 'A "cellar" of projects', ogImage: "https://cheeselord.dev/og.png" });
  assert.match(shared.html, /<meta name="description" content="A &quot;cellar&quot; of projects">/);
  assert.match(shared.html, /<meta property="og:image" content="https:\/\/cheeselord\.dev\/og\.png">/);
  assert.match(shared.html, /<meta name="twitter:card" content="summary_large_image">/);
});

test("core contract version tracks the package release", async () => {
  const packageJson = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(core.version, packageJson.version);
});

test("Brand component renders the breadcrumb homelink cheeselord.dev / <project>", async () => {
  const brand = await readFile(new URL("../components/Brand.astro", import.meta.url), "utf8");
  assert.match(brand, /href="https:\/\/cheeselord\.dev\/"/);
  assert.match(brand, /cheeselord<b>\.dev<\/b>/);
  assert.match(brand, /\{project\}/);
  const header = await readFile(new URL("../components/Header.astro", import.meta.url), "utf8");
  assert.match(header, /import Brand from "\.\/Brand\.astro"/);
});

test("flavor stylesheets carry the shared header styling", async () => {
  const easyCheese = await readFile(new URL("../dist/styles/easy-cheese.css", import.meta.url), "utf8");
  assert.match(easyCheese, /@import "\.\/header\.css";/);
  const hallouminate = await readFile(new URL("../dist/styles/hallouminate.css", import.meta.url), "utf8");
  assert.match(hallouminate, /@import "\.\/easy-cheese\.css";/);
});

const styles = (name) => readFile(new URL(`../dist/styles/${name}`, import.meta.url), "utf8");

test("the flavor shell exports primitives a non-Starlight page can consume standalone", async () => {
  const flavor = await styles("flavors/easy-cheese.css");
  for (const token of ["--cl-paper", "--cl-warm-paper", "--cl-ink", "--cl-panel", "--cl-amber", "--cl-rind", "--cl-bone", "--cl-dim"]) {
    assert.match(flavor, new RegExp(`@property ${token} `), `flavors/easy-cheese.css must register ${token}`);
    assert.match(flavor, new RegExp(`^  ${token}: `, "m"), `flavors/easy-cheese.css must define ${token}`);
  }
  assert.doesNotMatch(flavor, /--sl-/, "the flavor shell must not depend on Starlight's token surface");

  const amber = (stylesheet) => stylesheet.match(/--cl-amber: ([^;]+);/)[1];
  for (const name of ["hallouminate", "cheeselord"]) {
    const overriding = await styles(`flavors/${name}.css`);
    assert.match(overriding, /@import "\.\/easy-cheese\.css";/);
    assert.notEqual(amber(overriding), amber(flavor), `${name} must override the accent it inherits`);
  }
});

test("flavor primitives have a single producer the Starlight themes import", async () => {
  const easyCheese = await styles("easy-cheese.css");
  assert.match(easyCheese, /@import "\.\/flavors\/easy-cheese\.css";/);
  assert.doesNotMatch(easyCheese, /--cl-ink:/, "primitives belong to flavors/easy-cheese.css, not the Starlight theme");

  const hallouminate = await styles("hallouminate.css");
  assert.match(hallouminate, /@import "\.\/flavors\/hallouminate\.css";/);
  assert.doesNotMatch(hallouminate, /--cl-ink:/);
});

test("the portal shell takes its field, panel, and accent from the flavor tokens", async () => {
  const portal = await styles("cheeselord.css");
  assert.match(
    portal,
    /@import "\.\/flavors\/cheeselord\.css" layer\(flavor\);/,
    "the portal's own cellar green is a flavor sheet, imported into a layer so an unlayered flavor import wins in either order",
  );
  assert.match(portal, /--cellar: var\(--cl-ink\);/, "the field must read --cl-ink");
  assert.match(portal, /--panel: var\(--cl-panel\);/);
  assert.match(portal, /--gold: var\(--cl-amber\);/);
  assert.doesNotMatch(portal, /--cl-ink:/, "primitives belong to flavors/cheeselord.css, not the shell");
});

test("the portal glow is one overridable token, not a seven-layer background restatement", async () => {
  const portal = await styles("cheeselord.css");
  assert.match(portal, /@property --glow /);
  assert.match(portal, /at 50% -10%, var\(--glow\), transparent\)/);
});

test("the docs glow is a token derived from the flavor, not a frozen hue", async () => {
  const docs = await styles("easy-cheese.css");
  assert.match(docs, /--glow: oklch\(from var\(--cl-ink\) 29% 0\.035 h \/ 55%\);/);
  assert.match(docs, /at 50% -10%, light-dark\(transparent, var\(--glow\)\)/);
});

test("the neutral ramp is derived from the flavor, not restated per surface", async () => {
  const bone = /--cl-bone: oklch\(from var\(--cl-ink\) 91% 0\.021 h\);/;
  assert.match(await styles("flavors/easy-cheese.css"), bone, "bone must take the flavor's own hue");

  // The three surfaces that used to carry their own bone/dim literals.
  assert.match(await styles("cheeselord.css"), /--bone: var\(--cl-bone\);\n\s*--dim: var\(--cl-dim\);/);
  assert.match(await styles("social-card.css"), /--card-bone: var\(--cl-bone\);/);
  assert.match(await styles("social-card.css"), /--card-dim: oklch\(from var\(--cl-dim\) 68% c h\);/);

  // Every step of the Starlight ramp reads a primitive; none names a hue of its own.
  const docs = await styles("easy-cheese.css");
  for (const token of ["--sl-color-white", "--sl-color-gray-1", "--sl-color-gray-2", "--sl-color-gray-3", "--sl-color-gray-4", "--sl-color-gray-5"]) {
    const declaration = docs.match(new RegExp(`${token}: ([^;]+);`))[1];
    assert.match(declaration, /^light-dark\(oklch\(from var\(--cl-ink\).+oklch\(from var\(--cl-bone\).+\)$/, `${token} must derive both halves from a primitive`);
  }
});

test("no colored literal survives outside the flavor sheets that produce them", async () => {
  for (const name of ["cheeselord.css", "easy-cheese.css", "hallouminate.css", "social-card.css", "header.css"]) {
    for (const [literal, channels] of (await styles(name)).matchAll(/oklch\(([^()]*)\)/g)) {
      if (channels.startsWith("from ")) continue;
      const chroma = Number(channels.split(" ")[1]);
      assert.ok(chroma <= 0.025, `${name}: ${literal} is a colored literal — derive it from a --cl-* primitive`);
    }
  }
});

test("the focus ring is the flavor's one accent, with no second color declared for it", async () => {
  assert.match(await styles("cheeselord.css"), /:focus-visible \{ outline: 2px solid var\(--gold\);/);
  assert.match(await styles("easy-cheese.css"), /:focus-visible \{ outline: 2px solid var\(--sl-color-accent\);/);
  for (const name of ["flavors/easy-cheese.css", "flavors/hallouminate.css", "flavors/cheeselord.css"]) {
    assert.doesNotMatch(await styles(name), /--cl-focus/, `${name} must not declare a focus color no rule consumes`);
  }
});

test("every stylesheet names the mono face through --mono", async () => {
  assert.match(await styles("fonts.css"), /--mono: "IBM Plex Mono", ui-monospace, monospace;/);
  assert.match(await styles("cheeselord.css"), /font-family: var\(--mono\);/);

  for (const name of ["cheeselord.css", "easy-cheese.css", "hallouminate.css", "header.css", "social-card.css", "flavors/easy-cheese.css", "flavors/hallouminate.css", "flavors/cheeselord.css"]) {
    assert.doesNotMatch(await styles(name), /IBM Plex Mono/, `${name} must read --mono instead of restating the mono stack`);
  }
});

const SEMANTIC_COLORS = ["--field", "--field-sunk", "--panel", "--text", "--text-soft", "--text-dim", "--text-disabled", "--hairline", "--edge", "--accent", "--accent-hover", "--accent-wash", "--accent-low", "--accent-high", "--on-accent"];

function lightDarkHalves(value) {
  const inner = value.match(/^light-dark\((.+)\)$/)?.[1];
  if (!inner) return [];
  let depth = 0;
  for (const [index, character] of [...inner].entries()) {
    if (character === "(") depth += 1;
    if (character === ")") depth -= 1;
    if (character === "," && depth === 0) return [inner.slice(0, index).trim(), inner.slice(index + 1).trim()];
  }
  return [];
}

test("the semantic sheet derives every colour token from a --cl-* primitive, in both modes", async () => {
  const semantic = await styles("semantic.css");
  assert.match(semantic, /^(\/\*[\s\S]*?\*\/\n)?@import "\.\/fonts\.css";/, "the semantic sheet must start by importing the fonts");
  assert.doesNotMatch(semantic, /color-scheme:/, "the page or theme owns color-scheme, not the semantic sheet");
  assert.doesNotMatch(semantic, /#[0-9a-fA-F]{3,8}\b/);
  for (const token of SEMANTIC_COLORS) {
    const value = semantic.match(new RegExp(`^  ${token}: ([^;]+);`, "m"))?.[1];
    assert.ok(value, `semantic.css must define ${token}`);
    const halves = lightDarkHalves(value);
    assert.equal(halves.length, 2, `${token} must be a light-dark() pair`);
    for (const half of halves) assert.match(half, /var\(--cl-[\w-]+\)/, `${token}: ${half} must derive from a --cl-* primitive`);
  }
});

test("the component sheet reads semantic tokens only", async () => {
  const components = await styles("components.css");
  const semantic = await styles("semantic.css");
  assert.match(components, /@import "\.\/semantic\.css";/);
  assert.doesNotMatch(components, /--cl-/, "components must not read flavor primitives");
  assert.doesNotMatch(components, /--sl-/, "components must not read Starlight tokens");
  assert.doesNotMatch(components, /#[0-9a-fA-F]{3,8}\b/, "components must not carry a hex colour");
  assert.doesNotMatch(components, /oklch\(|rgba?\(|hsla?\(/, "components must not carry a literal colour");
  const read = new Set([...components.matchAll(/var\((--[\w-]+)\)/g)].map((match) => match[1]));
  assert.ok(read.size > 0);
  for (const token of read) {
    if (token === "--mono" || token === "--tracking-caps") continue;
    assert.match(semantic, new RegExp(`^  ${token}: `, "m"), `components.css reads ${token}, which semantic.css does not declare`);
  }
});

test("the component sheet names the mono face through --mono and asks for weight 400 only", async () => {
  const components = await styles("components.css");
  assert.doesNotMatch(components, /IBM Plex Mono|monospace/, "components must read --mono instead of restating the family");
  assert.match(components, /var\(--mono\)/);
  const weights = [...components.matchAll(/font(?:-weight)?:\s*(\d{3})\b/g)].map((match) => match[1]);
  assert.ok(weights.length > 0);
  assert.deepEqual([...new Set(weights)], ["400"], "the package ships IBM Plex Mono 400 only");
  assert.doesNotMatch(components, /font(?:-weight)?:\s*(?:bold|bolder|lighter)\b/, "a keyword weight would ask for a face the package does not ship");
});

test("the component sheet keeps its text tiers, its table inheritance, and its admitted classes", async () => {
  const components = await styles("components.css");
  const ruleBody = (selector) => components.match(new RegExp(`^${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{([^}]*)\\}`, "m"))?.[1];

  for (const selector of [".cl-term pre", ".cl-steps p"]) {
    const body = ruleBody(selector);
    assert.ok(body, `components.css must style ${selector}`);
    assert.match(body, /color: var\(--text-soft\);/, `${selector} is reading copy, so it takes --text-soft`);
  }
  for (const selector of [".cl-eyebrow", ".cl-term figcaption", ".cl-table th"]) {
    const body = ruleBody(selector);
    assert.ok(body, `components.css must style ${selector}`);
    assert.match(body, /color: var\(--text-dim\);/, `${selector} is a label, so it takes --text-dim`);
  }

  // Body cells inherit the page's face: a docs page reads in its own type, a portal page in mono.
  for (const selector of [".cl-table", ".cl-table th, .cl-table td"]) {
    const body = ruleBody(selector);
    assert.ok(body, `components.css must style ${selector}`);
    assert.doesNotMatch(body, /font-family:|(?<![\w-])font:/, `${selector} must not set a font family`);
  }

  const admitted = ["cl-btn", "cl-btn--fill", "cl-btn--sm", "cl-chip", "cl-code", "cl-eyebrow", "cl-nav", "cl-steps", "cl-table", "cl-table-wrap", "cl-term", "cl-term-dots"];
  const used = [...new Set([...components.matchAll(/\.(cl-[\w-]+)/g)].map((match) => match[1]))].sort();
  assert.deepEqual(used, admitted, "a class enters components.css only when two or more surfaces duplicate it");
});

test("every uppercase label reads the one caps-tracking token", async () => {
  assert.match(await styles("fonts.css"), /--tracking-caps: 0\.12em;/);
  // The social card keeps its own composition tracking.
  let checked = 0;
  for (const name of ["cheeselord.css", "easy-cheese.css", "hallouminate.css", "sliced-bread.css", "header.css", "components.css"]) {
    for (const [rule, body] of (await styles(name)).matchAll(/[^{}]*\{([^{}]*)\}/g)) {
      if (!/text-transform:\s*uppercase/.test(body)) continue;
      checked += 1;
      assert.match(body, /letter-spacing: var\(--tracking-caps\);/, `${name}: ${rule.trim()} must track its capitals with --tracking-caps`);
    }
  }
  assert.equal(checked, 5, "the sweep must keep finding the five uppercase labels");
  assert.match(await styles("components.css"), /\.cl-steps li::before \{[^}]*letter-spacing: var\(--tracking-caps\);/, "step numerals share the caps tracking");
});

test("the component sheet sizes type relative to the reader and colours a linked chip's underline", async () => {
  const components = await styles("components.css");
  assert.doesNotMatch(components, /font(?:-size)?:[^;]*\b\d+px/, "type sized in px ignores the reader's font-size setting; use rem or em");
  assert.match(components, /^a:has\(> \.cl-chip\) \{[^}]*text-decoration-color: var\(--accent-high\);/m, "a linked chip's underline takes the chip's accent, not the page's link colour");
});

test("the semantic and component sheets ship in dist/styles", async () => {
  for (const name of ["semantic.css", "components.css"]) await access(new URL(name, distStylesDir));
});

test("generates a social card at its requested dimensions", () => {
  const card = generateSocialCard({ flavor: "hallouminate", title: "Ground it.", description: "Search knowledge.", dimensions: { width: 1280, height: 640 } });
  assert.equal(card.width, 1280);
  assert.match(card.html, /signal-through-the-melt/);
});

test("writes a release manifest with source and output provenance", async () => {
  const manifest = JSON.parse(await readFile("dist/release-manifest.json", "utf8"));
  const packageJson = JSON.parse(await readFile("package.json", "utf8"));

  assert.match(manifest.sourceCommit, /^[0-9a-f]{40}$/);
  assert.equal(manifest.version, packageJson.version);
  assert.ok(Object.keys(manifest.inputHashes).length > 0);
  assert.ok(Object.keys(manifest.outputHashes).length > 0);

  const inputKeys = Object.keys(manifest.inputHashes);
  const outputKeys = Object.keys(manifest.outputHashes);
  assert.deepEqual(inputKeys.filter((key) => outputKeys.includes(key)), []);

  const knownInput = "src/index.ts";
  const expectedHash = `sha256:${createHash("sha256").update(await readFile(knownInput)).digest("hex")}`;
  assert.equal(manifest.inputHashes[knownInput], expectedHash);

  assert.ok(manifest.fontProvenance && Object.keys(manifest.fontProvenance).length > 0);
});

test("portal escapes untrusted label/version text and rejects unsafe href schemes", () => {
  const portal = generatePortal({
    projects: [{ href: "javascript:alert(1)", label: "<script>alert(1)</script>", description: "d" }],
    version: '"><img src=x onerror=alert(1)>',
  });
  assert.doesNotMatch(portal.html, /href="javascript:alert\(1\)"/);
  assert.match(portal.html, /href="#"/);
  assert.doesNotMatch(portal.html, /<script>alert\(1\)<\/script>/);
  assert.match(portal.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(portal.html, /<img src=x onerror=alert\(1\)>/);
});

test("social card escapes untrusted title and description", () => {
  const card = generateSocialCard({
    flavor: "hallouminate",
    title: "<script>alert(1)</script>",
    description: '"><img src=x onerror=alert(1)>',
    dimensions: { width: 100, height: 100 },
  });
  assert.doesNotMatch(card.html, /<script>alert\(1\)<\/script>/);
  assert.match(card.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(card.html, /<img src=x onerror=alert\(1\)>/);
});

test("rejects prototype-chain accent keys like toString", () => {
  const report = validateFlavor(core, {
    name: "cheeselord",
    accents: { accent: "#c9962e", accentMuted: "#0d1612", accentStrong: "#f0e2c3", toString: "#ffffff" },
    socialCard: { composition: "monument" },
  });
  assert.equal(report.valid, false);
  assert.ok(report.errors.includes("unknown accent token: toString"));
});

test("missing accents returns invalid instead of throwing", () => {
  const report = validateFlavor(core, {
    name: "cheeselord",
    socialCard: { composition: "monument" },
  });
  assert.deepEqual(report, { valid: false, errors: ["accents is required"] });
});

test("locked core tokens cannot be overridden via accents", () => {
  const report = validateFlavor(core, {
    name: "cheeselord",
    accents: { accent: "#c9962e", accentMuted: "#0d1612", accentStrong: "#f0e2c3", focus: "#ffffff" },
    socialCard: { composition: "monument" },
  });
  assert.ok(report.errors.includes("locked core token override: focus"));
});

test("rejects non-finite social card dimensions", () => {
  assert.throws(
    () =>
      generateSocialCard({
        flavor: "hallouminate",
        title: "t",
        description: "d",
        dimensions: { width: NaN, height: 100 },
      }),
    /positive/,
  );
});

const distStylesDir = new URL("../dist/styles/", import.meta.url);
const packageRoot = new URL("../", import.meta.url);
const packagePath = (fileUrl) => relative(fileURLToPath(packageRoot), fileURLToPath(fileUrl));

// Imports resolve against the importing file, not the styles root: flavors/ and
// the Starlight themes both ship an `easy-cheese.css`.
async function requiredAssets(fileUrl, required = new Set(), seen = new Set()) {
  if (seen.has(fileUrl.href)) return required;
  seen.add(fileUrl.href);
  required.add(packagePath(fileUrl));
  const content = await readFile(fileUrl, "utf8");
  for (const match of content.matchAll(/@import\s+"([^"]+)"[^;]*;/g)) {
    await requiredAssets(new URL(match[1], fileUrl), required, seen);
  }
  for (const match of content.matchAll(/url\("([^"]+)"\)/g)) {
    required.add(packagePath(new URL(match[1], fileUrl)));
  }
  return required;
}

test("portal assets cover every file transitively required to render it", async () => {
  const portal = generatePortal({ projects: [] });

  const cssRelPath = portal.html.match(/<link rel="stylesheet" href="\.\/([^"]+)">/)[1];
  const required = await requiredAssets(new URL(cssRelPath, distStylesDir));

  for (const path of required) {
    assert.ok(portal.assets.includes(path), `assets missing ${path}`);
    await access(new URL(path, packageRoot));
  }
});

test("social card assets cover every file transitively required to render it", async () => {
  for (const flavor of ["easy-cheese", "hallouminate", "cheeselord"]) {
    const card = generateSocialCard({ flavor, title: "t", description: "d", dimensions: { width: 1200, height: 630 } });

    const linked = [...card.html.matchAll(/<link rel="stylesheet" href="\.\/([^"]+)">/g)].map((match) => match[1]);
    assert.deepEqual(linked, [`flavors/${flavor}.css`, "social-card.css"], "the flavor primitives must load before the card sheet");

    const required = new Set();
    for (const filename of linked) await requiredAssets(new URL(filename, distStylesDir), required);

    for (const path of required) {
      assert.ok(card.assets.includes(path), `${flavor} assets missing ${path}`);
      await access(new URL(path, packageRoot));
    }
  }
});
