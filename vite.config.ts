import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const pkg = JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf-8'))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    target: ['es2020', 'chrome87'],
  },
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version || '1.0.0'),
  },
})
