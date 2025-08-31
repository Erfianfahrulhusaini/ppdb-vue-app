import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'PPDB SLB Bhinneka',
        short_name: 'PPDB SLB',
        description: 'Aplikasi Pendaftaran Peserta Didik Baru SLB Bhinneka',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png', // <-- Path sudah diperbaiki
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png', // <-- Path sudah diperbaiki
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})