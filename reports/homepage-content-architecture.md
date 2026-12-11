# 2027机场榜 · 第一阶段：首页 20 大内容矩阵规划与架构升级报告

- **项目名称**：2027机场榜
- **正式域名**：`https://2027tizibang.click`
- **编制日期**：2026-12-10
- **阶段定位**：第一阶段（全站代码审查 + 去重指纹校验 + 20 大内容板块与 68 篇矩阵文章规划）。本阶段不修改任何既有 URL、品牌数据、推广链接或正文章节，等待确认后进入第二阶段开发。

---

## 一、全站代码审查结果（当前技术栈与架构基线）

### 1.1 技术栈与项目目录
- **框架与构建**：Astro `5.7.10`（静态输出 `output: 'static'`、`trailingSlash: 'always'`）+ TypeScript `5.7.2` + Tailwind CSS `4.1.4` + `@astrojs/mdx` + `@astrojs/vue` + `@astrojs/sitemap` + Pagefind `1.6.0`。
- **部署目标**：Cloudflare Pages（`wrangler.toml` 配置 `pages_build_output_dir = "dist"`，构建命令 `npm run build`）。
- **核心目录**：
  - `src/pages/`：首页 `index.astro`、10 个一级主题页（`/airport-recommendation/` 等）、动态专题路由 `[category]/[slug].astro`、动态品牌测评路由 `airport-reviews/[slug].astro`、`404.astro`。
  - `src/components/`：`HeaderNav.astro`、`SiteFooter.astro`、`PagefindBox.astro`、`BrandCard.astro`、`BrandRankingSection.astro`、`HomeSectionBlock.astro`、`SeoHead.astro`。
  - `src/data/`：`services.json`（23 家品牌固定排名与推广链接）、`brand-summaries.json`、`articles.json`（60 篇既有专题文章）、`homepage-sections.json`（20 板块索引）。
  - `src/content/`：`articles/*.md`（60 篇，正文 1500–1699 纯中文字符）、`reviews/*.md`（23 篇，正文 2821–2991 纯中文字符）。
  - `src/styles/`：`global.css` 与 `responsive.css`。

### 1.2 现有导航、主题样式与 SEO / Sitemap 审查发现
1. **顶部导航与搜索**：`HeaderNav.astro` 与 `PagefindBox.astro` 工作正常，支持站内全文检索（当前索引 95 页、27,228 词条）。
2. **主题样式**：`src/styles/global.css` 目前仅定义了浅色主题 `:root` 变量（`--surface-bg: #f8fafc`、`--brand-primary: #0891b2`），**尚未提供深色模式（Dark Mode）切换变量与样式**；升级时需在保留浅色基线的前提下平滑兼容 `prefers-color-scheme: dark` 或显式主题切换，不破坏现有排版。
3. **SEO TDK 与 Sitemap**：
   - `SeoHead.astro` 已实现独立 Title、Meta Description、Open Graph 与 JSON-LD（`Organization`、`WebSite`、`BreadcrumbList`、`Article`）。
   - `astro.config.mjs` 通过 `process.env.SITE_URL` 控制 `@astrojs/sitemap` 与 Canonical 输出；当前 `SITE_URL` 尚未注入正式域名 `https://2027tizibang.click`，因此在正式部署阶段需配置 `SITE_URL=https://2027tizibang.click` 以启用正式 `sitemap-index.xml`、Canonical 与 `robots.txt`。
4. **首页文案待升级点**：`src/pages/index.astro` 第 52 行与第 66 行仍残留「第一阶段结构骨架」「待撰写」提示文案，将在第二阶段同步升级为正式门户呈现与 20 大内容矩阵阅读入口（保留顶部导航、Logo、Pagefind 搜索、23 家品牌排行榜、闪电鼠主推及 23 篇测评入口）。

---

## 二、现有资产盘点与数据保护红线

### 2.1 现有已上线静态页面清单（共 95 页）
- **核心入口（2 页）**：`/`（首页）、`/404.html`
- **一级专题页（10 页）**：
  - `/airport-recommendation/`、`/airport-ranking/`、`/airport-reviews/`、`/airport-pricing/`、`/airport-network/`
  - `/airport-speed-test/`、`/airport-tutorials/`、`/airport-knowledge/`、`/airport-risk-guide/`、`/vpn-guide/`
