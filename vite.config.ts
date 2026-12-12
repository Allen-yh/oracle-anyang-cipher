import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { sanitizeDomesticBaseUrl } from './src/utils/domesticUrl.ts'

const pkg = JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf-8'))

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'inject-domestic-base-url',
      transformIndexHtml(html) {
        const domestic = sanitizeDomesticBaseUrl(process.env.VITE_DOMESTIC_BASE_URL);
        return html.replace(/__VITE_DOMESTIC_BASE_URL__/g, domestic);
      },
    },
  ],
  base: './',
  build: {
    target: ['es2020', 'chrome87'],
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('oracleCorpus.json')) return 'vendor-corpus';
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('node_modules/react/')) return 'vendor-react';
            if (id.includes('motion') || id.includes('framer-motion')) return 'vendor-motion';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('remotion') || id.includes('@remotion')) return 'vendor-remotion';
          }
        },
      },
    },
  },
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version || '1.0.0'),
  },
})
