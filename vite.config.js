import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Using a custom domain (ruisenol.com) served from the repo root,
  // so base stays '/'.
  base: '/',
  plugins: [react(), tailwindcss()],
})