- **23 家品牌独立资料型测评（23 页，固定 rank 1–23 不可修改）**：
  - `/airport-reviews/shandianshu/`（#1 闪电鼠，主推）至 `/airport-reviews/shunyun/`（#23 瞬云），全部保留 `referralUrl`、邀请码、优惠码与 `displayOrder`。
- **现有专题文章（60 篇，`src/data/articles.json`）**：
  - 覆盖 20 个基础板块（`art-01-01` 至 `art-20-03`），所有 URL、Canonical 与关键词映射（`docs/seo/keyword-map.json` 共 213 条）**全部保持不变、绝不删除或改写 URL**。

---

## 三、首页 20 大核心内容矩阵规划（68 篇矩阵文章：42 篇复用 + 26 篇新增）

为严格遵守「不重复创建已有文章、不争夺同一搜索意图、不修改现有 URL」原则，新规划的 20 个板块采取 **「精准复用既有高匹配文章 + 补齐场景缺口新增文章」** 策略。每板块配置 3–4 篇文章，总计 **68 篇**（含 **42 篇既有文章复用** 与 **26 篇第二阶段净新增原创文章**，新增文章正文均不少于 1500 个汉字）：

### 板块 01：2027机场推荐综合指南
- **主题说明**：围绕第一核心词「机场推荐」，建立全局选型决策树、避坑认知与主备容灾方法。
- **包含文章（3 篇）**：
  1. `[复用既有]` **机场推荐应该看哪些指标？2027年四维客观筛选标准**｜主词：`机场推荐标准`｜次词：`机场推荐, 机场怎么选择`｜意图：`商业调查型`｜URL：`/airport-recommendation/airport-selection-metrics-2027/`｜阅读：5 分钟
  2. `[第二阶段新增]` **2027机场推荐终极决策树：按预算、运营商宽带与使用场景一步选型**｜主词：`2027机场推荐指南`｜次词：`机场选型决策, 宽带适配`｜意图：`商业调查型`｜URL：`/airport-recommendation/decision-tree-2027/`｜阅读：6 分钟
  3. `[第二阶段新增]` **如何搭建「主力+备用」双机场容灾组合？工作与科研不断网方案**｜主词：`双机场备用方案`｜次词：`机场容灾, 备用机场推荐`｜意图：`问题解决型`｜URL：`/airport-recommendation/primary-backup-setup/`｜阅读：5 分钟

### 板块 02：机场品牌排行榜与选择参考
- **主题说明**：拆解 1–23 家品牌商业展示顺序的阅读方法与客观横向比对框架。
- **包含文章（3 篇）**：
  1. `[复用既有]` **2027机场排行榜说明：商业展示顺序与客观实测排名的严格边界**｜主词：`机场排行榜`｜次词：`机场排名, 2027机场排行榜`｜意图：`信息型`｜URL：`/airport-ranking/2027/`｜阅读：5 分钟
  2. `[复用既有]` **机场品牌比较方法：如何把23家品牌放在同一维度横向评估**｜主词：`机场品牌对比`｜次词：`机场选择参考, 横向评测`｜意图：`比较型`｜URL：`/airport-ranking/comparison-methodology/`｜阅读：5 分钟
  3. `[第二阶段新增]` **看懂机场排行榜的四个反常识：为什么高排位不等于适合所有宽带**｜主词：`机场排名怎么看`｜次词：`机场榜单参考, 宽带兼容性`｜意图：`信息型`｜URL：`/airport-ranking/how-to-read-rankings/`｜阅读：5 分钟

### 板块 03：高性价比机场推荐
- **主题说明**：聚焦 10–18 元均衡价位段的单位流量成本、1x 倍率占比与稳定性平衡。
- **包含文章（3 篇）**：
  1. `[复用既有]` **高性价比机场的判断标准是什么？如何科学比较不同套餐性价比**｜主词：`性价比机场`｜次词：`高性价比机场推荐, 套餐对比`｜意图：`商业调查型`｜URL：`/airport-recommendation/value-criteria/`｜阅读：5 分钟
  2. `[复用既有]` **如何计算机场实际使用成本？流量倍率、优惠码与重置周期全拆解**｜主词：`机场套餐对比`｜次词：`实际使用成本, 流量倍率`｜意图：`信息型`｜URL：`/airport-pricing/effective-cost-calculation/`｜阅读：5 分钟
  3. `[第二阶段新增]` **15元至18元中档高性价比机场怎么选？均衡带宽与稳定性取舍**｜主词：`高性价比机场推荐`｜次词：`中档机场套餐, 15元机场`｜意图：`商业调查型`｜URL：`/airport-recommendation/mid-tier-value-guide/`｜阅读：5 分钟

