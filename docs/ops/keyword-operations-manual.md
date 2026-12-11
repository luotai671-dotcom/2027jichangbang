# 关键词持续运营手册

## 新关键词准入流程
1. 判断归属的一级主题与二级分类。
2. 分析三级搜索意图（信息型 / 商业调查型 / 交易型 / 导航型 / 比较型 / 问题解决型）。
3. 检索 `docs/seo/keyword-map.json` 是否已有相同意图页面；若相同则合并进 `secondary_keywords`，不得重复建页。
4. 若具备独立搜索意图，分配唯一 `keyword_id` 与唯一 `target_url` 写入 `docs/seo/keyword-map.json`。
5. 运行 `npm run seo:dashboard` 与 `npm run seo:validate` 同步看板并校验 0 冲突。
