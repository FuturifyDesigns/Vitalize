import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  build: {
    rollupOptions: {
      input: Object.fromEntries(['index', 'offers', 'products', 'about', 'custom-labels', 'contact'].map(name => [name, fileURLToPath(new URL(`${name}.html`, import.meta.url))])),
    },
  },
});
