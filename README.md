# 我的博士日志

一个基于 Astro + Keystatic 的个人博客。浏览器后台写作,支持图片、表格、LaTeX 公式,部署到 Cloudflare(免费)。

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:4321 查看网站,http://localhost:4321/keystatic 进入写作后台(本地模式直接读写文件,无需登录)。

```bash
npm run build   # 本地构建(Node 适配器)
npm run preview # 预览构建结果
```

## 部署步骤(一次性配置,约 20 分钟)

> 部署到 Cloudflare 时构建命令使用 `DEPLOY_TARGET=cloudflare npm run build`(本地默认用 Node 适配器,避免开发时兼容问题)。

### 1. 创建 GitHub 仓库并推送

1. 在 GitHub 新建仓库,名字建议 `phd-blog`(公开或私有均可)
2. 在本项目目录执行:

```bash
git remote add origin https://github.com/你的用户名/phd-blog.git
git push -u origin main
```

### 2. 创建 GitHub OAuth App(用于后台登录)

1. GitHub → Settings → Developer settings → **OAuth Apps** → New OAuth App
2. 填写:
   - Application name: 任意,如 `phd-blog-keystatic`
   - Homepage URL: 你的站点地址,如 `https://phd-blog.你的子域.workers.dev`
   - Authorization callback URL:`https://phd-blog.你的子域.workers.dev/api/keystatic/github/oauth/callback`
3. 创建后记下 **Client ID** 和 **Client Secret**

### 3. 部署到 Cloudflare Workers(免费)

本项目构建后是“Worker + 静态资源”结构(项目根目录的 `wrangler.json` 已自动生成)。推荐用 **Workers Builds**(无需命令行):

1. 注册/登录 [Cloudflare](https://dash.cloudflare.com)(免费)
2. Workers & Pages → 创建 Worker → 选 **Builds**(Git 集成),连接 `phd-blog` 仓库
3. 构建设置:
   - Build command:`DEPLOY_TARGET=cloudflare npm run build`
   - 其他按默认(它会读取 `wrangler.json`,部署 `dist/server/entry.mjs` + `dist/client`)
4. 部署完成得到 `https://phd-blog.你的子域.workers.dev` 这样的地址

备选:本地安装 wrangler 后 `npx wrangler deploy`(需要 API Token)。

### 4. 设置环境变量

在 Workers Builds 项目 → Settings → Variables and Secrets 添加:

| 变量 | 值 |
| --- | --- |
| `KEYSTATIC_GITHUB_CLIENT_ID` | 第 2 步的 Client ID |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | 第 2 步的 Client Secret(Secret) |
| `KEYSTATIC_SECRET` | 一串随机长字符串(用 `openssl rand -hex 32` 生成) |
| `KEYSTATIC_REPO` | `你的用户名/phd-blog` |

> 另外在项目 `astro.config.mjs` 里把 `site` 改成你的正式地址,再推送一次触发重新构建。

### 5. 开始使用

- 访问 `https://你的站点/keystatic` → 用 GitHub 登录
- 写文章:博文 → 新建 → 填标题/日期/摘要/标签/状态 → 正文支持图片、表格、公式
- 点“保存”即提交到 GitHub,站点自动重新构建发布
- 草稿状态的文章不会出现在网站上

## 写作说明

- **公式**:正文里写 `$E=mc^2$`(行内)或 `$$...$$`(独立公式),用 LaTeX 语法
- **图片**:编辑正文时直接拖入,或设置封面图
- **表格**:编辑器中直接插入表格
- **草稿与发布**:状态选“草稿”只保存不上线,选“已发布”即上线

## 以后想迁移 / 换域名

内容全部是 `src/content/` 下的 Markdown/MDX 文件 + 静态站点,换任何托管平台(付费 Cloudflare、Vercel、国内服务器)都只是重新连接构建,零迁移成本。