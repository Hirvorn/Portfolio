// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Single source of truth for the public URL.
// Moving to a custom domain? Set SITE_URL to e.g. 'https://gionatabarale.dev',
// BASE_PATH to '/', and add public/CNAME with the domain.
export const SITE_URL = 'https://hirvorn.github.io';
export const BASE_PATH = '/Portfolio';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
