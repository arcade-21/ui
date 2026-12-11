# Code review guide

- **Frozen snapshot:** `pre` at `5c9bef7` — exactly the version you saw in the browser.
- **This branch (`review`):** same source, plus only this file.
- **Goal:** you review, mark what you dislike, then we start `publish-prep` from your notes.

## How to leave feedback

Pick whichever is easiest:

1. **Inline comments** in the code: `// REVIEW: ...` or `/* REVIEW: ... */`.
2. **Direct edits** to the files — review edits get committed separately.
3. **Area notes** at the bottom of this file.
4. **Chat** with `file:line` references.

Useful git commands while reviewing:

```sh
git diff pre -- src            # everything changed since the snapshot
git add -A && git commit -m "review: notes"
git switch pre                 # untouched snapshot, at any time
```

## Review order (bottom-up: primitives → composition)

### 1. Project shell — ~10 min

- [ ] `package.json` — identity, scripts, runtime vs dev deps.
- [ ] `vite.config.ts` — app build today; library build + Pages `base` later.
- [ ] `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`.
- [ ] `eslint.config.js` — lint scope and rules.
- [ ] `.gitignore`, `index.html`.

### 2. Mount — ~2 min

- [ ] `src/main.tsx` — StrictMode, root mount.

### 3. `src/ui.tsx` — ~40 min (the kit)

| Lines | Area | Check |
| --- | --- | --- |
| 1–21 | imports, `cx`, `Option` | public types, no accidental exports |
| 23–81 | inline SVG icons | size, `currentColor`, accessibility |
| 82–110 | `Box` | `tone` + `accent` API, prop spreading |
| 111–140 | `Heading` | levels, `display` / `eyebrow` variants |
| 141–189 | `Button`, `IconButton` | variants, icon slots, type/label defaults |
| 190–248 | `Input` | generated id, label, hint/error, `aria-*` |
| 249–292 | `Select` | label wiring, chevron, native behavior |
| 293–457 | `CustomSelect` | keyboard, outside click, active index, ARIA listbox |
| 458–482 | `Checkbox`, `Radio` | label association, controlled props |

### 4. `src/ui.css` — ~40 min (the look & motion)

| Lines | Area | Check |
| --- | --- | --- |
| 1–34 | `.pixel` | stepped border, `--bg` / `--line` / `--px` contract |
| 35–102 | Box, accents, inverted | color tokens, cream card contrast |
| 103–161 | headings | gradients, clipping, fallbacks |
| 162–339 | buttons | variants, hover wobble, press drop, focus ring, disabled |
| 340–436 | fields, input | focus/invalid/disabled, hint + error |
| 437–542 | selects | chevron, dropdown entrance, selected/active option |
| 543–630 | checkbox & radio | checked colors, pop, disabled, focus |
| 631–647 | group helpers | fieldset spacing |
| 648–718 | keyframes, reduced motion | timing, overshoot, `prefers-reduced-motion` |

### 5. Showcase — ~25 min

- [ ] `src/App.tsx` — section coverage, controlled demos, copy.
- [ ] `src/App.css` — tokens (1–53), animated backdrop + scanlines (55–117),
      page layout (119–268), utilities (269–298), motion (299–332),
      responsive + reduced motion (333–393).

### 6. Docs & assets — ~5 min

- [ ] `README.md` (still the Vite template — will be rewritten).
- [ ] `public/favicon.svg`, `public/icons.svg`, `public/robots.txt`.

## Decisions to sign off

- [ ] License: MIT (recommended) / other.
- [ ] Initial version: `0.1.0` (recommended for first publish) or `1.0.0`.
- [ ] Package format: ESM-only (recommended) or ESM + CJS.
- [ ] CSS usage: auto-imported by the package, or explicit
      `import "@stella-componente/pix/styles.css"` (recommended).
- [ ] Tiny5 font: vendor the woff2 in the package (OFL), keep it optional,
      or demo-only with a monospace fallback. **Current risk:** the demo loads it
      from Google Fonts.
- [ ] Source layout: keep the single `src/ui.tsx` module, or split per component
      (`Button.tsx`, `Box.tsx`, …).
- [ ] GitHub owner/repo: `stella-componente/pix`? This fixes the Pages URL
      (`https://stella-componente.github.io/pix/`).
- [ ] React peer range: `>=18` (recommended; `useId` needs 18+) or `^19`.
- [ ] Keep or drop the three `@vitejs/devtools*` dev dependencies.

## My pre-publish fix list

Ordered by risk. Nothing here is a redesign — the visual result stays as-is.

1. **Library CSS is not self-contained.** `ui.css` consumes `--surface`,
   `--outline`, `--blue`, `--spring`, etc. that currently live in `App.css`.
   Move theme tokens into the library stylesheet (or a `theme.css`) and keep
   only demo/page tokens in `App.css`.
2. **Font import.** Remove the Google Fonts `@import` from library CSS; decide
   the vendored/optional font strategy.
3. **Public entry.** Add `src/index.ts` that exports the kit and imports styles;
   verify the demo imports from the package surface.
4. **Library build.** Add `build:lib` (Vite library mode), `.d.ts` emission
   (`tsc --emitDeclarationOnly` or `vite-plugin-dts`), source maps optional.
   Measured library-only output: **7.1 kB JS (2.3 kB gzip) + 9.1 kB CSS
   (2.7 kB gzip)** before declarations.
5. **Package metadata.** `name`, `version`, `license`, `files`, `exports`,
   `types`, `sideEffects`, `peerDependencies`, `publishConfig.access=public`,
   `repository` / `homepage` / `bugs`, `engines`.
6. **Docs.** Replace the template README: install, quick start, component API,
   theme variable table, accessibility notes, Pages link.
7. **CI.** `npm ci` → lint → typecheck → build → `npm pack --dry-run`.
8. **Release.** Tag-driven publish with npm provenance (trusted publishing or
   `NPM_TOKEN`) and `--access public`.
9. **Pages.** Build the demo with `base: "/pix/"`, upload artifact, deploy via
   `actions/deploy-pages`; set Pages source to GitHub Actions.
10. **Hygiene.** Add `LICENSE`; `.gitattributes` with `* text=auto` to stop
    CRLF noise; drop unused devtools deps; confirm tarball contents.

## Area notes

_Add anything here._