### 板块 04：便宜机场与低预算选购
- **主题说明**：面向学生及轻量检索人群，拆解 8–10 元入门月付机场的成本边界与防踩坑。
- **包含文章（4 篇）**：
  1. `[复用既有]` **低预算用户如何选择机场？8元至15元档位成本与避坑分析**｜主词：`低预算用户如何选择机场？`｜次词：`便宜机场, 低价月付`｜意图：`商业调查型`｜URL：`/airport-recommendation/low-budget-selection-guide/`｜阅读：5 分钟
  2. `[复用既有]` **低价机场和高价机场有什么区别？成本结构与晚高峰体验拆解**｜主词：`便宜机场推荐`｜次词：`低价vs高价机场, 成本差异`｜意图：`比较型`｜URL：`/airport-recommendation/cheap-vs-premium-airports/`｜阅读：5 分钟
  3. `[复用既有]` **低价机场套餐比较：23家品牌起步价格梯度全解析**｜主词：`低价机场排行`｜次词：`机场起步价, 8元机场`｜意图：`比较型`｜URL：`/airport-ranking/budget/`｜阅读：5 分钟
  4. `[第二阶段新增]` **8元至10元入门便宜机场的真实使用边界：适合与不适合哪些场景**｜主词：`8元机场能用吗`｜次词：`便宜机场稳定性, 低价风险`｜意图：`商业调查型`｜URL：`/airport-recommendation/budget-airport-boundaries/`｜阅读：5 分钟

### 板块 05：IEPL与IPLC专线机场研究
- **主题说明**：解析 IEPL 与 IPLC 国际跨境专线原理、成本差异与品牌线路分布。
- **包含文章（4 篇）**：
  1. `[复用既有]` **IEPL是什么？国际以太网专线在机场架构中的原理与优势**｜主词：`IEPL机场`｜次词：`IEPL专线, 内网专线`｜意图：`信息型`｜URL：`/airport-network/iepl-guide/`｜阅读：5 分钟
  2. `[复用既有]` **IPLC是什么？国际私有租用线路在机场服务中的应用与局限**｜主词：`IPLC机场`｜次词：`IPLC专线, 国际私有线路`｜意图：`信息型`｜URL：`/airport-network/iplc-guide/`｜阅读：5 分钟
  3. `[复用既有]` **IEPL和IPLC有什么区别？封装层级、扩容成本与选型建议**｜主词：`IEPL和IPLC区别`｜次词：`专线对比, IEPL vs IPLC`｜意图：`比较型`｜URL：`/airport-network/iepl-vs-iplc/`｜阅读：5 分钟
  4. `[复用既有]` **专线机场排行榜与比较方法：IEPL、内网专线与IPLC品牌梳理**｜主词：`专线机场排行`｜次词：`专线机场推荐, 23家线路统计`｜意图：`比较型`｜URL：`/airport-ranking/dedicated/`｜阅读：5 分钟

### 板块 06：稳定性与晚高峰使用分析
- **主题说明**：分析 20:00–23:00 晚高峰国际出口拥塞规律与三网连续稳定性观察方法。
- **包含文章（3 篇）**：
  1. `[复用既有]` **如何观察网络稳定性？晚高峰20:00-23:00连续验证方法**｜主词：`机场稳定性`｜次词：`晚高峰稳定性, 连续验证`｜意图：`信息型`｜URL：`/airport-speed-test/peak-hour-stability-method/`｜阅读：5 分钟
  2. `[复用既有]` **为什么不同时间测速结果不同？国际出口拥塞与三网QoS规律**｜主词：`机场晚高峰`｜次词：`晚高峰掉速, 运营商QoS`｜意图：`问题解决型`｜URL：`/airport-speed-test/why-speeds-vary-by-time/`｜阅读：5 分钟
  3. `[第二阶段新增]` **电信、联通、移动三网晚高峰跨境差异与机场入口地区选择建议**｜主词：`三网机场推荐`｜次词：`移动宽带机场, 电信入口优化`｜意图：`信息型`｜URL：`/airport-speed-test/isp-routing-differences/`｜阅读：6 分钟

