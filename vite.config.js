import { defineConfig } from 'vite'

// Afterglow is a plain HTML/CSS/JS app — no framework plugins needed.
export default defineConfig({
  server: {
    open: true,   // opens the browser automatically on `npm run dev`
    port: 5173
  },
  build: {
    outDir: 'dist'
  }
})
