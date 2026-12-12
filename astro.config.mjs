import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Using a custom domain later? Set site to it and base to '/'.
export default defineConfig({
  site: 'https://lekhit.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, wrap: false },
  },
});