### 板块 07：新手机场选择与入门指南
- **主题说明**：帮助零基础新手理解基本流程、避开专业术语障碍并顺利完成第一天配置。
- **包含文章（3 篇）**：
  1. `[复用既有]` **新手机场第一天需要注意什么？从订阅导入到安全防护清单**｜主词：`机场选购指南`｜次词：`新手机场推荐, 第一天配置`｜意图：`信息型`｜URL：`/airport-recommendation/beginner-first-day-checklist/`｜阅读：5 分钟
  2. `[第二阶段新增]` **第一次买机场完全不懂术语怎么办？5分钟新手极简入门教程**｜主词：`新手机场入门`｜次词：`什么是机场订阅, 节点怎么用`｜意图：`信息型`｜URL：`/airport-recommendation/beginner-glossary-5min/`｜阅读：5 分钟
  3. `[第二阶段新增]` **新手下单机场前必做的3项本地网络与设备核查**｜主词：`新手买机场准备`｜次词：`系统时间校准, 客户端预装`｜意图：`问题解决型`｜URL：`/airport-recommendation/beginner-precheck/`｜阅读：5 分钟

### 板块 08：月付机场与长期套餐对比
- **主题说明**：对比月付试水风控、年付沉没风险与优惠前后的真实账面支出。
- **包含文章（4 篇）**：
  1. `[复用既有]` **机场月付和年付哪个更合适？折扣收益与资金风险权衡指南**｜主词：`机场月付`｜次词：`月付vs年付, 续费风控`｜意图：`比较型`｜URL：`/airport-pricing/monthly-vs-annual/`｜阅读：5 分钟
  2. `[复用既有]` **机场月付套餐成本分析：8元至30元档位如何匹配日常需求**｜主词：`月付机场价格`｜次词：`月付起步价, 按月订阅`｜意图：`商业调查型`｜URL：`/airport-pricing/monthly/`｜阅读：5 分钟
  3. `[复用既有]` **机场年付套餐风险分析：低价促销背后的四大隐患与核查原则**｜主词：`机场年付`｜次词：`年付风险, 跑路隐患`｜意图：`信息型`｜URL：`/airport-pricing/annual/`｜阅读：5 分钟
  4. `[复用既有]` **如何比较优惠前后的实际价格？避免被促销锚点误导的算账指南**｜主词：`机场折扣`｜次词：`折后实付, 续费原价`｜意图：`比较型`｜URL：`/airport-pricing/compare-before-after-discount/`｜阅读：5 分钟

### 板块 09：大流量机场选择指南
- **主题说明**：面向 4K 视频、云端备份与多设备家庭的高流量套餐选型与倍率管理。
- **包含文章（3 篇）**：
  1. `[复用既有]` **机场流量套餐如何比较？从轻量包月、大流量到不限时按量全解析**｜主词：`机场流量套餐`｜次词：`大流量机场, 按量付费`｜意图：`比较型`｜URL：`/airport-pricing/plans-comparison/`｜阅读：5 分钟
  2. `[复用既有]` **流量倍率是什么意思？0.5x、1x、2x、5x扣费规则与算例全解**｜主词：`流量倍率`｜次词：`倍率扣费, 流量损耗`｜意图：`信息型`｜URL：`/airport-knowledge/traffic-multiplier/`｜阅读：5 分钟
  3. `[第二阶段新增]` **500GB至1TB大流量机场适合哪些用户？大流量与不限时流量包对比**｜主词：`大流量机场推荐`｜次词：`500GB机场, 不限时流量包`｜意图：`商业调查型`｜URL：`/airport-pricing/high-bandwidth-guide/`｜阅读：6 分钟

