import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['puffin.svg'],
      manifest: {
        name: 'Lunde — Norsk Bokmål',
        short_name: 'Lunde Norsk',
        description: 'Calm, repetition-friendly intermediate Norwegian Bokmål practice.',
        theme_color: '#F7F3EB',
        background_color: '#F7F3EB',
        display: 'standalone',
        orientation: 'any',
        icons: [
          {
            src: 'puffin.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
});
