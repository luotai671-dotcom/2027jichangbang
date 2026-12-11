# 2027机场榜：23家品牌独立测评差异化审计报告

- **审计时间**：2026-12-10
- **数据源**：`src/data/services.json`（23 家品牌）
- **测评文件目录**：`src/content/reviews/*.md`（23 篇）
- **审计脚本**：`scripts/validate-brand-data.ts`、`scripts/validate-brand-ranking.ts`、`scripts/check-referral-links.ts`、`scripts/check-review-word-count.ts`、`scripts/check-duplicate-content.ts`

## 一、品牌数据与固定排位保护校验

- **品牌数量**：23 家完整保留（`#1 闪电鼠` 至 `#23 瞬云`）。
- **固定商业展示顺序**：`validate-brand-ranking.ts` 通过，1–23 位 `rank` 与 `displayOrder` 连续且无变动。
- **推广链接与参数完整性**：`check-referral-links.ts` 通过，23 条 `referralUrl`（含 Hash `#/?code=`、参数及大小写）、`discountCode` 与 `priceFrom` 与原始数据逐字符一致。
- **主推品牌与披露**：首页与测评页均明确标注「商业展示顺序，不代表客观实测排名」及商业推广披露。

## 二、23 篇独立测评字数与差异化审计

- **纯中文正文统计（`check-review-word-count.ts`）**：23 篇品牌测评全部 `>= 2,000` 汉字，通过率 **23/23**。
- **有效正文深度统计（`countEffectiveArticleChars`）**：**min = 2,608，max = 2,772，below1800 = 0**。
- **差异化与防模板检测（`check-duplicate-content.ts`）**：
  - 23 家首页独立摘要均不重复（23 unique summaries）。
  - 23 篇独立测评之间 **0 篇克隆**（最大 Jaccard 相似度为 `60.0%`，出现在参数结构相近的 `鲲鹏加速` vs `光速云` 之间，低于判定克隆阈值）。
- **评测分类与事实边界**：23 篇品牌页均严格标记为「资料型评测」，重点基于各自起步价（8–30 元）、线路声明（IEPL/IPLC/内网专线/待核实）、VLESS 协议及优惠码展开差异化分析，缺失的流量额度、节点数、延迟与退款细则均保留「待核实」清单，零虚构跑分与评价。