### 板块 10：ChatGPT与Claude专用网络环境（新增主题板块）
- **主题说明**：聚焦 AI 对话工具与开发 CLI 的地区 IP 纯净度、风控降级与稳定长连接需求。
- **包含文章（3 篇）**：
  1. `[第二阶段新增]` **ChatGPT与Claude对机场节点的真实要求：IP纯净度、地区限制与稳定性**｜主词：`ChatGPT机场推荐`｜次词：`Claude专用节点, AI解锁机场`｜意图：`商业调查型`｜URL：`/ai-network/chatgpt-claude-node-requirements/`｜阅读：6 分钟
  2. `[第二阶段新增]` **为什么用ChatGPT频繁弹验证或降智？共享IP风控原理与切换策略**｜主词：`ChatGPT降智怎么解决`｜次词：`AI风控IP, 原生IP解锁`｜意图：`问题解决型`｜URL：`/ai-network/avoid-ai-ip-ban-and-captcha/`｜阅读：6 分钟
  3. `[第二阶段新增]` **AI编程工具与CLI终端（Cursor/Claude Code/Copilot）代理环境配置指南**｜主词：`AI编程代理配置`｜次词：`终端TUN模式, 开发者AI网络`｜意图：`问题解决型`｜URL：`/ai-network/ai-coding-cli-proxy-setup/`｜阅读：5 分钟

### 板块 11：Netflix与流媒体使用场景（新增主题板块）
- **主题说明**：拆解流媒体地区解锁机制、DNS 解锁 vs 原生 IP 及 4K 观影流量消耗。
- **包含文章（3 篇）**：
  1. `[第二阶段新增]` **Netflix、Disney+与YouTube流媒体解锁原理：原生IP与DNS解锁对比**｜主词：`流媒体解锁机场`｜次词：`Netflix机场推荐, DNS解锁`｜意图：`信息型`｜URL：`/streaming-guide/netflix-disney-unlock-basics/`｜阅读：6 分钟
  2. `[第二阶段新增]` **看4K流媒体需要多大带宽和多少月流量？倍率与画质流量消耗测算**｜主词：`4K视频机场流量`｜次词：`YouTube 4K带宽, 流媒体倍率`｜意图：`信息型`｜URL：`/streaming-guide/4k-streaming-bandwidth-and-multiplier/`｜阅读：5 分钟
  3. `[第二阶段新增]` **Apple TV与智能电视如何接入机场？客厅大屏流媒体分流方案对比**｜主词：`Apple TV机场配置`｜次词：`电视代理, tvOS sing-box`｜意图：`问题解决型`｜URL：`/streaming-guide/apple-tv-smart-tv-proxy-setup/`｜阅读：5 分钟

### 板块 12：跨境电商与海外业务网络（新增主题板块）
- **主题说明**：针对多店铺账号隔离、海外 SaaS 协作与海外自媒体运营的合规与安全边界。
- **包含文章（3 篇）**：
  1. `[第二阶段新增]` **跨境电商多账号运营为什么不能直接共用普通机场节点？IP隔离边界解析**｜主词：`跨境电商网络环境`｜次词：`亚马逊IP隔离, 独立静态IP`｜意图：`商业调查型`｜URL：`/business-network/cross-border-ecommerce-ip-isolation/`｜阅读：6 分钟
  2. `[第二阶段新增]` **海外远程办公与SaaS团队协作（Slack/Notion/Zoom）低丢包网络选型**｜主词：`海外办公机场推荐`｜次词：`视频会议低丢包, 专线办公`｜意图：`商业调查型`｜URL：`/business-network/overseas-team-saas-stability/`｜阅读：5 分钟
  3. `[第二阶段新增]` **TikTok与YouTube海外创作者上传与日常管理对网络线路的核心要求**｜主词：`TikTok网络环境`｜次词：`上传带宽, 归属地一致性`｜意图：`信息型`｜URL：`/business-network/tiktok-youtube-creator-network-guide/`｜阅读：5 分钟

### 板块 13：Clash客户端机场使用指南
- **主题说明**：覆盖 Clash Verge Rev 与 Mihomo 内核的安装、订阅导入、规则分流与 TUN 模式。
- **包含文章（3 篇）**：
  1. `[复用既有]` **Clash Verge Rev基础操作：从安装、导入订阅到系统代理开启**｜主词：`Clash Verge Rev`｜次词：`Clash教程, 订阅导入`｜意图：`问题解决型`｜URL：`/airport-tutorials/clash-verge-subscription/`｜阅读：5 分钟
  2. `[复用既有]` **Mihomo客户端入门：现代Clash.Meta内核特性与Mihomo Party指南**｜主词：`Mihomo`｜次词：`Mihomo教程, Clash.Meta`｜意图：`信息型`｜URL：`/airport-tutorials/mihomo/`｜阅读：5 分钟
  3. `[第二阶段新增]` **Clash规则分流（Rule）与系统代理vs TUN模式深度教程**｜主词：`Clash规则分流教程`｜次词：`TUN模式, 自定义覆写`｜意图：`问题解决型`｜URL：`/airport-tutorials/clash-rule-and-tun-guide/`｜阅读：6 分钟

