import { defineMiddleware } from 'astro:middleware';

/** Admin pages: never cached, never indexed, never framed, no Referer sent. */
const PRIVATE = /^\/admin(\/|$)/;

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  if (!PRIVATE.test(ctx.url.pathname)) return res;
  res.headers.set('Cache-Control', 'no-store');
  res.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.headers.set('Referrer-Policy', 'no-referrer');
  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Content-Security-Policy', "frame-ancestors 'none'; form-action 'self'; base-uri 'self'; object-src 'none'");
  return res;
});
