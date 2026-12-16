import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import app from './package.json' with { type: 'json' }

export default defineConfig({
  // GitHub Pages serves the app from a folder, Cloudflare Pages from its own address.
  // Cloudflare sets CF_PAGES while it builds.
  base: process.env.CF_PAGES ? '/' : '/the-usual/',
  // Imported, so the dev server restarts itself when the version changes.
  define: { __APP_VERSION__: JSON.stringify(app.version) },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // "prompt": a new version waits for a tap, so it never reloads
      // the app while someone is halfway through adding a client.
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      workbox: {
        // Everything listed here is stored on the phone at install time.
        globPatterns: ['**/*.{js,css,html,woff2,svg,png,jpg}'],
        // Alexandria is only used for Arabic letters. The other two fonts cover the rest.
        globIgnores: ['**/*vietnamese*', '**/alexandria-latin*'],
      },
      manifest: {
        name: 'The Usual',
        short_name: 'The Usual',
        description: 'Remember every regular’s haircut.',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#12774C',
        theme_color: '#F4F8F5',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
