// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Pages are flat files (index.html, poster.html), not folders: the site is served from an S3
  // bucket behind CloudFront, which answers a folder URL such as /poster/ with 403.
  build: { format: 'file' },
  vite: {
    plugins: [tailwindcss()],
    // The chat's model workers import code-split libraries, which need ES-module workers.
    worker: { format: 'es' }
  }
});