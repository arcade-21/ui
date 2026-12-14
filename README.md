<div align="center">

<img src="https://raw.githubusercontent.com/arcade-21/ui/main/public/logo.svg" width="260" alt="Arcade 21 UI" />

<p><strong>Arcade 21's springy, pixel UI kit for React.</strong><br />
Balatro-inspired palette, stepped borders, hard shadows, and components you can
re-skin with CSS variables.</p>

<p>
  <a href="https://www.npmjs.com/package/@arcade-21/ui"><img src="https://img.shields.io/npm/v/@arcade-21/ui?style=flat-square&labelColor=0b1415&color=f3b958" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/@arcade-21/ui"><img src="https://img.shields.io/npm/dm/@arcade-21/ui?style=flat-square&labelColor=0b1415&color=4bc292" alt="npm downloads" /></a>
  <a href="https://github.com/arcade-21/ui/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/arcade-21/ui/ci.yml?style=flat-square&labelColor=0b1415&color=009dff" alt="CI status" /></a>
  <a href="https://github.com/arcade-21/ui/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@arcade-21/ui?style=flat-square&labelColor=0b1415&color=8867a5" alt="MIT license" /></a>
</p>

<p>
  <a href="https://arcade-21.github.io/ui/"><img src="https://img.shields.io/badge/OPEN_THE_SHOWCASE-f3b958?style=for-the-badge&labelColor=0b1415" alt="Open the showcase" /></a>
</p>

</div>

## Features

- **Small** — ~9 kB JavaScript and ~15 kB CSS before gzip. Tiny5 ships with the package, so there is no font request at runtime.
- **Accessible** — real `<button>`, `<input>` and `<label>` elements, visible focus rings, keyboard support in the custom select, and reduced-motion fallbacks.
- **Typed** — written in TypeScript; declarations are included.
- **Themeable** — every surface is driven by `--pix-*` custom properties, so you can restyle the kit or build your own components on the same theme.

The `pix` prefix on tokens and utility classes is retained from the original
release for compatibility with existing themes and stylesheets.

## Install

```sh
npm install @arcade-21/ui
```

React 18 or newer is required as a peer dependency.

## Usage

Import the stylesheet once where your app mounts, then use the components:

```tsx
import "@arcade-21/ui/styles.css";
import { Box, Button, Heading, Input, PlusIcon } from "@arcade-21/ui";

export function App() {
  return (
    <Box accent="gold">
      <Heading level={2}>Deal a hand</Heading>
      <Input label="Player" placeholder="Name" />
      <Button variant="gold" icon={<PlusIcon />}>
        Draw
      </Button>
    </Box>
  );
}
```

The stylesheet is intentionally not imported by the JavaScript entry point. That
keeps the import site explicit and gives you access to the tokens and base
classes for your own components.

### Components

| Component      | Props                                                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `Box`          | `tone?: "default" \| "inverted"`, `accent?: "blue" \| "red" \| "gold" \| "green" \| "purple"`, plus all `<div>` props           |
| `Heading`      | `level?: 1 \| 2 \| 3 \| 4`, `variant?: "display" \| "eyebrow"`                                                                  |
| `SectionHeading` | `index: ReactNode`, `level?: 1 \| 2 \| 3 \| 4`                                                                                |
| `Button`       | `variant?: "default" \| "primary" \| "gold"`, `icon?`, `iconRight?`                                                              |
| `IconButton`   | `label: string` (required), `icon: ReactNode`, plus all `Button` props                                                          |
| `Input`        | `label?`, `hint?`, `error?`, `icon?`, plus all `<input>` props                                                                  |
| `Select`       | `label?`, `options: Option[]`, plus all `<select>` props                                                                        |
| `CustomSelect` | `label?`, `options: Option[]`, `value`, `onChange`, `placeholder?`                                                              |
| `Checkbox`     | `label: ReactNode`, plus all `<input type="checkbox">` props                                                                    |
| `Radio`        | `label: ReactNode`, plus all `<input type="radio">` props                                                                       |

`Option` is `{ value: string; label: string }`. `SectionHeading` renders a
numbered title such as `<SectionHeading index="01">Buttons</SectionHeading>`.

A small set of icons ships with the kit: `PlusIcon`, `SearchIcon`,
`ArrowRightIcon`, `ChevronDownIcon`, `CheckIcon`, and `TrashIcon`. Each accepts
standard SVG props plus a `size` prop (defaults to 16). They are optional — icon
props accept any `ReactNode`, so you can use your own set.

`Button` without children renders as a square icon button; `IconButton` is a
labelled convenience wrapper around that.

The kit never sizes icons for you: whatever an icon renders at is what the
button shows. Built-in icons default to 16px and accept `size`. External icons
size themselves too (`@arcade-21/icons` defaults to 16 and accepts `size`), so
scale them yourself:

