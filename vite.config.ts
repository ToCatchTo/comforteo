/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

// Statistiky Umami: ID webu od Matfixu, měří se jen na ostré doméně
// Doména je DOČASNÁ, musí odpovídat SITE_ORIGIN v src/seo.ts
const UMAMI_WEBSITE_ID = 'f1a5c224-cee1-48d6-a283-2933f2e36688'
const UMAMI_DOMAINS = 'comforteo.cz'

// Skript Umami jen v produkčním buildu (dev server ani testy neměří), async kvůli výpadku Umami
function umami(): Plugin {
  return {
    name: 'umami',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'script',
        attrs: {
          async: true,
          src: 'https://analytics.matfix.cz/script.js',
          'data-website-id': UMAMI_WEBSITE_ID,
          'data-domains': UMAMI_DOMAINS,
        },
        injectTo: 'head',
      },
    ],
  }
}

export default defineConfig({
  plugins: [react(), umami()],
  resolve: {
    // Alias @ ukazuje do src
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    // Cílové prohlížeče: poslední verze Chrome, Edge, Firefox a Safari od 15
    target: ['es2020', 'chrome100', 'edge100', 'firefox100', 'safari15'],
  },
  server: {
    // Vývoj: požadavky na API přes proxy kvůli CORS (VITE_API_URL v .env.local prázdné)
    proxy: {
      '/api': { target: 'https://admin.comforteo.cz', changeOrigin: true },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    // Testy vždy se zkušebními daty (src/api/mock), i když je v .env.local token: nikdy nevolají skutečné API
    env: { VITE_API_TOKEN: '' },
  },
})
