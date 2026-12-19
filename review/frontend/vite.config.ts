import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  base: './', // Uses relative asset paths (./assets/...) to fix MIME type errors on Hostinger/Apache
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true, // Listens on 0.0.0.0 for mobile camera QR testing on local Wi-Fi
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3400',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
