import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        credits: resolve(import.meta.dirname, 'credits.html'),
        cookie: resolve(import.meta.dirname, 'cookie.html'),
        legalNotice: resolve(import.meta.dirname, 'legal-notice.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        stage01: resolve(import.meta.dirname, 'stage-01.html'),
        gravity02: resolve(import.meta.dirname, 'gravity-02.html'),
        stage02: resolve(import.meta.dirname, 'stage-02.html'),
        stage03: resolve(import.meta.dirname, 'stage-03.html'),
        momentum02: resolve(import.meta.dirname, 'momentum-02.html'),
        momentum03: resolve(import.meta.dirname, 'momentum-03.html'),
        stage04: resolve(import.meta.dirname, 'stage-04.html'),
      },
    },
  },
});
