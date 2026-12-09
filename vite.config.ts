import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Permite compartir el servidor de desarrollo con un Cloudflare Quick Tunnel.
  server: { allowedHosts: ['.trycloudflare.com'] },
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
