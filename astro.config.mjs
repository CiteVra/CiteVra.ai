// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync, readFileSync } from 'node:fs';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/** @type {URL} */
let outDir;

function includeInSitemap(/** @type {string} */ page) {
  const { pathname } = new URL(page);
  if (!/^\/(?:zh\/)?(?:(?:about|contact)\/|(?:blog|case-studies)\/.*)?$/.test(pathname))
    return false;

  // Use each generated page's robots and canonical tags as the source of truth.
  const file = new URL(`.${pathname.replace(/\/?$/, '/')}index.html`, outDir);
  if (!existsSync(file)) return false;
  const html = readFileSync(file, 'utf8');
  const head = html.slice(0, html.indexOf('</head>'));
  return (
    !head.includes('<meta name="robots" content="noindex') &&
    head.includes(`<link rel="canonical" href="${page}"`)
  );
}

// https://astro.build/config
export default defineConfig({
  site: 'https://citevra.ai',
  output: 'static',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', { path: 'zh', codes: ['zh-Hans'] }, 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    react(),
    mdx(),
    {
      name: 'citevra-sitemap-output',
      hooks: {
        'astro:config:done': ({ config }) => {
          outDir = config.outDir;
        },
      },
    },
    sitemap({
      filter: includeInSitemap,
      i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-Hans' } },
    }),
  ],

  // Enable View Transitions
  prefetch: {
    prefetchAll: true,
  },

  build: {
    inlineStylesheets: 'always',
  },

  markdown: {
    shikiConfig: {
      theme: 'dracula',
    },
  },
});
