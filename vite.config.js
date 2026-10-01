import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('jspdf') || id.includes('html2canvas')) return 'pdf'
            if (id.includes('html5-qrcode') || id.includes('qrcode')) return 'qr'
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('@mui')) return 'mui'
            if (id.includes('react-dom') || id.includes('react-router')) return 'vendor'
            if (id.includes('react')) return 'vendor'
          }
        },
      },
    },
  },
})
