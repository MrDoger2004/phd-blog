import { config, collection, singleton, fields } from '@keystatic/core';

// 该配置会同时在服务器(API)和浏览器(后台界面)中加载。
// 浏览器里没有 process,因此这里做环境安全判断,避免 ReferenceError。
const env = typeof process === 'undefined' ? {} : (process.env ?? {});
const isLocal = import.meta.env.DEV || import.meta.env.PUBLIC_KEYSTATIC_MODE === 'local';

// 部署时在 Cloudflare 环境变量里设置 KEYSTATIC_REPO=你的用户名/phd-blog
const repo = env.KEYSTATIC_REPO ?? 'your-github-username/phd-blog';

const imageConfig = { directory: 'public/images', publicPath: '/images/' };

export default config({
  storage: isLocal ? { kind: 'local' } : { kind: 'github', repo },
  ui: {
    brand: { name: '我的博士日志' },
    navigation: {
      content: ['posts'],
      settings: ['about'],
    },
  },
  collections: {
    posts: collection({
      label: '博文',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: 'mdx',
      entryLayout: 'content',
      columns: ['title', 'status', 'date'],
      fields: {
        title: fields.text({ label: '标题', validation: { isRequired: true } }),
        date: fields.date({ label: '日期', defaultValue: { kind: 'today' } }),
        excerpt: fields.text({
          label: '摘要',
          multiline: true,
          description: '显示在首页文章列表里的简短介绍',
        }),
        tags: fields.array(fields.text({ label: '标签' }), {
          label: '标签',
          itemLabel: (props) => props ?? '标签',
        }),
        heroImage: fields.image({ label: '封面图(可选)', ...imageConfig }),
        status: fields.select({
          label: '发布状态',
          options: [
            { label: '草稿', value: 'draft' },
            { label: '已发布', value: 'published' },
          ],
          defaultValue: 'draft',
        }),
        body: fields.document({
          label: '正文',
          formatting: true,
          dividers: true,
          links: true,
          tables: true,
          images: imageConfig,
        }),
      },
    }),
  },
  singletons: {
    about: singleton({
      label: '关于我',
      path: 'src/content/about',
      format: 'mdx',
      fields: {
        body: fields.document({
          label: '内容',
          formatting: true,
          links: true,
          tables: true,
          images: imageConfig,
        }),
      },
    }),
  },
});