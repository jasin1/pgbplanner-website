import { readFileSync, readdirSync, existsSync } from 'node:fs';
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
  '/enquete-meerdere-pgbs/',
  '/enquete-meerdere-pgbs/bedankt/',
];

// Sitemap <lastmod> per article: updatedDate from the frontmatter, otherwise pubDate.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const articleLastmod = Object.fromEntries(
  readdirSync(blogDir)
    .map((folder) => new URL(`${folder}/index.mdx`, blogDir))
    .filter((file) => existsSync(file))
    .map((file) => {
      const frontmatter = readFileSync(file, 'utf8').split('---')[1];
      const field = (name) => frontmatter.match(new RegExp(`^${name}:\\s*(\\S+)`, 'm'))?.[1];
      return [`/blog/${field('slug')}/`, field('updatedDate') ?? field('pubDate')];
    })
);

export default defineConfig({
  site: 'https://www.pgbplanner.nl',
  output: 'server',
  adapter: netlify(),
  integrations: [
    sitemap({
      filter: (page) => !excludedFromSitemap.includes(new URL(page).pathname),
      serialize: (item) => {
        const lastmod = articleLastmod[new URL(item.url).pathname];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    mdx(),
  ],
});