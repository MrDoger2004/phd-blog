// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import node from '@astrojs/node';
import cloudflare from '@astrojs/cloudflare';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 本地开发用 Node 适配器;部署到 Cloudflare 时构建命令设为: DEPLOY_TARGET=cloudflare npm run build
const adapter =
  process.env.DEPLOY_TARGET === 'cloudflare'
    ? cloudflare()
    : node({ mode: 'standalone' });

export default defineConfig({
  site: 'https://phd-blog.990363992.workers.dev',
  adapter,
  integrations: [mdx()],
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
