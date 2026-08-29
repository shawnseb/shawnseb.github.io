import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// GitHub Pages has no SPA fallback: a direct hit on /projects/<id> 404s.
// Serving a copy of the built index.html as 404.html renders the app at that
// URL with the path preserved (all asset URLs are absolute because base is '/').
const spa404Fallback = {
  name: 'spa-404-fallback',
  closeBundle() {
    const dist = path.resolve(__dirname, 'dist')
    const index = path.join(dist, 'index.html')
    if (fs.existsSync(index)) {
      fs.copyFileSync(index, path.join(dist, '404.html'))
    }
  },
}

export default defineConfig({
  plugins: [react(), spa404Fallback],
  base: '/',
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
