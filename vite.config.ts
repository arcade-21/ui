import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Demo/showcase build. The publishable library is built by vite.lib.config.ts.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-demo',
  },
})
