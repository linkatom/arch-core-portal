import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use root `/` base and dedicated assetsDir ("portal-assets") so prerendered routes
// (/domains/.../, /notes/.../) and CloudBase root `/` work cleanly alongside isolated subpaths
// (/earth-hypervolume/, /office/, /joint-observation/) without asset collisions.
export default defineConfig({
  base: '/',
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
