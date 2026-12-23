import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // keep the heavy libraries in their own cacheable chunks
        manualChunks: {
          three: ['three'],
          motion: ['gsap', 'lenis', 'framer-motion'],
        },
      },
    },
  },
  preview: {
    host: true,
    port: process.env.PORT || 4173,
    allowedHosts: true,
  },
  server: {
    host: true,
    port: 5173,
  },
})
