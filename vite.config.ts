import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Supports both GitHub Pages project subpaths (e.g. BASE_PATH=/project-icarus/)
 * and root custom domains (default BASE_PATH=/).
 */
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: false,
    target: 'es2022',
    rolldownOptions: {
      output: {
        banner: '/*! Third-party license notices: see /project-icarus/THIRD_PARTY_NOTICES.txt */',
        comments: {
          legal: true,
        },
      },
    },
  },
});
