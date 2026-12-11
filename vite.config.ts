/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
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
  },
})
