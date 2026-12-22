

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({


  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: ['favicon.svg'],

      manifest: {
        id: '/',
        name: 'ReleaseTrack - PWA CI/CD Demo',
        short_name: 'ReleaseTrack',
        description: 'Release management and PWA automatic update demonstration',
        theme_color: '#14213d',
        background_color: '#f4f7fb',
        display: 'standalone',
        start_url: '/',
        scope: '/',

        icons: [
          {
            src: '/icons/releasetrack-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: '/icons/releasetrack-512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any',
          },
        ],
      },

      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
})
