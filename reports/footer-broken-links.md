# 2027机场榜：全站内部链接与死链检查报告

- **检查日期**：2026-12-10
- **检查工具**：`scripts/audit-site-seo.ts`（对 `dist/` 全部 172 个静态 HTML 页面逐一解析 `<a href="...">`）

---

## 一、死链与孤立页面检查结果

- **审计页面总数**：**172** 页
- **404 / 失效内部链接数**：**0**
- **孤立页面（无站内入链）数**：**0**

---

## 二、页脚新增链接有效性逐项核对

页脚五大栏目共 27 条分类/服务链接与 4 条栏目「查看全部」枢纽链接，均已在 `dist/` 中确认存在对应静态文件：

1. **第二栏（机场推荐）**：`/airport-recommendation/`、`/airport-recommendation/beginner-first-day-checklist/`、`/airport-speed-test/peak-hour-stability-method/`、`/airport-recommendation/value-criteria/`、`/airport-recommendation/cheap-vs-premium-airports/`、`/airport-ranking/dedicated/` — **全部有效**。
2. **第三栏（排行榜与品牌评测）**：`/airport-ranking/`、`/airport-reviews/brands-overview-23/`、`/airport-reviews/shandianshu/`、`/airport-reviews/comparison-23/`、`/airport-reviews/how-to-analyze-public-brand-data/`、`/airport-reviews/how-to-judge-review-evidence/`、`/airport-reviews/` — **全部有效**。
3. **第四栏（价格、线路与教程）**：`/airport-pricing/`、`/airport-pricing/monthly-vs-annual/`、`/airport-network/iepl-vs-iplc/`、`/airport-tutorials/clients/clash-verge-rev/`、`/airport-tutorials/clients/shadowrocket/`、`/airport-tutorials/clients/v2rayn/`、`/airport-tutorials/` — **全部有效**。
4. **第五栏（避坑与网站服务）**：`/airport-risk-guide/`、`/airport-risk-guide/privacy-protection-while-proxying/`、`/airport-risk-guide/sudden-connection-failure-debug/`、`/about/`、`/contact/`、`/privacy/`、`/disclaimer/`、`/changelog/`、`/sitemap.xml` — **全部有效**。
