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
  // 'directory' (about/index.html), not 'file' (about.html): with 'file',
  // /practice-areas.html sits beside a /practice-areas/ folder and the Node
  // server resolves the folder first, so the index pages returned 404.
  build: { format: 'directory', inlineStylesheets: 'auto' },
  // Hosts the server may trust from Host / X-Forwarded-* headers. Without this
  // Astro treats every request as coming from "localhost", so on the live domain
  // every form POST fails Astro's same-origin check (403), rate limits can't see
  // the visitor's IP, and the admin cookie isn't marked Secure. Add a staging
  // host at build time with ALLOWED_HOSTS=staging.example.com (comma-separated).
  security: {
    allowedDomains: ['jandaassociates.in', 'www.jandaassociates.in', ...(process.env.ALLOWED_HOSTS ?? '').split(',').map((h) => h.trim()).filter(Boolean)]
      .map((hostname) => ({ hostname, protocol: 'https' })),
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [sitemap({ filter: (page) => !/^\/(api|admin|feedback)(\/|$)/.test(new URL(page).pathname), lastmod: new Date() })],
  devToolbar: { enabled: false },
});
