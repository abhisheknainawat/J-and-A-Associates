// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';

export default defineConfig({
  site: 'https://jandaassociates.in',
  trailingSlash: 'never',
  // Every page is still prerendered to static HTML. Only routes that opt out
  // (`export const prerender = false`, i.e. /api/meeting-request) run on the
  // server. The Node adapter is for local testing; swap it for the host's
  // adapter (Netlify, Vercel, Cloudflare) once hosting is chosen.
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  build: { format: 'file', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [sitemap({ filter: (page) => !/^\/(api|admin|feedback)(\/|$)/.test(new URL(page).pathname), lastmod: new Date() })],
  devToolbar: { enabled: false },
});
