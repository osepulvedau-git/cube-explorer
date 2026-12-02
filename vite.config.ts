import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative file paths, so the built site works at a domain root, in a subfolder
  // (yourdomain.com/cube) or on a subdomain, on any static host.
  base: './',
  build: {
    // The 3D viewer chunk is mostly three.js (~1 MB raw, ~260 KB gzipped) and is
    // already loaded separately behind a spinner, so the default 500 KB warning is noise.
    chunkSizeWarningLimit: 1100,
  },
})
