#!/usr/bin/env node
/**
 * Copies the library stylesheet and its font files into dist/.
 *
 * Vite's library mode inlines assets as base64 by default, which would turn
 * four small woff2 files into a ~51 kB stylesheet. Copying them here keeps the
 * font files cacheable and the CSS readable.
 *
 * Comments are stripped from the published copy. The source stylesheet keeps
 * them as design documentation.
 *
 * @format
 */

import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'src', 'styles')
const dist = join(root, 'dist')

await mkdir(join(dist, 'fonts'), { recursive: true })
await cp(join(src, 'fonts'), join(dist, 'fonts'), { recursive: true })

const css = await readFile(join(src, 'pix.css'), 'utf8')
const stripped =
  css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^[ \t]+$/gm, '')
    .replace(/\n{2,}/g, '\n')
    .trim() + '\n'

await writeFile(join(dist, 'pix.css'), stripped)
console.log('copy-css: dist/pix.css + fonts')
