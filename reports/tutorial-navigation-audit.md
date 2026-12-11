# 2027机场榜：使用教程导航页验收报告

- **目标页面**：`/airport-tutorials/`（`src/pages/airport-tutorials/index.astro`）
- **核心组件**：`src/components/navigation/TutorialPortalNav.astro`
- **数据源**：`src/data/tutorial-navigation.ts`
- **构建日期**：2026-12-10

## 一、导航页架构与交互功能核查

1. **PC端三栏门户布局**（`lg:grid-cols-[1fr_3fr_1fr]`）：
   - **左侧粘性目录**：展示 10 大一级教程栏目与对应子入口及 8 大教程正文直达锚点；支持单个展开/收起、一键「全部收起 / 全部展开」、点击高亮及 `IntersectionObserver` 滚动高亮同步。
   - **中间主体区域**：
     - 唯一 `H1`：`机场使用教程与客户端配置指南`。
     - 集成项目现有全站 **Pagefind** 实时检索组件（`<PagefindBox />`），并支持 10 大教程栏目的即时关键词筛选。
     - 8 大客户端独立专题快捷入口卡片。
     - 10 大一级教程栏目分类索引与实操教程全文直达链接。
     - **直接在首页呈现的 8 大主体内容模块**：机场使用完整流程（7步）、不同设备客户端选择对照表、主流客户端功能区别表、订阅链接使用指南、代理模式使用指南、节点选择与连接测试、常见错误处理对照表、新手常见问题 FAQ（15 问）。
   - **右侧快速导航**：包含热门实操教程、8 大客户端专题标签、常见故障排查中心、机场选型参考及「返回顶部」按钮。
2. **移动端适配**：顶部横向可滚动栏目胶囊导航 + 可展开折叠的完整目录面板 + 单列内容流，保留深色/浅色主题切换。

## 二、10 个一级教程栏目核查

| 编号 | 一级栏目 | 目标锚点 | 子主题数 | 关联实操文章数 |
| :--- | :--- | :--- | :--- | :--- |
| `01` | 新手入门教程 | `#tut-01-beginner` | 5 | 3 |
| `02` | Clash客户端教程 | `#tut-02-clash` | 6 | 3 |
| `03` | Shadowrocket小火箭教程 | `#tut-03-shadowrocket` | 6 | 3 |
| `04` | Windows客户端教程 | `#tut-04-windows` | 6 | 3 |
| `05` | Android客户端教程 | `#tut-05-android` | 6 | 3 |
| `06` | sing-box与Stash教程 | `#tut-06-singbox-stash` | 6 | 3 |
| `07` | 订阅与节点管理 | `#tut-07-subscription` | 6 | 3 |
| `08` | 规则分流与网络配置 | `#tut-08-rules` | 6 | 3 |
| `09` | AI工具使用教程 | `#tut-09-ai` | 5 | 3 |
| `10` | 常见故障与解决方案 | `#tut-10-troubleshooting` | 6 | 3 |

## 三、SEO 与构建状态

- **Title**：`2027机场使用教程 - Clash、小火箭、v2rayN客户端配置指南`
- **Canonical**：`https://2027tizibang.click/airport-tutorials/`
- **结构化数据**：`Organization`、`WebSite`、`BreadcrumbList`、`CollectionPage`
- **构建验收**：`npm run check`（0 errors）、`npm run build`（137 pages, 0 broken links, 0 orphan pages）全部通过。
