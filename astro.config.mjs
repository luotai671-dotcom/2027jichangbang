import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '') || 'https://2027jichangbang.top';

export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    vue()
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
