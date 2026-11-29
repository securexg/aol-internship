import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aol-intern.pages.dev',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
