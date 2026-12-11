# Bing Webmaster Tools 接入指南

1. 登录 Bing Webmaster Tools，可通过「从 Google Search Console 导入」或手动添加 Cloudflare DNS 记录验证站点。
2. 在「Sitemaps」页面提交 `${SITE_URL}/sitemap.xml`。
3. 配合环境变量 `INDEXNOW_KEY` 启用 IndexNow，加快新发布与更新页面的发现速度。
4. 定期检查「抓取控制」「站点扫描」中的 404、重定向链与重复 Meta 告警。
