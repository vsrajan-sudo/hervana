// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE: the public address. BASE: the sub-path, if any.
// - Custom domain (hervana.in) or Vercel: leave BASE unset ("/").
// - GitHub Pages without a custom domain: the deploy workflow sets
//   SITE=https://<user>.github.io and BASE=/hervana automatically.
const site = process.env.SITE || 'https://hervana.in';
const base = process.env.BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !/\/(thank-you|404)\/?$/.test(page) })],
  build: { inlineStylesheets: 'auto' },
});
