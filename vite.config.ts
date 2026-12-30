import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'images/yoga/child-pose.webp',
        'images/yoga/cat-cow.webp',
        'images/yoga/legs-up-wall.webp',
        'images/yoga/supine-twist.webp',
        'images/yoga/butterfly-pose.webp',
        'images/sleep/fetal-position.webp',
        'images/sleep/pillow-under-knees.webp',
        'images/sleep/pillow-between-knees.webp',
        'images/sleep/elevated-upper-body.webp',
        'images/food/iron-rich.svg',
        'images/food/anti-inflammatory.svg',
        'images/food/hydrating.svg',
        'images/food/warm-drinks.svg',
        'images/food/limit.svg',
      ],
      manifest: {
        name: 'RituChakra',
        short_name: 'RituChakra',
        description: 'Your calm, private cycle & wellness companion.',
        theme_color: '#fff5f7',
        background_color: '#fff5f7',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/pwa-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any' },
          { src: '/pwa-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
    }),
  ],
});
