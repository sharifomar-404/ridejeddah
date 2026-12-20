import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The site lives at sharifomar-404.github.io/ridejeddah/ on GitHub Pages
  base: '/ridejeddah/',
})