### 板块 14：Shadowrocket机场使用指南
- **主题说明**：专注 iOS 小火箭（Shadowrocket）下载安全、订阅导入与防后台断流设置。
- **包含文章（3 篇）**：
  1. `[第二阶段新增]` **Shadowrocket（小火箭）怎么添加机场订阅？扫码与URL导入完整步骤**｜主词：`Shadowrocket教程`｜次词：`小火箭添加订阅, iOS导入`｜意图：`问题解决型`｜URL：`/airport-tutorials/shadowrocket-add-subscription/`｜阅读：5 分钟
  2. `[第二阶段新增]` **Shadowrocket全局路由「配置」分流与节点测速设置详解**｜主词：`Shadowrocket分流设置`｜次词：`小火箭配置模式, URL-Test`｜意图：`问题解决型`｜URL：`/airport-tutorials/shadowrocket-routing-rules/`｜阅读：5 分钟
  3. `[第二阶段新增]` **iOS获取Shadowrocket必读安全须知：外区Apple ID防锁机规范**｜主词：`小火箭正版下载`｜次词：`外区Apple ID安全, 防锁机`｜意图：`信息型`｜URL：`/airport-tutorials/shadowrocket-apple-id-safety/`｜阅读：5 分钟

### 板块 15：Windows与Android客户端配置
- **主题说明**：覆盖 Windows v2rayN、macOS、Android 开源客户端与全平台 sing-box 配置。
- **包含文章（4 篇）**：
  1. `[复用既有]` **Windows网络代理基础配置：v2rayN与系统代理设置完整指南**｜主词：`Windows代理配置`｜次词：`v2rayN教程, Win11代理`｜意图：`问题解决型`｜URL：`/airport-tutorials/v2rayn-subscription-setup/`｜阅读：5 分钟
  2. `[复用既有]` **手机网络配置常见问题：iOS Shadowrocket与Android客户端避坑清单**｜主词：`iOS客户端教程`｜次词：`Android防杀后台, 移动配置`｜意图：`问题解决型`｜URL：`/airport-tutorials/mobile-network-faq/`｜阅读：5 分钟
  3. `[复用既有]` **sing-box基础配置说明：全平台通用新一代代理核心入门**｜主词：`sing-box`｜次词：`sing-box教程, JSON配置`｜意图：`信息型`｜URL：`/airport-tutorials/sing-box/`｜阅读：5 分钟
  4. `[第二阶段新增]` **Android客户端实操对比：Clash Meta for Android与v2rayNG配置步骤**｜主词：`Android机场客户端`｜次词：`安卓Clash教程, v2rayNG`｜意图：`问题解决型`｜URL：`/airport-tutorials/android-clients-setup/`｜阅读：5 分钟

### 板块 16：机场线路类型与技术原理
- **主题说明**：系统科普中转、直连、入口与落地分工及原生 IP 与广播 IP 技术差异。
- **包含文章（4 篇）**：
  1. `[复用既有]` **代理网络基础知识：从客户端分流到加密隧道的完整工作流**｜主词：`代理技术`｜次词：`代理原理, 加密隧道`｜意图：`信息型`｜URL：`/airport-knowledge/proxy-principles/`｜阅读：5 分钟
  2. `[复用既有]` **网络节点的基本概念：入口服务器、落地服务器与地区标识解析**｜主词：`节点原理`｜次词：`入口IP, 落地IP`｜意图：`信息型`｜URL：`/airport-network/entry-vs-exit-ip/`｜阅读：5 分钟
  3. `[复用既有]` **中转与直连有什么区别？公网直连、BGP中转与专线架构对比**｜主词：`中转`｜次词：`直连, BGP中转`｜意图：`比较型`｜URL：`/airport-network/transit-vs-direct/`｜阅读：5 分钟
  4. `[复用既有]` **原生IP是什么意思？家宽IP、原生IP与广播IP的区别及检测思路**｜主词：`原生IP`｜次词：`家宽IP, 广播IP`｜意图：`信息型`｜URL：`/airport-network/native-ip/`｜阅读：5 分钟

