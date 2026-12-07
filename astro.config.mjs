import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const noindexPaths = new Set([
  '/contact/',
  '/cookies/',
  '/disclaimer/',
  '/image-credits/',
  '/privacy/',
  '/search/',
  '/terms/'
]);

export default defineConfig({
  site: 'https://xiamian.com',
  integrations: [
    sitemap({
      filter: (page) => !noindexPaths.has(new URL(page).pathname)
    })
  ],
  build: {
    format: 'directory'
  },
  trailingSlash: 'always'
});
