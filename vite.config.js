import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' keeps asset paths relative, so the same build works on
// Vercel (root) and GitHub Pages (a /repo-name/ subpath).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
