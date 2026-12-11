# 2027机场榜

原创中文机场推荐、线路科普、客户端教程与透明评测平台（VitePress + Vue 3 + TypeScript + Pagefind）。

## 常用命令

```bash
npm run dev           # 本地开发预览
npm run seo:dashboard # 从 docs/seo/keyword-map.json 同步生成看板与 CSV
npm run seo:validate  # 校验关键词与 URL 冲突（冲突时阻断构建）
npm run build         # 校验 + 构建静态站点 (.vitepress/dist) + 生成 Pagefind 全文索引
```

## Cloudflare Pages 部署配置

- **构建命令**：`npm run build`
- **输出目录**：`.vitepress/dist`
- **环境变量**：`SITE_URL`（正式域名确定后设置，例如 `https://example.com`；未设置时自动启用 `noindex` 策略且不生成生产 Canonical 与 Sitemap）
