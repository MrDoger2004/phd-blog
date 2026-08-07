import { defineMiddleware } from 'astro:middleware';

// Decap CMS 会相对当前页面地址请求 config.yml;
// 若访问 /admin(不带斜杠),它会请求 /config.yml 导致 404,
// 因此统一把 /admin 重定向到 /admin/。
export const onRequest = defineMiddleware((context, next) => {
  if (context.url.pathname === '/admin') {
    return context.redirect('/admin/', 301);
  }
  return next();
});
