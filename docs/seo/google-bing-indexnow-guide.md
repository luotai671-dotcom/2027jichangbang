# Google Search Console、Bing Webmaster Tools、IndexNow 与 Cloudflare Pages 上线指南

## 一、当前预览阶段配置（正式域名未确定）

- **构建命令**：`npm run build`
- **输出目录**：`dist`
- **环境变量**：
  - `NODE_VERSION=22`
  - `SITE_URL`：留空（不设置）
- **预览阶段保护机制**：
  - 所有 HTML 页面自动输出 `<meta name="robots" content="noindex, nofollow" />`，且不输出 `<link rel="canonical" />`。
  - `dist/robots.txt` 自动写入 `Disallow: /`。
  - `dist/_headers` 自动下发 `X-Robots-Tag: noindex, nofollow`。
  - 不生成正式 `sitemap-index.xml`，防止临时 `pages.dev` 域名被搜索引擎误收录。

---

## 二、正式域名确定后的上线步骤

1. **Cloudflare Pages 绑定域名**：
   - 在 Cloudflare Pages 项目设置中绑定自定义正式域名并配置 DNS、强制启用 HTTPS。
   - 在环境变量中添加：`SITE_URL=https://你的正式域名`（末尾不加斜杠）。
   - 在服务端环境变量中添加：`INDEXNOW_KEY=<你的32位十六进制密钥>`（**严禁**写入前端代码或 `PUBLIC_` 变量）。
2. **重新构建生产版本**：
   - 触发 Cloudflare Pages 重新构建（`npm run build`）。
   - 构建脚本将自动：
     - 为所有 95 个静态页面生成正式 `<link rel="canonical" />` 与 `og:url`。
     - 生成正式 `dist/sitemap-index.xml` 与 `dist/sitemap-0.xml`。
     - 生成允许抓取的 `dist/robots.txt`（附带 `Sitemap:` 指向）。
     - 在 `dist/<INDEXNOW_KEY>.txt` 写入 IndexNow 密钥验证文件。
3. **接入 Google Search Console**：
   - 添加资源并选择 DNS TXT 记录验证域名所有权。
   - 在「站点地图」中提交 `https://你的正式域名/sitemap-index.xml`。
   - 使用「网址检查」抽检 `/`、`/airport-recommendation/`、`/airport-reviews/shandianshu/` 等核心 URL。
4. **接入 Bing Webmaster Tools 与 IndexNow**：
   - 可通过 GSC 一键导入或 DNS 验证站点。
   - 提交 `https://你的正式域名/sitemap-index.xml`。
   - 在安全服务端环境运行 `npx tsx scripts/indexnow-submit.ts` 推送全站更新 URL 至 IndexNow。
   - 注意：IndexNow 返回 HTTP 200 仅代表已接收通知，必须等待 Bing 实际抓取并出现索引证据后，才可将看板 `收录状态` 改为 `已收录`。
