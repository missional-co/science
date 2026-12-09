import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        legalNotice: resolve(import.meta.dirname, 'legal-notice.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        stage01: resolve(import.meta.dirname, 'stage-01.html'),
      },
    },
  },
});
