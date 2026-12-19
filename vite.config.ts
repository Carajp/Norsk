import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon-64x64.png',
        'lunde-puffin.png',
        'lunde-puffin-left.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
        'puffins/puffin-hello.png',
        'puffins/puffin-learn.png',
        'puffins/puffin-hint.png',
        'puffins/puffin-welldone.png',
        'puffins/puffin-milestone-rock.png',
        'puffins/puffin-break.png',
      ],
      manifest: {
        name: 'Lunde — Norsk Bokmål',
        short_name: 'Lunde Norsk',
        description: 'Calm, repetition-friendly Norwegian Bokmål practice.',
        theme_color: '#EEF6FA',
        background_color: '#EEF6FA',
        display: 'standalone',
        start_url: './',
        scope: './',
        orientation: 'any',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
});
