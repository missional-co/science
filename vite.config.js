import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        stage01: resolve(import.meta.dirname, 'stage-01.html'),
      },
    },
  },
});