```tsx
<Button iconRight={<ArrowRight size={20} />}>Continue</Button>
```

### External icons

The showcase uses
[`@arcade-21/icons`](https://www.npmjs.com/package/@arcade-21/icons), a
companion set of 158 pixel icons. Any icon component works the same way:

```tsx
import { Button } from "@arcade-21/ui";
import { Plus } from "@arcade-21/icons";

<Button icon={<Plus />}>Add item</Button>;
```

Arcade 21 UI draws two glyphs itself: the select chevron and the selected check.
Swap those globally with `ArcadeIconProvider`, without touching the components:

```tsx
import { ArcadeIconProvider } from "@arcade-21/ui";
import { Check, ChevronDown } from "@arcade-21/icons";

<ArcadeIconProvider icons={{ check: Check, chevronDown: ChevronDown }}>
  <App />
</ArcadeIconProvider>;
```

`PixIconProvider` is still exported as a deprecated alias for existing code.

## Theming

Everything visual is driven by `--pix-*` custom properties defined on `:root`,
plus the `.pixel` class that draws the stepped border and hard shadow.

```css
.my-card {
  --pix-bg: var(--pix-surface);
  --pix-line: var(--pix-outline);
  --pix-hard: rgb(5 8 10 / 85%);
  --pix-drop: 8px;

  padding: 20px;
  color: var(--pix-text);
}
```

```tsx
import type { HTMLAttributes } from "react";

export function Card(props: HTMLAttributes<HTMLDivElement>) {
  return <div className="pixel my-card" {...props} />;
}
```

The per-element variables `.pixel` reads are:

| Variable     | Purpose                              | Default         |
| ------------ | ------------------------------------ | --------------- |
| `--pix-px`   | Pixel unit used for the border steps | `2px`           |
| `--pix-bg`   | Fill colour                          | `--pix-surface` |
| `--pix-line` | Border colour                        | `--pix-outline` |
| `--pix-hard` | Hard offset shadow colour            | `transparent`   |
| `--pix-drop` | Hard shadow vertical offset          | `0px`           |

<details>
<summary><strong>Theme tokens</strong></summary>

Override these on `:root` or any subtree to re-theme the kit.

| Token             | Value     | Token             | Value                               |
| ----------------- | --------- | ----------------- | ----------------------------------- |
| `--pix-outline`   | `#0b1415` | `--pix-red`       | `#fe5f55`                           |
| `--pix-page`      | `#1b2629` | `--pix-red-deep`  | `#d63c33`                           |
| `--pix-surface`   | `#374244` | `--pix-blue`      | `#009dff`                           |
| `--pix-surface-2` | `#4f6367` | `--pix-blue-deep` | `#0b78d0`                           |
| `--pix-well`      | `#263135` | `--pix-gold`      | `#f3b958`                           |
| `--pix-text`      | `#f4f7f8` | `--pix-orange`    | `#fda200`                           |
| `--pix-muted`     | `#a8b8ba` | `--pix-green`     | `#4bc292`                           |
| `--pix-paper`     | `#f6f0d5` | `--pix-purple`    | `#8867a5`                           |
| `--pix-paper-ink` | `#1b2629` | `--pix-spring`    | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

Typography is controlled by `--pix-font` and `--pix-font-settings`.

</details>

## Development

```sh
npm install
npm run dev          # demo at http://localhost:5173
npm run build:lib    # library → dist/
npm run build:demo   # showcase → dist-demo/
npm run lint
npm run pack:check   # inspect the published tarball
```

The demo lives in `src/demo/` and is never included in the npm package. The
library entry is `src/index.ts`; the stylesheet source is `src/styles/pix.css`,
copied to `dist/pix.css` by `scripts/copy-css.mjs`.

---

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#components">Components</a> ·
  <a href="#theming">Theming</a> ·
  <a href="#development">Development</a> ·
  <a href="https://arcade-21.github.io/ui/">Showcase</a> ·
  <a href="https://www.npmjs.com/package/@arcade-21/ui">npm</a> ·
  <a href="https://github.com/arcade-21/ui">GitHub</a> ·
  <a href="https://github.com/arcade-21/ui/issues">Issues</a> ·
  <a href="https://github.com/arcade-21/ui/releases">Releases</a>
</p>

## Acknowledgements

- **Tiny5** by [Stefan Schmidt](https://www.stefanschmidtart.com/) — [Google Fonts](https://fonts.google.com/specimen/Tiny5) · [source](https://github.com/Gissio/font_Tiny5) · [OFL](https://github.com/arcade-21/ui/blob/main/LICENSES/Tiny5-OFL.txt)
