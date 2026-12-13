import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Relative paths, so the build works under any GitHub Pages repo name.
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'HUD Daily Checklist',
        short_name: 'HUD',
        description: 'A daily checklist of tasks and chores.',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#03060c',
        theme_color: '#03060c',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache theme artwork, sounds and fonts so skins work offline.
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,woff2,mp3,ogg,json}'],
      },
    }),
  ],
});
