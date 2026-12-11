# 2027机场榜 — SEO 战略总纲（Keyword Strategy）

## 1. 项目定位与核心目标

- **项目名称**：2027机场榜
- **第一核心关键词**：`机场推荐`（目标 URL：`/airport-recommendation/`）
- **主推品牌**：闪电鼠
- **目标搜索引擎**：Google、Bing
- **扩展方向**：GEO（生成式引擎优化）、AEO（答案引擎优化）、AI 搜索引用友好
- **核心原则**：长期运营的原创中文评测与知识内容平台，拒绝采集、拒绝堆砌关键词、拒绝伪造测速与评价数据。

## 2. 三级关键词架构（Hub & Spoke 主题集群）

全站采用“一级专题页（Pillar）→ 二级分类页（Cluster）→ 三级长尾文章（Spoke）→ 品牌实体资料（Entity）→ 横向对比工具（Tool）”的五层联动结构：

1. **一级核心专题（10大主题）**
   - `/airport-recommendation/` — 机场推荐（P0，全站核心枢纽）
   - `/airport-ranking/` — 机场排行榜
   - `/airport-reviews/` — 机场评测
   - `/airport-pricing/` — 机场价格
   - `/airport-network/` — 机场线路
   - `/airport-speed-test/` — 机场测速
   - `/airport-tutorials/` — 机场使用教程
   - `/airport-knowledge/` — 机场知识百科
   - `/airport-risk-guide/` — 机场避坑与风险
   - `/vpn-guide/` — VPN推荐与对比

2. **二级分类关键词（P1）**
   - 围绕需求场景（便宜、稳定、新手、性价比、多设备、月付、大流量、专线）、榜单维度、品牌单评、价格模型、线路协议、测速维度、客户端教程、百科协议、风险防护与 VPN 对比展开。

3. **三级长尾关键词（P2 / P3）**
   - 针对具体用户痛点、排错问题、对比问题与计算方法进行精准解答，直接服务 AEO/GEO 的问答摘要提取。

## 4. 搜索量与竞争度数据纪律

- 在未接入真实 Google Search Console / Keyword Planner / Ahrefs / Semrush 导出数据前，所有关键词的 `search_volume` 与 `keyword_difficulty` 严格标记为 `未知`。
- 严禁编造任何估算搜索量、点击量或难度分数。

## 5. 防内耗（Cannibalization）与质量门槛

- 每个独立 URL 仅绑定**唯一主要关键词**。
- 同义词、近义词或搜索意图完全一致的词条，合并为同一 URL 的 `secondary_keywords`，不拆分重复页面。
- 构建前由 `scripts/validate-keyword-map.ts` 强制校验：发现 URL 冲突立即阻断构建。
