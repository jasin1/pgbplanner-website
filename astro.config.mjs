import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// /vooruitblik/ redirects to /pgb-administratie-software (public/_redirects).
const excludedFromSitemap = [
  '/bedankt/',
  '/bedankt-feedback/',
  '/email-bevestigen/',
  '/vooruitblik/',
  '/enquete/',
  '/enquete/bedankt/',
  '/enquete-gestopt/',
  '/enquete-gestopt/bedankt/',
  '/registreer/', // korte link (video) die doorstuurt naar de app
];

export default defineConfig({
  site: 'https://www.pgbplanner.nl',
  output: 'server',
  adapter: netlify(),
  integrations: [
    sitemap({
      filter: (page) => !excludedFromSitemap.includes(new URL(page).pathname),
    }),
    mdx(),
  ],
});