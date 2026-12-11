# 2027机场榜：教程文章内容与字数验收报告

- **统计标准**：`scripts/check-article-word-count.ts`（`countPureChineseBodyChars`，仅统计 Markdown 正文纯汉字，不计 Frontmatter、标题、代码与模板）
- **最低要求**：每篇正文不少于 **1,500** 个有效汉字
- **全站统计**：`npm run test` 检查全部 **91** 篇文章，范围 **1,838 – 2,311** 字，全部达标；`check-duplicate-content` 校验 **0** 克隆文章。

## 教程与 AI 网络环境文章明细（22 篇）

| 文章 ID | 标题 | 规范 URL | 纯正文字数 | 状态 |
| :--- | :--- | :--- | :--- | :--- |
| `art-13-01` | Clash Verge Rev基础操作：从安装、导入订阅到系统代理开启 | `/airport-tutorials/clash-verge-subscription/` | 2159 | 已通过 (>=1500) |
| `art-13-02` | Mihomo客户端入门：现代Clash.Meta内核特性与Mihomo Party指南 | `/airport-tutorials/mihomo/` | 2147 | 已通过 (>=1500) |
| `art-13-03` | sing-box基础配置说明：全平台通用新一代代理核心入门 | `/airport-tutorials/sing-box/` | 2125 | 已通过 (>=1500) |
| `art-14-01` | Windows网络代理基础配置：v2rayN与系统代理设置完整指南 | `/airport-tutorials/v2rayn-subscription-setup/` | 2153 | 已通过 (>=1500) |
| `art-14-02` | macOS客户端配置指南：Apple Silicon与Intel Mac机场代理设置 | `/airport-tutorials/macos-clash-verge-setup/` | 2199 | 已通过 (>=1500) |
| `art-14-03` | 手机网络配置常见问题：iOS Shadowrocket与Android客户端避坑清单 | `/airport-tutorials/mobile-network-faq/` | 2188 | 已通过 (>=1500) |
| `art-new-10` | ChatGPT与Claude对机场节点的真实要求：IP纯净度、地区限制与稳定性 | `/ai-network/chatgpt-claude-node-requirements/` | 2242 | 已通过 (>=1500) |
| `art-new-11` | 为什么用ChatGPT频繁弹验证或降智？共享IP风控原理与切换策略 | `/ai-network/avoid-ai-ip-ban-and-captcha/` | 2239 | 已通过 (>=1500) |
| `art-new-12` | AI编程工具与CLI终端（Cursor/Claude Code/Copilot）代理环境配置指南 | `/ai-network/ai-coding-cli-proxy-setup/` | 2239 | 已通过 (>=1500) |
| `art-new-19` | Clash规则分流（Rule）与系统代理vs TUN模式深度教程 | `/airport-tutorials/clash-rule-and-tun-guide/` | 2250 | 已通过 (>=1500) |
| `art-new-20` | Shadowrocket（小火箭）怎么添加机场订阅？扫码与URL导入完整步骤 | `/airport-tutorials/shadowrocket-add-subscription/` | 2192 | 已通过 (>=1500) |
| `art-new-21` | Shadowrocket全局路由「配置」分流与节点测速设置详解 | `/airport-tutorials/shadowrocket-routing-rules/` | 2232 | 已通过 (>=1500) |
| `art-new-22` | iOS获取Shadowrocket必读安全须知：外区Apple ID防锁机规范 | `/airport-tutorials/shadowrocket-apple-id-safety/` | 2270 | 已通过 (>=1500) |
| `art-new-23` | Android客户端实操对比：Clash Meta for Android与v2rayNG配置步骤 | `/airport-tutorials/android-clients-setup/` | 2208 | 已通过 (>=1500) |
| `art-new-24` | 机场订阅更新失败（Failed to fetch / 超时）原因与五步解决办法 | `/airport-tutorials/subscription-update-failed-fix/` | 2240 | 已通过 (>=1500) |
| `art-new-25` | 节点全部Timeout超时怎么办？系统时间同步误差与内核过期排查 | `/airport-tutorials/node-timeout-system-time-fix/` | 2239 | 已通过 (>=1500) |
| `art-new-26` | 关闭代理软件后浏览器上不了网？本地端口残留与DNS恢复教程 | `/airport-tutorials/proxy-port-conflict-and-dns-fix/` | 2278 | 已通过 (>=1500) |
| `art-tut-01` | v2rayNG Android完整教程：安装、订阅导入、分应用代理与权限配置 | `/airport-tutorials/v2rayng-setup-and-routing/` | 2274 | 已通过 (>=1500) |
| `art-tut-02` | sing-box配置实操教程：JSON结构解析、rule_set规则集与出站管理 | `/airport-tutorials/sing-box-config-and-rules/` | 1872 | 已通过 (>=1500) |
| `art-tut-03` | Stash 客户端教程：iOS 与 macOS 订阅配置、规则覆写与常见问题排查 | `/airport-tutorials/stash-ios-macos-setup/` | 1961 | 已通过 (>=1500) |
| `art-tut-04` | Surge 使用指南：macOS 与 iOS 托管配置、策略组及 DNS 注意事项 | `/airport-tutorials/surge-macos-ios-guide/` | 1838 | 已通过 (>=1500) |
| `art-tut-05` | 订阅转换原理与多设备订阅管理：节点筛选、自动更新与安全规范 | `/airport-tutorials/subscription-converter-and-multi-device/` | 2204 | 已通过 (>=1500) |
