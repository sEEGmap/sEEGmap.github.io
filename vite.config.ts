import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// sEEGmap has moved to iEEGmap (https://ieegsuite.github.io/ieegmap/).
// The original app is built into dist/legacy/ and served at /legacy/; the
// deploy workflow puts redirect/index.html at the site root.
// base './' keeps all asset paths relative, so the app runs from any folder.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'dist/legacy' },
})
