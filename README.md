# Pix

A springy, colorful pixel UI kit for React with a Balatro-inspired palette.
Small, accessible, and designed to be re-skinned — every surface is built from
CSS custom properties, so you can compose your own components in the same
style.

- **Tiny bundle** — ~7 kB of JavaScript and ~15 kB of CSS (before gzip)
- **Tiny5 bundled** — the pixel font ships with the package, no network call
- **Accessible** — real `<button>`, `<input>` and `<label>` elements, visible
  focus rings, full keyboard support in the custom select, and reduced-motion
  fallbacks for every animation
- **Typed** — written in TypeScript, declarations included

[Live showcase](https://stella-componente.github.io/pix/)

## Install

```sh
npm install @stella-componente/pix
```

`react` and `react-dom` are peer dependencies (React 18 or newer).

## Setup

Import the stylesheet **once**, where your app mounts:

```tsx
import "@stella-componente/pix/styles.css";
```

The stylesheet is intentionally not imported from the JavaScript entry point.
Importing it explicitly lets you decide where it lands, and — more importantly —
gives you the tokens and base classes needed to build your own components on
the same theme.

Then use the components:

```tsx
import { Box, Button, Heading, Input, PlusIcon } from "@stella-componente/pix";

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

## Components

| Component      | Props                                                                 |
| -------------- | --------------------------------------------------------------------- |
| `Box`          | `tone?: "default" \| "inverted"`, `accent?: "blue" \| "red" \| "gold" \| "green" \| "purple"` plus all `<div>` props |
| `Heading`      | `level?: 1 \| 2 \| 3 \| 4`, `variant?: "display" \| "eyebrow"`        |
| `Button`       | `variant?: "default" \| "primary" \| "gold"`, `icon?`, `iconRight?`    |
| `IconButton`   | `label: string` (required), `icon: ReactNode`, all `Button` props      |
| `Input`        | `label?`, `hint?`, `error?`, `icon?` plus all `<input>` props          |
| `Select`       | `label?`, `options: Option[]` plus all `<select>` props                |
| `CustomSelect` | `label?`, `options: Option[]`, `value`, `onChange`, `placeholder?`     |
| `Checkbox`     | `label: ReactNode` plus all `<input type="checkbox">` props            |
| `Radio`        | `label: ReactNode` plus all `<input type="radio">` props               |

`Option` is `{ value: string; label: string }`.

Icons are exported as small SVG components: `PlusIcon`, `SearchIcon`,
`ArrowRightIcon`, `ChevronDownIcon`, `CheckIcon`, and `TrashIcon`. Each accepts
standard SVG props.

`Button` without children renders as a square icon button; `IconButton` is a
labelled convenience wrapper around that.

## Building your own components

Everything visual is driven by `--pix-*` custom properties defined on `:root`,
plus the `.pixel` class that draws the stepped Balatro border and hard shadow.

```css
.my-card {
  --pix-bg: var(--pix-surface);
  --pix-line: var(--pix-outline);
  --pix-hard: rgba(5, 8, 10, 0.85);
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

| Variable     | Purpose                                   | Default           |
| ------------ | ----------------------------------------- | ----------------- |
| `--pix-px`   | Pixel unit used for the border steps      | `2px`             |
| `--pix-bg`   | Fill colour                               | `--pix-surface`   |
| `--pix-line` | Border colour                             | `--pix-outline`   |
| `--pix-hard` | Hard offset shadow colour                 | `transparent`     |
| `--pix-drop` | Hard shadow vertical offset               | `0px`             |

### Theme tokens

Override these on `:root` (or any subtree) to re-theme the kit.

| Token                | Value     | Token                  | Value     |
| -------------------- | --------- | ---------------------- | --------- |
| `--pix-outline`      | `#0b1415` | `--pix-red`            | `#fe5f55` |
| `--pix-page`         | `#1b2629` | `--pix-red-deep`       | `#d63c33` |
| `--pix-surface`      | `#374244` | `--pix-blue`           | `#009dff` |
| `--pix-surface-2`    | `#4f6367` | `--pix-blue-deep`      | `#0b78d0` |
| `--pix-well`         | `#263135` | `--pix-gold`           | `#f3b958` |
| `--pix-text`         | `#f4f7f8` | `--pix-orange`         | `#fda200` |
| `--pix-muted`        | `#a8b8ba` | `--pix-green`          | `#4bc292` |
| `--pix-paper`        | `#f6f0d5` | `--pix-purple`         | `#8867a5` |
| `--pix-paper-ink`    | `#1b2629` | `--pix-spring`         | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

Typography is controlled by `--pix-font` and `--pix-font-settings`.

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
library entry is `src/index.ts`; the stylesheet source is
`src/styles/pix.css`, copied to `dist/pix.css` by `scripts/copy-css.mjs`.

## License

MIT © Stella-Componente.

Tiny5 is licensed under the SIL Open Font License 1.1. The license text ships
in [`LICENSES/Tiny5-OFL.txt`](./LICENSES/Tiny5-OFL.txt).
