import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://pondlytech.com',
  trailingSlash: 'ignore',
  ...(process.env.NODE_ENV === 'production' ? { adapter: cloudflare() } : {}),
  integrations: [
    mdx(),
    react(),
    keystatic(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', th: 'th', zh: 'zh-Hans' },
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'th', 'zh'],
    routing: { prefixDefaultLocale: true },
  },
  redirects: { '/': '/en/' },
});
