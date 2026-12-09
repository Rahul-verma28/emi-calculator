import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base "./" so the build works from a GitHub Pages subpath
export default defineConfig({
  plugins: [react()],
  base: './',
})