### 板块 17：节点速度、延迟与丢包知识
- **主题说明**：建立科学测速方法，解释单线程 vs 多线程、URL-Test 真连接与 0% 丢包重要性。
- **包含文章（4 篇）**：
  1. `[复用既有]` **如何进行规范的网络测速？避免空载跑分误导的科学测速流程**｜主词：`机场测速方法`｜次词：`单线程测速, 科学测速`｜意图：`信息型`｜URL：`/airport-speed-test/standard-speed-test-method/`｜阅读：5 分钟
  2. `[复用既有]` **机场测速数据怎么看？真连接延迟、ICMP Ping与吞吐指标解读**｜主词：`机场延迟`｜次词：`URL-Test, ICMP Ping`｜意图：`问题解决型`｜URL：`/airport-speed-test/icmp-vs-url-test/`｜阅读：5 分钟
  3. `[复用既有]` **如何记录测速环境？建立可复现、可对比的个人测速档案**｜主词：`机场测速`｜次词：`测速档案, 环境变量`｜意图：`信息型`｜URL：`/airport-speed-test/how-to-record-test-environment/`｜阅读：5 分钟
  4. `[复用既有]` **延迟和丢包率有什么区别？为什么0%丢包比低延迟更重要**｜主词：`机场丢包率`｜次词：`网络延迟, TCP重传`｜意图：`信息型`｜URL：`/airport-speed-test/latency-vs-packet-loss/`｜阅读：5 分钟

### 板块 18：机场连接失败与故障排查（新增主题板块）
- **主题说明**：集中解决订阅更新失败、系统时间误差超时、本地端口冲突与断网修复等高频故障。
- **包含文章（3 篇）**：
  1. `[第二阶段新增]` **机场订阅更新失败（Failed to fetch / 超时）原因与五步解决办法**｜主词：`机场订阅更新失败`｜次词：`Clash导入报错, 备用订阅`｜意图：`问题解决型`｜URL：`/airport-tutorials/subscription-update-failed-fix/`｜阅读：5 分钟
  2. `[第二阶段新增]` **节点全部Timeout超时怎么办？系统时间同步误差与内核过期排查**｜主词：`机场节点超时`｜次词：`时间不同步, VLESS握手失败`｜意图：`问题解决型`｜URL：`/airport-tutorials/node-timeout-system-time-fix/`｜阅读：5 分钟
  3. `[第二阶段新增]` **关闭代理软件后浏览器上不了网？本地端口残留与DNS恢复教程**｜主词：`关闭Clash断网`｜次词：`系统代理残留, 端口冲突`｜意图：`问题解决型`｜URL：`/airport-tutorials/proxy-port-conflict-and-dns-fix/`｜阅读：5 分钟

### 板块 19：机场跑路风险与订阅安全
- **主题说明**：建立跑路预警信号识别、透明条款审查与 HTTPS 隐私边界防线。
- **包含文章（4 篇）**：
  1. `[复用既有]` **购买前如何核实服务信息？2027年机场下单防踩坑六步核查法**｜主词：`机场购买注意事项`｜次词：`购买前核实, 服务条款`｜意图：`信息型`｜URL：`/airport-risk-guide/pre-purchase-verification/`｜阅读：5 分钟
  2. `[复用既有]` **机场跑路前通常有哪些危险信号？年付预警与资金避险指南**｜主词：`机场跑路风险`｜次词：`跑路前兆, 资金避险`｜意图：`信息型`｜URL：`/airport-risk-guide/exit-scam-warning-signs/`｜阅读：5 分钟
  3. `[复用既有]` **如何识别不透明的服务承诺？警惕虚假专线、无限流量与绝对化宣传**｜主词：`机场风险`｜次词：`虚假宣传, 透明披露`｜意图：`信息型`｜URL：`/airport-risk-guide/spot-opaque-promises/`｜阅读：5 分钟
  4. `[复用既有]` **如何保护网络账户与使用隐私？代理环境下的安全边界与习惯**｜主词：`账户安全`｜次词：`网络隐私, 订阅保密`｜意图：`信息型`｜URL：`/airport-risk-guide/account-privacy-protection/`｜阅读：5 分钟

