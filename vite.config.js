import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base and dedicated assetsDir ("portal-assets") so CloudBase root `/`
// deploys cleanly alongside isolated subpaths (/earth-hypervolume/, /office/) without asset collisions.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5180,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'portal-assets',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
});
