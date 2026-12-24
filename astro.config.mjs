import { remarkReadingTime } from './src/utils/readingTime';
import cloudflare from '@astrojs/cloudflare';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import expressiveCode from 'astro-expressive-code';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare({
    imageService: 'passthrough',
    remoteBindings: false
  }),
  integrations: [
    react(),
    sitemap(),
    expressiveCode({
      themes: ['github-light', 'github-dark'],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => `[class~='dark']`
    }),
    mdx()
  ],
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'localhost', port: '4321', pathname: '/**' },
      { protocol: 'https', hostname: 'yomis.blog', pathname: '/**' },
      { protocol: 'https', hostname: 'draft.yomis.blog', pathname: '/**' }
    ]
  },
  markdown: {
    processor: unified({ remarkPlugins: [remarkReadingTime] })
  },
  vite: {
    plugins: [tailwindcss()]
  },
  compressHTML: true,
  redirects: {
    '/rss': {
      status: 302,
      destination: '/rss.xml'
    }
  },
  output: 'static',
  site: 'https://yomis.blog/'
});
