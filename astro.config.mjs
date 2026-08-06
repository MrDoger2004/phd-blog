// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import node from '@astrojs/node';
import cloudflare from '@astrojs/cloudflare';
import keystatic from '@keystatic/astro';
import { unified } from '@astrojs/markdown-remark';
import { fileURLToPath } from 'node:url';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 本地开发用 Node 适配器(Cloudflare 适配器在 dev 模式下有兼容问题)
// 部署到 Cloudflare 时构建命令设为: DEPLOY_TARGET=cloudflare npm run build
const adapter =
  process.env.DEPLOY_TARGET === 'cloudflare'
    ? cloudflare()
    : node({ mode: 'standalone' });

// 部署到 Cloudflare Pages 后,把 site 换成你的正式地址(默认 xxx.pages.dev)
export default defineConfig({
  site: 'https://phd-blog.pages.dev',
  adapter,
  integrations: [react(), mdx(), keystatic()],
  vite: {
    optimizeDeps: {
      exclude: ['@keystatic/core', '@keystatic/core/ui'],
      // 这些是 CJS 老库,强制预打包以生成正确的 ESM 互操作(否则浏览器加载会报错)
      include: [
        'direction',
        'debug',
        'brace-expansion',
        'acorn-jsx',
        '@sindresorhus/slugify',
        'use-sync-external-store',
        'use-sync-external-store/shim',
        '@markdoc/markdoc',
      ],
    },
    resolve: {
      alias: {
        // slate-react 引用 CJS 版 lodash,用 ESM 版替代以修复浏览器兼容
        'lodash/debounce': 'lodash-es/debounce.js',
        'lodash/throttle': 'lodash-es/throttle.js',
        // react-aria/react-stately 直接引用 CJS shim,桥接到本地 ESM 版本(两种路径写法都覆盖)
        'use-sync-external-store/shim$': fileURLToPath(
          new URL('./src/vendor/use-sync-external-store-shim.mjs', import.meta.url),
        ),
        'use-sync-external-store/shim/index.js$': fileURLToPath(
          new URL('./src/vendor/use-sync-external-store-shim.mjs', import.meta.url),
        ),
      },
    },
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});