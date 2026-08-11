import { defineConfig } from 'vite';

// Vite config optimized for Vercel static deployment
export default defineConfig({
  base: '/',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
});
