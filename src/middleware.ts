import { defineMiddleware } from 'astro:middleware';

// Keep the admin UI and its API out of search indexes (Worker responses ignore public/_headers).
export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  if (/^\/(api\/)?keystatic(\/|$)/.test(ctx.url.pathname)) {
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return res;
});
