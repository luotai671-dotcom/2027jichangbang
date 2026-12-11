# 关键词扩展与合并规则（Keyword Expansion Rules）

## 1. 扩展维度

围绕每一个一级主题与二级分类，按以下 6 个维度持续挖掘三级长尾词：

1. **预算与计费**：月付、年付、季付、按量付费、低预算、优惠码、续费涨价、成本计算。
2. **场景与人群**：新手入门、流媒体解锁、跨境办公、游戏低延迟、多设备家庭共享、移动端/PC端。
3. **线路与协议**：IEPL、IPLC、BGP、中转、直连、原生IP、VLESS、Trojan、Shadowsocks、Hysteria 2。
4. **客户端与排错**：Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、sing-box、订阅导入、更新失败、节点超时。
5. **性能与评测**：晚高峰测速、延迟测试、丢包率、流媒体测试、长期稳定性。
6. **风险与合规**：跑路特征、免费机场风险、退款政策、隐私日志、服务异常应急。

## 2. 合并与建页决策树（防止关键词内耗）

```text
新发现关键词 K
  ├─ 搜索意图与现有某页面 P 完全相同？
  │    └─ 是 → 合并进页面 P 的 `secondary_keywords`，不新建 URL。
  ├─ K 是独立的用户问题 / 独立比较维度 / 独立品牌？
  │    ├─ 是 → 分配唯一 `keyword_id` 与唯一 `target_url`，加入 `keyword-map.json`。
  │    └─ 否 → 归入上级专题页的 FAQ 章节。
```

## 3. 命名与路径规范

- **URL 全部使用小写英文与连字符（kebab-case）**，以 `/` 结尾，例如：`/airport-recommendation/cheap-airports/`。
- **ID 规范**：`KW-L1-01`（一级）、`KW-L2-001`（二级）、`KW-L3-001`（三级）。
- **同步机制**：任何新增或修改仅在 `docs/seo/keyword-map.json` 中进行，随后运行 `npm run seo:dashboard` 与 `npm run seo:validate` 自动同步 CSV 与内容生产看板。
