# 内容更新与状态流转手册

## 状态机规范
`待研究` → `已完成关键词分析` → `待撰写` → `已生成内容` → `待人工审核` → `已发布` → `已提交搜索引擎` → `已收录（必须附带真实证据）` → `待更新`

## 常用维护命令
- 检查过期内容（例如超过 90 天未更新的已发布页面）：
  ```bash
  npx tsx scripts/update-keyword-status.ts --check-stale --days 90
  ```
- 人工审核通过并正式发布某篇文章后更新状态：
  ```bash
  npm run seo:update -- --id KW-L1-01 --content-status 已发布
  ```
- 取得真实收录证据后更新收录状态：
  ```bash
  npm run seo:update -- --id KW-L1-01 --content-status 已收录 --evidence "GSC 索引截图/报告日期"
  ```
