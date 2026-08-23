import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this project repo from /Portfolio_website/, so every
  // built asset URL needs that prefix. Update it if the repo is ever renamed
  // or moved to a custom domain (where it would become '/').
  base: '/Portfolio_website/',
  plugins: [react()],
})
