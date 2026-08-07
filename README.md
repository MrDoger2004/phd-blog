# 我的博士日志

一个基于 Astro 的个人博客,带浏览器写作后台(Decap CMS)。支持图片、表格、LaTeX 公式,部署到 Cloudflare(免费)。

## 本地写作与预览

需要两个终端窗口:

```bash
# 窗口 1:启动网站(开发服务器)
npm run dev

# 窗口 2:启动写作后台的本地代理
npm run admin
```
- 网站预览:http://localhost:4321
- **写作后台:http://localhost:4321/admin**(本地模式,无需登录,保存直接写入项目文件)
- 网站正式地址:https://phd-blog.990363992.workers.dev

## 写作说明

- **新建文章**:后台 → 博文 → 新建 → 填标题/日期/摘要/标签/封面图/状态 → 正文写 Markdown
- **图片**:正文工具栏或“封面图”字段直接上传,保存到 `public/images/`
- **表格**:正文里用 Markdown 表格语法
- **公式**:正文里写 `$E=mc^2$`(行内)或 `$$...$$`(独立公式),LaTeX 语法,网站用 KaTeX 渲染
- **草稿与发布**:状态选“草稿”只保存不上线;选“已发布”会出现在首页
- 保存后文章直接写入 `src/content/posts/`,刷新网站即可看到

## 发布到网上

### 1. 创建 GitHub 仓库并推送

```bash
git remote add origin https://github.com/你的用户名/phd-blog.git
git push -u origin main
```

### 2. 部署到 Cloudflare Workers(免费)

1. 注册/登录 [Cloudflare](https://dash.cloudflare.com)
2. Workers & Pages → 创建 Worker → **Builds**(Git 集成),连接 `phd-blog` 仓库
3. Build command:`DEPLOY_TARGET=cloudflare npm run build`(其他按默认,读取 `wrangler.json`)
4. 部署完成得到 `https://phd-blog.你的子域.workers.dev`
5. 在 `astro.config.mjs` 把 `site` 改成你的正式地址,再推送一次

### 3. 日常发布流程

本地写完后,推送 GitHub 即自动更新网站:

```bash
git add -A
git commit -m "新文章"
git push
```

## 以后想迁移 / 换域名

内容全部是 `src/content/` 下的 Markdown 文件 + 静态站点,换任何托管平台都只是重新连接构建,零迁移成本。
