# 2027机场榜：全站内部链接与SEO健康度审计报告

- **审计时间**：2026-12-10
- **审计脚本**：`scripts/audit-site-seo.ts`（`npm run build` 自动执行）、`scripts/validate-keyword-map.ts`、`scripts/sync-articles-to-seo.ts`

## 一、静态HTML与全站内链检查结果

- **静态页面构建数**：124 个静态 HTML 页面（`dist/**/*.html`），包含首页、10 个一级专题枢纽页、86 篇专题文章页、23 篇品牌资料型评测页及 404/辅助页。
- **全站 SEO 审计（`audit-site-seo.ts`）**：
  - **Title 与 Meta Description 唯一性**：124/124 页面通过。
  - **唯一 H1 与结构化数据（JSON-LD）**：124/124 页面通过。
  - **Canonical 标签与域名一致性**：全部规范指向 `https://2027tizibang.click`。
  - **断链检查（Broken Links）**：**0 个死链**。
  - **孤立页面检查（Orphan Pages）**：**0 个孤立页面**。
- **Pagefind 全文搜索索引**：成功索引 **124 个页面**、**43,925 个词条**。

## 二、关键词数据库与看板同步状态

- **关键词总数（`validate-keyword-map.ts`）**：237 条关键词（一级 10 条、二级 75 条、三级 152 条），全部对应唯一 URL，**0 个 URL 冲突，0 个警告**。
- **生产看板同步（`generate-dashboard.ts`）**：已同步更新 `docs/seo/content-production-dashboard.{md,csv,json}`。
- **搜索监控初始化（`init-ranking-tracker.ts`）**：已同步初始化 `docs/seo/ranking-tracker.json`（237 条，状态严格标记「待接入」）。
