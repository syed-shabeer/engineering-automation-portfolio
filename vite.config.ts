import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Project-page URL: https://<user>.github.io/engineering-automation-portfolio/
export default defineConfig({
  base: '/engineering-automation-portfolio/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
        },
      },
    },
  },
});
