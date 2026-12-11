# Google Search Console 接入指南

> 前提：正式域名确定并在 Cloudflare Pages 绑定完成，且环境变量 `SITE_URL` 已设置为正式 HTTPS 域名后执行。

1. 登录 Google Search Console，选择「网域（Domain）」或「网址前缀（URL Prefix）」方式添加站点。
2. 在 Cloudflare DNS 添加对应的 TXT 验证记录完成所有权验证。
3. 在「站点地图（Sitemaps）」中提交 `sitemap.xml`（仅在设置 `SITE_URL` 后生成）。
4. 使用「网址检查」抽检 `/airport-recommendation/` 及核心二级/三级页面，确认渲染 HTML、Canonical 与 JSON-LD 无异常。
5. 定期导出搜索表现报告并更新 `docs/seo/ranking-tracker.json`；取得真实索引证据后，使用 `npm run seo:update -- --id KW-L1-01 --content-status 已收录 --evidence "GSC 2027-xx-xx 已编入索引"` 更新看板。