### 板块 20：23家机场品牌深度测评与横向对比
- **主题说明**：汇总 23 家收录品牌的横向参数对比、真实实测证据规范并直连各家独立测评档案。
- **包含文章（4 篇 + 23 品牌档案联动）**：
  1. `[复用既有]` **23家机场品牌总览：商业展示位、价格区间与资料核实状态汇总**｜主词：`机场品牌评测`｜次词：`23家机场, 品牌总览`｜意图：`商业调查型`｜URL：`/airport-reviews/brands-overview-23/`｜阅读：5 分钟
  2. `[复用既有]` **23家品牌价格与线路对比：横向矩阵阅读与交叉筛选指南**｜主词：`机场品牌对比`｜次词：`价格线路对比, 23家矩阵`｜意图：`比较型`｜URL：`/airport-reviews/comparison-23/`｜阅读：5 分钟
  3. `[复用既有]` **机场品牌资料核实指南：如何辨别真实评测与营销水分**｜主词：`机场测评`｜次词：`辨别假评测, 核实清单`｜意图：`信息型`｜URL：`/airport-reviews/how-to-spot-fake-reviews/`｜阅读：5 分钟
  4. `[复用既有]` **如何判断评测是否有真实依据？资料型评测与真实实测的识别标准**｜主词：`如何判断评测是否有真实依据？`｜次词：`实测证据, 资料型评测`｜意图：`信息型`｜URL：`/airport-reviews/how-to-judge-review-evidence/`｜阅读：5 分钟

---

## 四、去重结果与内容指纹校验结论

1. **零 URL 冲突与零覆盖**：
   - 既有 60 篇专题文章 + 23 篇品牌测评 + 10 个一级页的 URL 全部原样保留。
   - 本次规划中 42 篇直接复用既有 URL，26 篇净新增文章均采用全新语义化路径（如 `/ai-network/*`、`/streaming-guide/*`、`/business-network/*` 及独立故障排查/客户端长尾路径），经核对与现有 95 个页面 URL 零重复。
   - 其余未放入首页 20 板块卡片位的 18 篇既有文章（如协议对比、VPN 指南、优惠码汇总等）继续保留在对应一级专题页与全站内链中，不删除、不降级。
2. **零关键词内耗**：
   - 26 篇新增文章均绑定独立三级长尾核心词（如 `ChatGPT机场推荐`、`Shadowrocket教程`、`机场订阅更新失败` 等），不与「机场推荐」「机场排行榜」及既有 60 篇文章的主关键词发生同质化竞争。

---

## 五、升级后首页展示顺序与响应式布局规范

1. **保留既有核心结构（顶部至中部）**：
   - 顶部导航栏（`HeaderNav.astro`）+ 品牌 Logo 与主视觉区
   - 全站全文搜索（`PagefindBox.astro`）
   - 闪电鼠主推品牌区 + 23 家固定排名机场排行榜（`BrandRankingSection.astro`，含独立评测入口与商业披露）
2. **升级后 20 大内容矩阵展示区（中部至底部）**：
   - 紧接 23 家排行榜之后，按 **01 至 20 固定顺序** 渲染 20 个 `HomeSectionBlock`。
   - 每个板块展示：一级标题、关键词主题说明、3–4 个文章卡片入口（含独立摘要、目标词标签、**预计阅读时间**、更新时间）以及「查看全部」专题入口。
   - 响应式网格：桌面端（`lg`/`xl`）采用 **2 列或 3 列卡片网格**，平板端 2 列，手机端严格单列（`grid-cols-1`），绝不将 1500+ 字正文直接塞入首页。
3. **首页底部**：
   - 精选近期更新文章入口 + 常见 FAQ + 商业推广披露 + 页脚（`SiteFooter.astro`）。

---

> **第一阶段规划已完成**。请确认以上 `20 大内容矩阵` 与 `26 篇净新增文章` 规划无误后，下达 **第二阶段** 执行指令（正式升级页面布局、主题支持、生成 26 篇 1500+ 字新文章、同步新增一级专题与全站构建验收）。
