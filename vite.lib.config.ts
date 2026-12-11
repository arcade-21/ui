import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Library build: JavaScript only. The stylesheet and fonts are copied by
 * `scripts/copy-css.mjs`, which keeps the published CSS readable and avoids
 * inlining the woff2 files into it (Vite's lib mode does that by default).
 */
export default defineConfig({
  publicDir: false,
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
})
