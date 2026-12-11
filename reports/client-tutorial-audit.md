# 2027机场榜：8大客户端独立专题页验收报告

- **动态路由**：`src/pages/airport-tutorials/clients/[slug].astro`
- **数据来源**：`src/data/tutorial-navigation.ts`（`CLIENT_GUIDES`）
- **构建日期**：2026-12-10

## 一、8 个客户端专题页清单与结构核查

所有 8 个专题页面均完整包含「软件介绍、适用平台、安装准备、安装步骤、订阅导入、基础配置、进阶设置、常见问题、故障排查、相关推荐」模块，且每页关联 3 篇独立实操教程全文。

| 序号 | 客户端名称 | 专题页面 URL | 适用平台 | 配套流程示意图 | 关联教程数 | 构建状态 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Clash Verge Rev | `/airport-tutorials/clients/clash-verge-rev/` | Windows / macOS / Linux | `clash-verge-subscription-flow.svg` | 3 篇 | 已生成并通过 SEO 审计 |
| 2 | Mihomo（原 Clash.Meta） | `/airport-tutorials/clients/mihomo/` | Windows / macOS / Linux | — | 3 篇 | 已生成并通过 SEO 审计 |
| 3 | Shadowrocket（小火箭） | `/airport-tutorials/clients/shadowrocket/` | iOS / iPadOS / macOS | `shadowrocket-subscription-flow.svg` | 3 篇 | 已生成并通过 SEO 审计 |
| 4 | v2rayN | `/airport-tutorials/clients/v2rayn/` | Windows / Linux / macOS | `v2rayn-system-proxy-flow.svg` | 3 篇 | 已生成并通过 SEO 审计 |
| 5 | v2rayNG | `/airport-tutorials/clients/v2rayng/` | Android 手机 / 平板 / TV | `v2rayng-node-setup-flow.svg` | 3 篇 | 已生成并通过 SEO 审计 |
| 6 | sing-box | `/airport-tutorials/clients/sing-box/` | 全平台 (SFI/SFA/SFM) | `sing-box-config-architecture.svg` | 3 篇 | 已生成并通过 SEO 审计 |
| 7 | Stash | `/airport-tutorials/clients/stash/` | iOS / iPadOS / macOS / tvOS | — | 3 篇 | 已生成并通过 SEO 审计 |
| 8 | Surge | `/airport-tutorials/clients/surge/` | macOS / iOS / iPadOS / tvOS | — | 3 篇 | 已生成并通过 SEO 审计 |

## 二、原创操作示意图清单（SVG）

1. `/images/diagrams/clash-verge-subscription-flow.svg` — Clash Verge Rev 安装与订阅导入五步操作流程示意图
2. `/images/diagrams/shadowrocket-subscription-flow.svg` — Shadowrocket 小火箭 iOS 订阅配置四步操作流程示意图
3. `/images/diagrams/v2rayn-system-proxy-flow.svg` — v2rayN Windows 安装与系统代理设置四步操作流程示意图
4. `/images/diagrams/v2rayng-node-setup-flow.svg` — v2rayNG Android 订阅与分应用代理配置流程示意图
5. `/images/diagrams/sing-box-config-architecture.svg` — sing-box 基础配置架构与流量流向示意图

> 所有图片均明确标识为「原创操作流程示意图 / 原创技术原理示意图」，未伪造任何软件真实截图，均附带准确 `alt` 属性并在构建后通过 `astro-postbuild` 自动适配 HTTP 与本地 `file:///` 路径。
