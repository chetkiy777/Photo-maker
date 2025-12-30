import { VitePWA } from 'vite-plugin-pwa'
import {defineConfig} from "vite";
import react from '@vitejs/plugin-react'
import mkcert from 'vite-plugin-mkcert'


export default defineConfig({
  plugins: [
    react(),
    mkcert(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'PWA Photo Session',
        short_name: 'PhotoPWA',
        theme_color: '#000000',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ],
  server: {
    host: true,
  }
})