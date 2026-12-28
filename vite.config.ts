import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  // GitHub Pages project site: https://likaraynah.github.io/Habit-TH/
  // Keep `/` in development so `npm run dev` still serves at the local root.
  base: mode === 'production' ? '/Habit-TH/' : '/',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
}))
