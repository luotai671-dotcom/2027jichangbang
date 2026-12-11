export interface TutorialSubTopic {
  title: string;
  href: string;
  keywords: string[];
}

export interface TutorialCategory {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  keywords: string[];
  subTopics: TutorialSubTopic[];
  articles: { title: string; href: string; tag: string }[];
}

export interface ClientGuidePage {
  slug: string;
  name: string;
  shortName: string;
  platforms: string;
  licenseType: string;
  coreEngine: string;
  subscriptionFormat: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  diagram?: { src: string; alt: string; caption: string };
  preparation: string[];
  installSteps: string[];
  subscriptionSteps: string[];
  basicConfig: string[];
  advancedSettings: string[];
  faqs: { q: string; a: string }[];
  troubleshooting: { issue: string; cause: string; fix: string }[];
  relatedArticles: { title: string; href: string; summary: string }[];
  relatedClients: { name: string; href: string }[];
}

export const TUTORIAL_CATEGORIES: TutorialCategory[] = [
  {
    id: 'tut-01-beginner',
    code: '01',
    title: '新手入门教程',
    shortTitle: '新手入门',
    description: '从零理解机场概念、套餐选择、订阅链接获取与首次连接全流程。',
    keywords: ['新手入门', '机场是什么', '订阅链接', '第一次连接'],
    subTopics: [
      { title: '机场是什么', href: '/airport-knowledge/proxy-principles/', keywords: ['机场是什么', '代理原理'] },
      { title: '如何选择机场套餐', href: '/airport-recommendation/beginner-first-day-checklist/', keywords: ['选择机场套餐', '月付试水'] },
      { title: '注册与购买注意事项', href: '/airport-risk-guide/account-privacy-protection/', keywords: ['注册注意', '邮箱隔离'] },
      { title: '什么是订阅链接', href: '/airport-tutorials/subscription-converter-and-multi-device/', keywords: ['订阅链接', 'Token'] },
      { title: '第一次连接网络的完整流程', href: '#part-1-workflow', keywords: ['第一次连接', '完整流程'] }
    ],
    articles: [
      { title: '新手买机场第一天怎么选？月付试水、看线路与客户端准备清单', href: '/airport-recommendation/beginner-first-day-checklist/', tag: '新手必读' },
      { title: '订阅转换原理与多设备订阅管理：节点筛选、自动更新与安全规范', href: '/airport-tutorials/subscription-converter-and-multi-device/', tag: '订阅管理' },
      { title: '使用机场时如何保护账户隐私？邮箱隔离与订阅安全实践', href: '/airport-risk-guide/account-privacy-protection/', tag: '安全隔离' }
    ]
  },
  {
    id: 'tut-02-clash',
    code: '02',
    title: 'Clash客户端教程',
    shortTitle: 'Clash教程',
    description: '围绕 Clash Verge Rev 与 Mihomo 内核，覆盖安装、订阅导入、Rule 规则与 TUN 模式。',
    keywords: ['Clash', 'Clash Verge Rev', 'Mihomo', 'Rule规则', 'TUN模式'],
    subTopics: [
      { title: 'Clash Verge Rev安装', href: '/airport-tutorials/clash-verge-subscription/', keywords: ['Clash Verge Rev安装', '下载'] },
      { title: 'Mihomo内核介绍', href: '/airport-tutorials/mihomo/', keywords: ['Mihomo内核', 'Clash.Meta'] },
      { title: '订阅导入与更新', href: '/airport-tutorials/clash-verge-subscription/', keywords: ['订阅导入', 'Profiles'] },
      { title: 'Rule规则配置', href: '/airport-tutorials/clash-rule-and-tun-guide/', keywords: ['Rule规则', '分流'] },
      { title: 'TUN模式配置', href: '/airport-tutorials/clash-rule-and-tun-guide/', keywords: ['TUN模式', '虚拟网卡'] },
      { title: '常见连接错误', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', keywords: ['连接错误', '端口冲突'] }
    ],
    articles: [
      { title: 'Clash Verge Rev基础操作：从安装、导入订阅到系统代理开启', href: '/airport-tutorials/clash-verge-subscription/', tag: '桌面主力' },
      { title: 'Mihomo客户端入门：现代Clash.Meta内核特性与Mihomo Party指南', href: '/airport-tutorials/mihomo/', tag: '内核入门' },
      { title: 'Clash规则分流（Rule）与系统代理vs TUN模式深度教程', href: '/airport-tutorials/clash-rule-and-tun-guide/', tag: '分流与TUN' }
    ]
  },
  {
    id: 'tut-03-shadowrocket',
    code: '03',
    title: 'Shadowrocket小火箭教程',
    shortTitle: '小火箭',
    description: '面向 iPhone 与 iPad 用户，覆盖外区 Apple ID 安全、扫码/URL 导入与路由配置。',
    keywords: ['Shadowrocket', '小火箭', 'iOS', 'Apple ID', '全局路由'],
    subTopics: [
      { title: 'iOS客户端基础介绍', href: '/airport-tutorials/clients/shadowrocket/', keywords: ['Shadowrocket', 'iOS客户端'] },
      { title: '订阅链接导入', href: '/airport-tutorials/shadowrocket-add-subscription/', keywords: ['小火箭订阅', '扫码导入'] },
      { title: '节点选择与连接', href: '/airport-tutorials/shadowrocket-routing-rules/', keywords: ['节点选择', '连通性测试'] },
      { title: '全局代理与规则代理', href: '/airport-tutorials/shadowrocket-routing-rules/', keywords: ['全局路由', '配置模式'] },
      { title: 'DNS配置', href: '/airport-tutorials/mobile-network-faq/', keywords: ['iOS DNS', '防泄漏'] },
      { title: '常见连接故障', href: '/airport-tutorials/shadowrocket-apple-id-safety/', keywords: ['Apple ID安全', '防锁机'] }
    ],
    articles: [
      { title: 'Shadowrocket（小火箭）怎么添加机场订阅？扫码与URL导入完整步骤', href: '/airport-tutorials/shadowrocket-add-subscription/', tag: '订阅导入' },
      { title: 'Shadowrocket全局路由「配置」分流与节点测速设置详解', href: '/airport-tutorials/shadowrocket-routing-rules/', tag: '路由分流' },
      { title: 'iOS获取Shadowrocket必读安全须知：外区Apple ID防锁机规范', href: '/airport-tutorials/shadowrocket-apple-id-safety/', tag: '防锁机必读' }
    ]
  },
  {
    id: 'tut-04-windows',
    code: '04',
    title: 'Windows客户端教程',
    shortTitle: 'Windows',
    description: '针对 Windows 10/11 桌面环境，对比 v2rayN 与 Clash Verge Rev 配置与端口排错。',
    keywords: ['Windows', 'v2rayN', '系统代理', '开机启动', '端口冲突'],
    subTopics: [
      { title: 'Windows客户端选择', href: '/airport-tutorials/clients/v2rayn/', keywords: ['Windows客户端', '选型'] },
      { title: 'v2rayN安装', href: '/airport-tutorials/v2rayn-subscription-setup/', keywords: ['v2rayN安装', 'With-Core'] },
      { title: '节点订阅导入', href: '/airport-tutorials/v2rayn-subscription-setup/', keywords: ['订阅分组', '更新订阅'] },
      { title: '系统代理设置', href: '/airport-tutorials/v2rayn-subscription-setup/', keywords: ['自动配置系统代理'] },
      { title: '开机启动', href: '/airport-tutorials/clash-verge-subscription/', keywords: ['开机自启', '后台服务'] },
      { title: '网络冲突排查', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', keywords: ['关闭Clash断网', '端口残留'] }
    ],
    articles: [
      { title: 'Windows网络代理基础配置：v2rayN与系统代理设置完整指南', href: '/airport-tutorials/v2rayn-subscription-setup/', tag: 'Windows主力' },
      { title: 'Clash Verge Rev基础操作：从安装、导入订阅到系统代理开启', href: '/airport-tutorials/clash-verge-subscription/', tag: '桌面端' },
      { title: '关闭代理软件后浏览器上不了网？本地端口残留与DNS恢复教程', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', tag: '断网修复' }
    ]
  },
  {
    id: 'tut-05-android',
    code: '05',
    title: 'Android客户端教程',
    shortTitle: 'Android',
    description: '讲解 Android 设备上的 v2rayNG、Clash Meta 安装、分应用代理与后台保活。',
    keywords: ['Android', 'v2rayNG', 'Clash Meta', '分应用代理', 'VPN权限'],
    subTopics: [
      { title: 'v2rayNG安装', href: '/airport-tutorials/v2rayng-setup-and-routing/', keywords: ['v2rayNG', 'arm64-v8a'] },
      { title: 'Clash Meta客户端', href: '/airport-tutorials/android-clients-setup/', keywords: ['Clash Meta for Android'] },
      { title: '订阅导入', href: '/airport-tutorials/v2rayng-setup-and-routing/', keywords: ['安卓导入订阅'] },
      { title: '分应用代理', href: '/airport-tutorials/v2rayng-setup-and-routing/', keywords: ['分应用代理', '绕过银行App'] },
      { title: 'VPN权限管理', href: '/airport-tutorials/mobile-network-faq/', keywords: ['VPN权限', '后台保活'] },
      { title: '连接异常处理', href: '/airport-tutorials/node-timeout-system-time-fix/', keywords: ['Timeout', '时间同步'] }
    ],
    articles: [
      { title: 'v2rayNG Android完整教程：安装、订阅导入、分应用代理与权限配置', href: '/airport-tutorials/v2rayng-setup-and-routing/', tag: 'Android实操' },
      { title: 'Android客户端实操对比：Clash Meta for Android与v2rayNG配置步骤', href: '/airport-tutorials/android-clients-setup/', tag: '双端对比' },
      { title: '手机网络配置常见问题：iOS Shadowrocket与Android客户端避坑清单', href: '/airport-tutorials/mobile-network-faq/', tag: '移动端避坑' }
    ]
  },
  {
    id: 'tut-06-singbox-stash',
    code: '06',
    title: 'sing-box与Stash教程',
    shortTitle: 'sing-box/Stash',
    description: '覆盖新一代全平台核心 sing-box、苹果生态 Stash 与 Surge 高阶客户端专题。',
    keywords: ['sing-box', 'Stash', 'Surge', 'rule_set', 'Override覆写'],
    subTopics: [
      { title: 'sing-box基础介绍', href: '/airport-tutorials/sing-box/', keywords: ['sing-box', 'SFI', 'SFA'] },
      { title: '配置文件结构', href: '/airport-tutorials/sing-box-config-and-rules/', keywords: ['JSON结构', 'inbounds', 'outbounds'] },
      { title: 'Stash客户端介绍', href: '/airport-tutorials/stash-ios-macos-setup/', keywords: ['Stash', '苹果客户端'] },
      { title: '订阅配置', href: '/airport-tutorials/stash-ios-macos-setup/', keywords: ['Stash订阅', 'Surge托管'] },
      { title: '规则集使用', href: '/airport-tutorials/sing-box-config-and-rules/', keywords: ['rule_set', '.srs'] },
      { title: '进阶配置注意事项', href: '/airport-tutorials/surge-macos-ios-guide/', keywords: ['Surge', '增强模式'] }
    ],
    articles: [
      { title: 'sing-box配置实操教程：JSON结构解析、rule_set规则集与出站管理', href: '/airport-tutorials/sing-box-config-and-rules/', tag: 'sing-box' },
      { title: 'Stash 客户端教程：iOS 与 macOS 订阅配置、规则覆写与常见问题排查', href: '/airport-tutorials/stash-ios-macos-setup/', tag: 'Stash' },
      { title: 'Surge 使用指南：macOS 与 iOS 托管配置、策略组及 DNS 注意事项', href: '/airport-tutorials/surge-macos-ios-guide/', tag: 'Surge' }
    ]
  },
  {
    id: 'tut-07-subscription',
    code: '07',
    title: '订阅与节点管理',
    shortTitle: '订阅管理',
    description: '系统讲清订阅格式转换、节点测速筛选、多设备并发与订阅 Token 防泄露机制。',
    keywords: ['订阅链接', '订阅转换', '节点筛选', '延迟测试', '多设备'],
    subTopics: [
      { title: '订阅链接是什么', href: '/airport-tutorials/subscription-converter-and-multi-device/', keywords: ['订阅链接', 'YAML', 'Base64'] },
      { title: '订阅转换原理', href: '/airport-tutorials/subscription-converter-and-multi-device/', keywords: ['订阅转换', '安全边界'] },
      { title: '订阅更新方法', href: '/airport-tutorials/subscription-update-failed-fix/', keywords: ['订阅更新', '自动更新'] },
      { title: '节点筛选', href: '/airport-tutorials/subscription-converter-and-multi-device/', keywords: ['节点筛选', '正则过滤'] },
      { title: '节点延迟测试', href: '/airport-speed-test/icmp-vs-url-test/', keywords: ['真连接测试', 'URL-Test'] },
      { title: '多设备订阅管理', href: '/airport-recommendation/multi-device/', keywords: ['多设备', '并发限制'] }
    ],
    articles: [
      { title: '订阅转换原理与多设备订阅管理：节点筛选、自动更新与安全规范', href: '/airport-tutorials/subscription-converter-and-multi-device/', tag: '管理核心' },
      { title: 'ICMP Ping与URL-Test真连接延迟区别：别被虚假低延迟欺骗', href: '/airport-speed-test/icmp-vs-url-test/', tag: '测速原理' },
      { title: '多设备机场推荐指南：家庭/工作室多终端同时在线选型要点', href: '/airport-recommendation/multi-device/', tag: '多端选型' }
    ]
  },
  {
    id: 'tut-08-rules',
    code: '08',
    title: '规则分流与网络配置',
    shortTitle: '规则与DNS',
    description: '厘清全局/规则/直连模式边界、Fake-IP 与 Redir-Host 差异及 TUN 虚拟网卡。',
    keywords: ['全局模式', '规则模式', '直连模式', 'Fake-IP', 'TUN', '分应用代理'],
    subTopics: [
      { title: '全局模式', href: '#part-5-modes', keywords: ['全局模式', 'Global'] },
      { title: '规则模式', href: '/airport-tutorials/clash-rule-and-tun-guide/', keywords: ['规则模式', 'Rule'] },
      { title: '直连模式', href: '#part-5-modes', keywords: ['直连模式', 'Direct'] },
      { title: 'DNS设置', href: '/airport-knowledge/fake-ip-vs-redir-host/', keywords: ['Fake-IP', 'Redir-Host'] },
      { title: 'TUN虚拟网卡', href: '/airport-tutorials/clash-rule-and-tun-guide/', keywords: ['TUN', '虚拟网卡'] },
      { title: '分应用代理', href: '/airport-tutorials/v2rayng-setup-and-routing/', keywords: ['分应用代理'] }
    ],
    articles: [
      { title: 'Clash规则分流（Rule）与系统代理vs TUN模式深度教程', href: '/airport-tutorials/clash-rule-and-tun-guide/', tag: 'Rule与TUN' },
      { title: 'Fake-IP与Redir-Host模式有什么区别？DNS解析原理与选择建议', href: '/airport-knowledge/fake-ip-vs-redir-host/', tag: 'DNS模式' },
      { title: 'macOS客户端配置指南：Apple Silicon与Intel Mac机场代理设置', href: '/airport-tutorials/macos-clash-verge-setup/', tag: 'macOS配置' }
    ]
  },
  {
    id: 'tut-09-ai',
    code: '09',
    title: 'AI工具使用教程',
    shortTitle: 'AI工具',
    description: '解决 ChatGPT、Claude、Gemini、Cursor 与终端 CLI 在代理环境下的风控与连接问题。',
    keywords: ['ChatGPT', 'Claude', 'Gemini', 'Cursor', 'AI编程', '防降智'],
    subTopics: [
      { title: 'ChatGPT使用环境配置', href: '/ai-network/chatgpt-claude-node-requirements/', keywords: ['ChatGPT', '地区要求'] },
      { title: 'Claude网络连接排查', href: '/ai-network/avoid-ai-ip-ban-and-captcha/', keywords: ['Claude', 'IP纯净度'] },
      { title: 'Gemini使用环境', href: '/ai-network/chatgpt-claude-node-requirements/', keywords: ['Gemini', 'Google AI'] },
      { title: 'Cursor配置', href: '/ai-network/ai-coding-cli-proxy-setup/', keywords: ['Cursor', 'IDE代理'] },
      { title: 'AI编程工具网络问题', href: '/ai-network/ai-coding-cli-proxy-setup/', keywords: ['Claude Code', '终端代理'] }
    ],
    articles: [
      { title: 'ChatGPT与Claude对机场节点的真实要求：IP纯净度、地区限制与稳定性', href: '/ai-network/chatgpt-claude-node-requirements/', tag: '节点选型' },
      { title: '为什么用ChatGPT频繁弹验证或降智？共享IP风控原理与切换策略', href: '/ai-network/avoid-ai-ip-ban-and-captcha/', tag: '防风控' },
      { title: 'AI编程工具与CLI终端（Cursor/Claude Code/Copilot）代理环境配置指南', href: '/ai-network/ai-coding-cli-proxy-setup/', tag: '开发工具' }
    ]
  },
  {
    id: 'tut-10-troubleshooting',
    code: '10',
    title: '常见故障与解决方案',
    shortTitle: '故障排查',
    description: '集中排查订阅更新失败、节点全 Timeout、断网残留端口、DNS 泄漏与网速异常。',
    keywords: ['连接超时', '订阅更新失败', 'Timeout', 'DNS解析失败', '关闭Clash断网'],
    subTopics: [
      { title: '客户端连接超时', href: '/airport-tutorials/node-timeout-system-time-fix/', keywords: ['Timeout', '时间同步'] },
      { title: '订阅更新失败', href: '/airport-tutorials/subscription-update-failed-fix/', keywords: ['Failed to fetch', '订阅失败'] },
      { title: '节点全部不可用', href: '/airport-tutorials/node-timeout-system-time-fix/', keywords: ['节点不可用', '内核过期'] },
      { title: '软件连接但无法访问网页', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', keywords: ['端口冲突', '系统代理'] },
      { title: 'DNS解析失败', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', keywords: ['DNS解析失败', 'DNS泄漏'] },
      { title: '网络速度异常', href: '/airport-speed-test/why-speeds-vary-by-time/', keywords: ['速度异常', '晚高峰'] }
    ],
    articles: [
      { title: '机场订阅更新失败（Failed to fetch / 超时）原因与五步解决办法', href: '/airport-tutorials/subscription-update-failed-fix/', tag: '订阅排错' },
      { title: '节点全部Timeout超时怎么办？系统时间同步误差与内核过期排查', href: '/airport-tutorials/node-timeout-system-time-fix/', tag: '超时排错' },
      { title: '关闭代理软件后浏览器上不了网？本地端口残留与DNS恢复教程', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', tag: '断网修复' }
    ]
  }
];

export const CLIENT_GUIDES: ClientGuidePage[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    shortName: 'Clash Verge Rev',
    platforms: 'Windows / macOS / Linux',
    licenseType: '开源免费（GPL-3.0）',
    coreEngine: '内置 Mihomo（原 Clash.Meta）',
    subscriptionFormat: 'Clash / Mihomo YAML 订阅',
    seoTitle: 'Clash Verge Rev 客户端专题教程 - 安装、订阅导入与TUN配置',
    seoDescription: 'Clash Verge Rev 桌面端专题指南，涵盖 Windows 与 macOS 安装准备、订阅导入、Rule 分流、TUN 模式切换及常见连接故障排查。',
    intro: 'Clash Verge Rev 是目前桌面端（Windows、macOS、Linux）装机量与社区维护度极高的开源代理客户端。它基于 Rust + Tauri 构建并内置现代化的 Mihomo 内核，界面清晰、内存占用低，原生支持 VLESS、Reality、Trojan、Hysteria 2 等主流协议，适合搭配 2027 机场榜收录的 23 家机场使用。',
    diagram: {
      src: '/images/diagrams/clash-verge-subscription-flow.svg',
      alt: 'Clash Verge Rev 安装与订阅导入五步操作流程示意图',
      caption: 'Clash Verge Rev 安装、订阅导入与代理开启原创操作流程示意图'
    },
    preparation: [
      '确认电脑操作系统版本（Windows 10/11 64位，或 macOS 12+ Apple Silicon / Intel）。',
      '卸载或退出其他正在运行的旧版 Clash for Windows、v2rayN 或企业 VPN，避免端口与服务冲突。',
      '在机场用户中心复制「Clash / Mihomo 订阅链接」，确认套餐处于有效期内。'
    ],
    installSteps: [
      '从 Clash Verge Rev 官方 GitHub Releases 下载对应架构的安装包（Windows 选 x64 setup；macOS M系列芯片选 aarch64 dmg）。',
      'Windows 运行安装向导并允许防火墙放行；macOS 拖入 Applications 文件夹并完成首次安全打开授权。',
      '启动软件后在「设置」中确认语言为简体中文，检查右侧 Mihomo 核心版本号是否为当前稳定版。'
    ],
    subscriptionSteps: [
      '点击左侧菜单「订阅（Profiles）」。',
      '将复制好的机场订阅 URL 粘贴至顶部输入框，点击右侧「导入（Import）」。',
      '导入成功后点击该订阅卡片使其左侧出现高亮激活标记，并可按需设置 24 小时自动更新。'
    ],
    basicConfig: [
      '进入左侧「代理（Proxies）」页，确认顶部运行模式处于「规则（Rule）」模式。',
      '点击策略组右侧的测速图标执行延迟测试，挑选延迟适中且非高倍率异常的地区节点。',
      '进入「设置（Settings）」，打开「系统代理（System Proxy）」开关，浏览器即可立即使用。'
    ],
    advancedSettings: [
      '若终端、Git、Cursor 或游戏流量不遵循系统代理，可在「设置」中先安装服务模式（Service Mode），再开启「TUN 模式（虚拟网卡）」。',
      '如需对特定域名做自定义分流或强制直连，建议使用「脚本/覆写（Merge/Script）」功能而非直接修改远程订阅，避免更新后被覆盖。',
      '日常使用完毕后建议正常退出软件，确保系统代理开关被自动清理还原。'
    ],
    faqs: [
      { q: '系统代理和 TUN 模式可以同时打开吗？', a: '日常网页浏览只需开系统代理；开启 TUN 模式后系统所有流量都会被虚拟网卡接管，此时可关闭系统代理或仅保留其一，避免不必要的双重处理。' },
      { q: '为什么导入订阅时提示 Failed to fetch？', a: '多半因当前系统开着失效代理、本地 DNS 污染或订阅域名需要更换。请先关闭系统代理后重试，或登录机场官网复制最新防屏蔽订阅链接。' }
    ],
    troubleshooting: [
      { issue: '关闭软件后浏览器全面断网', cause: '强杀进程或异常断电导致 Windows/macOS 系统代理仍指向本地 127.0.0.1:7897', fix: '手动进入系统网络设置关闭「使用代理服务器」，或重新打开 Clash Verge Rev 后正常退出。' },
      { issue: '节点延迟测试全部显示 Timeout', cause: '电脑系统时间偏差过大或本地节点配置已过期', fix: '同步操作系统自动时间与时区，并在「订阅」页点击更新订阅。' }
    ],
    relatedArticles: [
      { title: 'Clash Verge Rev基础操作：从安装、导入订阅到系统代理开启', href: '/airport-tutorials/clash-verge-subscription/', summary: '完整覆盖安装来源核验、订阅导入、延迟测速与系统代理开关五步流程。' },
      { title: 'Clash规则分流（Rule）与系统代理vs TUN模式深度教程', href: '/airport-tutorials/clash-rule-and-tun-guide/', summary: '拆解 Rule 规则命中顺序以及系统代理与 TUN 虚拟网卡的适用边界。' },
      { title: 'macOS客户端配置指南：Apple Silicon与Intel Mac机场代理设置', href: '/airport-tutorials/macos-clash-verge-setup/', summary: '针对 Mac 用户的权限放行、芯片架构选包与终端代理环境变量说明。' }
    ],
    relatedClients: [
      { name: 'Mihomo', href: '/airport-tutorials/clients/mihomo/' },
      { name: 'v2rayN', href: '/airport-tutorials/clients/v2rayn/' },
      { name: 'Stash', href: '/airport-tutorials/clients/stash/' }
    ]
  },
  {
    slug: 'mihomo',
    name: 'Mihomo（原 Clash.Meta）',
    shortName: 'Mihomo',
    platforms: 'Windows / macOS / Linux（含 Mihomo Party 等 GUI）',
    licenseType: '开源免费（GPL-3.0）',
    coreEngine: 'Mihomo 内核',
    subscriptionFormat: 'Clash / Mihomo YAML 订阅',
    seoTitle: 'Mihomo 客户端专题教程 - 内核特性、Mihomo Party 配置与规则指南',
    seoDescription: 'Mihomo（原 Clash.Meta）专题教程，详解现代内核对 VLESS/Reality/Hysteria2 的支持、Mihomo Party 配置流程及常见故障排查。',
    intro: 'Mihomo（前身为 Clash.Meta）是目前开源社区最核心的代理内核之一，为 Clash Verge Rev、Mihomo Party、FlClash 等众多现代图形客户端提供底层路由、DNS 与协议解析能力。它率先补齐了 VLESS Reality、Hysteria 2、Fake-IP 增强与 GEOSITE 规则集等现代特性，是 2027 年对接 VLESS 机场的主力内核标准。',
    preparation: [
      '决定使用集成内核的图形界面（如 Mihomo Party 或 Clash Verge Rev），还是服务器/路由器纯命令行内核。',
      '从机场后台获取明确支持 Clash.Meta / Mihomo 的订阅链接。',
      '确保本机未运行冲突的虚拟网卡服务（如其他 TUN 工具）。'
    ],
    installSteps: [
      '前往 Mihomo Party 或官方 Mihomo 内核 GitHub 仓库下载对应平台版本。',
      '安装并启动图形客户端后，确认核心已切换至最新稳定版 Mihomo 内核。',
      '检查本地混合端口（默认通常为 7890 或 7897）未被其他程序占用。'
    ],
    subscriptionSteps: [
      '在客户端「订阅管理」或「Profiles」中粘贴机场提供的 Clash/Mihomo 订阅 URL。',
      '拉取完成后确认节点列表中能正常显示 VLESS 等协议节点，无不支持提示。',
      '开启定期自动更新以同步机场节点变动。'
    ],
    basicConfig: [
      '保持出站模式为「规则（Rule）」。',
      '在 DNS 设置中根据本地网络环境选择 Fake-IP（响应快）或 Redir-Host（局域网兼容性更好）。',
      '通过系统代理或虚拟网卡接管设备流量并完成连通性测试。'
    ],
    advancedSettings: [
      '利用 Mihomo 的 `sniffer` 域名嗅探能力，准确识别通过 IP 直连的客户端请求并按域名规则分流。',
      '使用 `override` 覆写机制统一管理个人自定义规则与外部开源规则集（MRS 二进制格式），降低内存开销。',
      '在多设备或软路由场景下，可通过 External Controller（RESTful API + MetaCubeXD 面板）远程切换节点。'
    ],
    faqs: [
      { q: 'Mihomo 和老版 Clash 内核有什么区别？', a: '老版原版 Clash 内核已停止更新，不支持 VLESS、Reality 与 Hysteria 2；而 Mihomo 持续维护并完整支持这些现代协议，兼容 23 家收录品牌。' },
      { q: '为什么有些老教程里的 YAML 在 Mihomo 中报错？', a: '部分过时参数已升级为更规范的字段写法，建议使用机场最新下发的 Mihomo 订阅模板。' }
    ],
    troubleshooting: [
      { issue: '日志提示 unsupported proxy type: vless', cause: '误切换成了老旧的原版 Clash 内核', fix: '在客户端设置中把内核切换回 Mihomo (Clash.Meta) 并更新客户端至最新版本。' },
      { issue: '开启嗅探后局域网设备访问异常', cause: '未把局域网网段或内网域名加入 skip-domain / 绕过列表', fix: '在覆写配置中添加局域网 IP 段直连及内网后缀过滤。' }
    ],
    relatedArticles: [
      { title: 'Mihomo客户端入门：现代Clash.Meta内核特性与Mihomo Party指南', href: '/airport-tutorials/mihomo/', summary: '详解 Mihomo 内核技术演进、与原版 Clash 差异及 Mihomo Party 安装配置。' },
      { title: 'Fake-IP与Redir-Host模式有什么区别？DNS解析原理与选择建议', href: '/airport-knowledge/fake-ip-vs-redir-host/', summary: '对比 Mihomo 中两种核心 DNS 映射模式的速度与兼容边界。' },
      { title: 'Clash规则分流（Rule）与系统代理vs TUN模式深度教程', href: '/airport-tutorials/clash-rule-and-tun-guide/', summary: '系统讲解 Mihomo 规则匹配机制与 TUN 虚拟网卡模式。' }
    ],
    relatedClients: [
      { name: 'Clash Verge Rev', href: '/airport-tutorials/clients/clash-verge-rev/' },
      { name: 'sing-box', href: '/airport-tutorials/clients/sing-box/' },
      { name: 'Stash', href: '/airport-tutorials/clients/stash/' }
    ]
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    shortName: 'Shadowrocket',
    platforms: 'iOS / iPadOS / macOS (Apple Silicon)',
    licenseType: 'App Store 付费买断',
    coreEngine: 'Shadowrocket 原生引擎',
    subscriptionFormat: '通用订阅 / Shadowrocket 订阅 / Base64',
    seoTitle: 'Shadowrocket 小火箭专题教程 - iOS订阅导入、路由分流与防锁机指南',
    seoDescription: 'Shadowrocket（小火箭）iOS 专题指南，涵盖外区 Apple ID 安全下载规范、扫码与 URL 导入订阅、配置路由分流与常见 Timeout 排查。',
    intro: 'Shadowrocket（中文常称「小火箭」）是 iPhone 与 iPad 上最广为人知的轻量级代理客户端之一。它对协议格式的兼容性极强，支持 Shadowsocks、VLESS、Trojan、VMess 与 Hysteria 2，且支持扫码导入、Safari 一键唤醒和丰富的外部规则分流配置，非常适合苹果手机用户日常使用。',
    diagram: {
      src: '/images/diagrams/shadowrocket-subscription-flow.svg',
      alt: 'Shadowrocket 小火箭 iOS 订阅配置四步操作流程示意图',
      caption: 'Shadowrocket 正版获取、订阅导入、规则分流与 VPN 开启原创操作流程示意图'
    },
    preparation: [
      '准备一个安全可靠的本人外区 Apple ID（切勿在系统 iCloud 登录陌生共享账号）。',
      '确保 iPhone/iPad 系统时间设为自动同步，且当前未开启其他冲突 VPN。',
      '在机场后台复制通用订阅或 Shadowrocket 专用订阅链接。'
    ],
    installSteps: [
      '仅打开手机「App Store」右上角头像退出国区账号，登录外区 Apple ID（若弹窗提示 Apple ID 安全，切勿绑定他人的手机号或点错继续升级双重认证）。',
      '搜索「Shadowrocket」并核对开发者信息后完成购买与下载。',
      '下载完成后立即在 App Store 退回自己的常用国区账号，切勿全程在手机系统「设置」顶栏登录他人账号。'
    ],
    subscriptionSteps: [
      '方式一：点击小火箭首页右上角「+」，类型选「Subscribe」，粘贴机场订阅 URL 并填好备注保存。',
      '方式二：点击首页左上角扫码框，直接扫描电脑端机场后台的订阅二维码。',
      '方式三：使用 iPhone 自带 Safari 浏览器登录机场面板，点击「一键导入 Shadowrocket」自动唤醒。'
    ],
    basicConfig: [
      '在首页将「全局路由」设置为「配置（Config）」，切勿长期使用「代理（Proxy）」全走代理。',
      '点击「连通性测试」对节点批量测速，选定延迟适中且稳定的目标地区节点。',
      '打开首页顶部总开关，首次连接输入锁屏密码允许添加 VPN 配置。'
    ],
    advancedSettings: [
      '进入「设置 → 订阅」，开启「打开时更新」与「自动后台更新」，保持节点列表自动同步。',
      '在「配置」标签页中可使用社区维护的去广告或 AI 专用规则集替换默认精简配置。',
      '针对需要固定地区 IP 的 AI 应用，建议在规则策略组中单独锁定单个节点而非使用自动测速组。'
    ],
    faqs: [
      { q: '为什么国区 App Store 搜不到 Shadowrocket？', a: '该应用目前未在中国大陆区 App Store 上架，需要通过外区（如美区、港区、日区等）Apple ID 下载。' },
      { q: '小火箭顶部开启了但右上角没出现 VPN 图标怎么办？', a: '检查是否选了失效节点或「全局路由」被误设为了「直连（Direct）」，重新选定可用节点并切回「配置」即可。' }
    ],
    troubleshooting: [
      { issue: '订阅更新提示连接超时或无节点', cause: '微信/QQ内置浏览器截断链接、本地网络拦截订阅域名或开着失效代理更新', fix: '改用 Safari 复制完整链接，先关闭顶部开关再点更新订阅。' },
      { issue: '所有节点测速全部显示超时', cause: 'iOS 系统时间未自动同步或机场套餐已到期/超流量', fix: '前往系统「通用 → 日期与时间」开启自动设置，并登录机场确认套餐状态。' }
    ],
    relatedArticles: [
      { title: 'Shadowrocket（小火箭）怎么添加机场订阅？扫码与URL导入完整步骤', href: '/airport-tutorials/shadowrocket-add-subscription/', summary: '详细对比粘贴 URL、扫码与 Safari 一键唤醒三种导入方法。' },
      { title: 'Shadowrocket全局路由「配置」分流与节点测速设置详解', href: '/airport-tutorials/shadowrocket-routing-rules/', summary: '讲清「配置」「代理」「直连」「场景」四种路由区别与规则配置。' },
      { title: 'iOS获取Shadowrocket必读安全须知：外区Apple ID防锁机规范', href: '/airport-tutorials/shadowrocket-apple-id-safety/', summary: '重点警示不要在系统设置登录共享 Apple ID，保护个人设备数据安全。' }
    ],
    relatedClients: [
      { name: 'Stash', href: '/airport-tutorials/clients/stash/' },
      { name: 'Surge', href: '/airport-tutorials/clients/surge/' },
      { name: 'v2rayNG', href: '/airport-tutorials/clients/v2rayng/' }
    ]
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    shortName: 'v2rayN',
    platforms: 'Windows / Linux / macOS（v7+ 跨平台版）',
    licenseType: '开源免费（GPL-3.0）',
    coreEngine: 'Xray-core / sing-box / Mihomo 多核心',
    subscriptionFormat: 'V2Ray Base64 / 通用订阅 / Clash YAML',
    seoTitle: 'v2rayN 客户端专题教程 - Windows安装、双内核切换与系统代理配置',
    seoDescription: 'v2rayN Windows 专题指南，涵盖 With-Core 完整包解压规范、订阅分组设置、绕过大陆路由、真连接测速与系统代理断网排查。',
    intro: 'v2rayN 是 Windows 平台上历史悠久且极其轻量的开源代理管理客户端。它支持同时挂载 Xray-core、sing-box 与 Mihomo 内核，既可以一键导入整套机场订阅，也方便单独测试、编辑与排序节点，非常适合偏好简洁单窗口操作体验的 Windows 用户。',
    diagram: {
      src: '/images/diagrams/v2rayn-system-proxy-flow.svg',
      alt: 'v2rayN Windows 安装与系统代理设置四步操作流程示意图',
      caption: 'v2rayN 完整包解压、订阅分组更新、真连接测速与系统代理开启流程示意图'
    },
    preparation: [
      '确认电脑为 Windows 10/11 64 位系统，并预留非中文、非系统保护目录（如 D:\\Tools\\v2rayN）。',
      '确保电脑已安装对应运行环境或直接下载官方包含完整运行库的整合压缩包。',
      '从机场后台复制「V2Ray 订阅」或「通用订阅」链接。'
    ],
    installSteps: [
      '前往 v2rayN 官方 GitHub Releases 下载文件名包含「With-Core」的压缩包（避免缺少 Xray/sing-box 核心文件）。',
      '将压缩包完整解压至纯英文文件夹路径中，切勿直接在压缩包预览窗口内双击运行。',
      '双击 `v2rayN.exe` 启动程序，在右下角系统托盘找到图标右键或双击打开主界面。'
    ],
    subscriptionSteps: [
      '点击顶部「订阅分组」 → 「订阅分组设置」 → 「添加」。',
      '填写备注并粘贴机场订阅 URL，点击确定保存。',
      '回到主界面点击「订阅分组」 → 「更新全部订阅（不通过代理）」，拉取节点列表。'
    ],
    basicConfig: [
      '选中全部节点后按快捷键 `Ctrl + R` 执行真连接延迟测试（Real Delay）。',
      '选中一个延迟较低的节点按 `Enter` 设为活动服务器。',
      '在软件底部状态栏，将系统代理设为「自动配置系统代理」（托盘图标变为红色），并将路由设为「绕过大陆（Bypass CN）」。'
    ],
    advancedSettings: [
      '若机场使用了特殊混合订阅或需要新版规则引擎，可在节点或核心类型设置中切换使用 `sing-box` 或 `Mihomo` 核心。',
      '对于命令行终端或不支持系统代理的应用，可按需开启底部「Tun 模式」（需管理员权限）。',
      '在「设置 → 参数设置」中可配置开机自启与本地混合代理端口。'
    ],
    faqs: [
      { q: '为什么解压后打开 v2rayN 提示缺少内核或无法启动节点？', a: '多半下载了不含核心的精简版包，或被 Windows Defender 误删了 xray.exe。请下载 With-Core 完整版并将目录加入安全中心排除项。' },
      { q: 'v2rayN 一定要用「真连接测试」吗？', a: '是的，Ctrl+P 的 TCP Ping 仅测入口端口连通性，Ctrl+R 的真连接测试才会验证节点能否真实握手返回网页响应。' }
    ],
    troubleshooting: [
      { issue: '强制关闭软件或重启后浏览器完全上不了网', cause: 'Windows 代理配置仍残留指向本地端口', fix: '打开 Windows 设置 → 网络和 Internet → 代理，关闭「使用代理服务器」。' },
      { issue: '打开网页提示国内也走代理很慢', cause: '底部路由模式误选为了「全局（Global）」', fix: '将底部路由下拉框切回「绕过大陆（Bypass CN）」。' }
    ],
    relatedArticles: [
      { title: 'Windows网络代理基础配置：v2rayN与系统代理设置完整指南', href: '/airport-tutorials/v2rayn-subscription-setup/', summary: '详解 v2rayN 解压路径、订阅分组更新、路由分流与内核切换。' },
      { title: '关闭代理软件后浏览器上不了网？本地端口残留与DNS恢复教程', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', summary: '彻底解决强退客户端后 Windows 端口残留造成的全面断网。' },
      { title: 'ICMP Ping与URL-Test真连接延迟区别：别被虚假低延迟欺骗', href: '/airport-speed-test/icmp-vs-url-test/', summary: '理解真连接测速原理，学会科学筛选机场节点。' }
    ],
    relatedClients: [
      { name: 'Clash Verge Rev', href: '/airport-tutorials/clients/clash-verge-rev/' },
      { name: 'v2rayNG', href: '/airport-tutorials/clients/v2rayng/' },
      { name: 'sing-box', href: '/airport-tutorials/clients/sing-box/' }
    ]
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    shortName: 'v2rayNG',
    platforms: 'Android 手机 / 平板 / TV',
    licenseType: '开源免费（GPL-3.0）',
    coreEngine: 'Xray-core',
    subscriptionFormat: 'V2Ray Base64 / 通用订阅',
    seoTitle: 'v2rayNG 客户端专题教程 - Android安装、分应用代理与后台保活指南',
    seoDescription: 'v2rayNG Android 专题教程，详解 arm64-v8a 安装包选择、V2Ray 订阅导入、绕过大陆路由、分应用代理排除网银及国产系统后台保活方法。',
    intro: 'v2rayNG 是 Android 生态中最轻量、稳定的开源代理客户端。它内置 Xray-core 核心，无需复杂的 YAML 规则配置，支持绕过局域网及大陆地址、灵活的分应用代理（黑名单/白名单）以及真连接延迟测试，是安卓用户接入 VLESS 机场的首选方案之一。',
    diagram: {
      src: '/images/diagrams/v2rayng-node-setup-flow.svg',
      alt: 'v2rayNG Android 订阅与分应用代理配置流程示意图',
      caption: 'v2rayNG 安装包核验、订阅导入、分应用代理与 VPN 授权操作流程示意图'
    },
    preparation: [
      '确认 Android 设备版本（建议 Android 7.0 以上）且未同时开启其他 VPN 类软件。',
      '在机场后台复制「V2Ray 订阅」或「通用订阅」链接（注意不要误复制 Clash YAML 专用链接）。',
      '了解手机处理器架构（近五年主流机型均为 arm64-v8a）。'
    ],
    installSteps: [
      '从 v2rayNG 官方 GitHub Releases 下载 `arm64-v8a.apk`（若不确定处理器架构可下载 `universal.apk`）。',
      '允许系统安装未知来源应用并完成安装。',
      '首次打开应用后暂不点击连接，先进入菜单配置订阅与路由规则。'
    ],
    subscriptionSteps: [
      '点击左上角菜单 → 「订阅分组设置」 → 右上角「+」号。',
      '填写备注名称，将 V2Ray 订阅链接粘贴至「地址（url）」栏并点击保存。',
      '返回主界面，点击右上角「⋮」 → 「更新订阅」拉取全部节点。'
    ],
    basicConfig: [
      '进入「设置 → 路由设置 → 预定义规则」，选择「绕过局域网及大陆地址」。',
      '返回节点列表，点击右上角「⋮」 → 「测试全部配置真连接」，挑选延迟正常的可用节点。',
      '点击右下角圆形按钮，在系统弹窗中点击「确定」授予 VPN 权限，状态栏出现钥匙/VPN 图标即连接成功。'
    ],
    advancedSettings: [
      '进入「设置 → 分应用代理」，开启后选「绕过模式」，将手机银行、政务服务、本地网盘等无需代理的 App 勾选绕过。',
      '进入手机系统设置，把 v2rayNG 的电池优化设为「无限制」并在多任务卡片加锁，防止锁屏后被杀后台。',
      '如需将手机网络共享给局域网其他设备，可按需开启「允许来自局域网的连接」。'
    ],
    faqs: [
      { q: '为什么导入机场链接后点更新订阅显示 0 个节点？', a: '最常见的原因是复制了 Clash YAML 格式链接而非 V2Ray Base64 链接，或者链接前后带上了多余文字。' },
      { q: '为什么用一会儿锁屏再打开就断网了？', a: '国产定制安卓系统（MIUI、ColorOS、HarmonyOS等）默认会清理后台 VPN 进程，关闭省电限制即可解决。' }
    ],
    troubleshooting: [
      { issue: '点击连接后所有节点都无法打开海外网页', cause: '手机系统时间未自动同步或选到了机场虚拟信息行（如剩余流量提示行）', fix: '开启系统自动时区时间，并切换到真实的国家/地区节点。' },
      { issue: '国内银行 App 打开提示网络环境不安全', cause: '银行 App 检测到了全局虚拟网卡通道', fix: '在 v2rayNG「分应用代理」的绕过模式中勾选该银行 App。' }
    ],
    relatedArticles: [
      { title: 'v2rayNG Android完整教程：安装、订阅导入、分应用代理与权限配置', href: '/airport-tutorials/v2rayng-setup-and-routing/', summary: '手把手完成 APK 选型、订阅导入、绕过大陆与分应用代理全配置。' },
      { title: 'Android客户端实操对比：Clash Meta for Android与v2rayNG配置步骤', href: '/airport-tutorials/android-clients-setup/', summary: '对比两款主流安卓客户端的界面差异、规则能力与内存占用。' },
      { title: '手机网络配置常见问题：iOS Shadowrocket与Android客户端避坑清单', href: '/airport-tutorials/mobile-network-faq/', summary: '汇总移动端后台保活、蜂窝网络切换与 DNS 常见问题。' }
    ],
    relatedClients: [
      { name: 'v2rayN', href: '/airport-tutorials/clients/v2rayn/' },
      { name: 'sing-box', href: '/airport-tutorials/clients/sing-box/' },
      { name: 'Shadowrocket', href: '/airport-tutorials/clients/shadowrocket/' }
    ]
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    shortName: 'sing-box',
    platforms: 'Windows / macOS / Linux / iOS (SFI) / Android (SFA)',
    licenseType: '开源免费（GPL-3.0）',
    coreEngine: 'sing-box 核心',
    subscriptionFormat: 'sing-box JSON 配置',
    seoTitle: 'sing-box 客户端专题教程 - 全平台核心、rule_set配置与跨端实践',
    seoDescription: 'sing-box 专题指南，介绍 SFI/SFA/SFM 官方客户端、四段式 JSON 配置结构、.srs 二进制 rule_set 规则集及 1.11+ 版本语法差异排错。',
    intro: 'sing-box 是新一代全平台通用代理平台，使用 Go 语言编写并采用统一的结构化 JSON 配置体系。它原生提供 iOS（SFI）、Android（SFA）与 macOS（SFM）官方客户端，同时也是 v2rayN 等工具内置的核心之一，以低内存占用、二进制 `.srs` 规则集和极高的路由灵活性著称。',
    diagram: {
      src: '/images/diagrams/sing-box-config-architecture.svg',
      alt: 'sing-box 基础配置架构与流量流向示意图',
      caption: 'sing-box 配置文件 inbounds、dns、route 与 outbounds 四层流量链路示意图'
    },
    preparation: [
      '确认所使用的机场后台直接提供 sing-box 订阅，或已准备好合规的本地/官方 JSON 转换方案。',
      '核对客户端内置的 sing-box 核心版本号（如 1.10.x 与 1.11+ 存在配置语法演进差异）。',
      '苹果用户需准备外区 Apple ID 从 App Store 获取官方 SFI / SFM。'
    ],
    installSteps: [
      '根据设备平台下载对应客户端：iOS/macOS 在 App Store 搜索 `sing-box`（SFI/SFM），Android 在官方 GitHub Releases 下载 SFA APK。',
      'Windows 用户可直接使用内置 sing-box 核心的 v2rayN 或 GUI.for.SingBox。',
      '启动后熟悉「Profiles（配置）」「Overview（概览）」与「Logs（日志）」三个核心面板。'
    ],
    subscriptionSteps: [
      '在「Profiles」页点击新建配置，类型选择「Remote（远程）」。',
      '粘贴机场提供的 sing-box 订阅 JSON 地址并设置自动更新间隔。',
      '下载完成后切换至「Overview」激活该配置并开启系统 VPN/TUN 开关。'
    ],
    basicConfig: [
      '在 `Groups` 面板中选择节点策略组并执行 URLTest 延迟测试。',
      '确保路由默认规则包含私有 IP 直连与大陆域名/IP 规则集（`geosite-cn`、`geoip-cn`）分流。',
      '通过「Logs」日志视图确认海外域名命中代理出站、国内域名命中 `direct`。'
    ],
    advancedSettings: [
      '使用官方维护的 `.srs` 二进制 `rule_set` 替代旧版大型 `.db` 数据库，显著降低移动端内存占用。',
      '在 `dns` 模块中合理配置 `remote` 与 `local` 分流解析，结合 `fakeip` 提高首包响应速度。',
      '手动修改 JSON 配置后，利用 `sing-box check -c config.json` 校验语法后再投入使用。'
    ],
    faqs: [
      { q: '为什么导入旧版机场 sing-box 配置会报错提示字段已废弃或失败？', a: 'sing-box 1.11+ 对 inbound sniff 和 dns/route 字段做了结构升级，旧版配置在新客户端中需使用更新后的模板。' },
      { q: 'sing-box 适合纯零基础新手吗？', a: '如果机场原生提供了 SFI/SFA 一键订阅，新手也可直接使用；若需要手动转换或改 JSON，建议先用 Clash Verge Rev 或 Shadowrocket。' }
    ],
    troubleshooting: [
      { issue: '启动时报错提示 rule_set 下载失败', cause: '首次拉取远程 .srs 文件直连 GitHub 超时', fix: '将 rule_set 的 download_detour 指向代理出站或等待网络恢复后重试。' },
      { issue: '日志正常但浏览器打不开页面', cause: '本地 DNS 解析死锁或与电脑上其他 TUN 工具冲突', fix: '检查 `dns` 是否为机场节点域名配置了直连解析，并关闭其他开启 TUN 的客户端。' }
    ],
    relatedArticles: [
      { title: 'sing-box基础配置说明：全平台通用新一代代理核心入门', href: '/airport-tutorials/sing-box/', summary: '全面介绍 sing-box 定位、官方多端应用与核心协议特性。' },
      { title: 'sing-box配置实操教程：JSON结构解析、rule_set规则集与出站管理', href: '/airport-tutorials/sing-box-config-and-rules/', summary: '逐层拆解 inbounds、dns、route、rule_set 与 outbounds 写法。' },
      { title: 'Fake-IP与Redir-Host模式有什么区别？DNS解析原理与选择建议', href: '/airport-knowledge/fake-ip-vs-redir-host/', summary: '理解 sing-box 中 Fake-IP 机制与防 DNS 泄漏要点。' }
    ],
    relatedClients: [
      { name: 'Mihomo', href: '/airport-tutorials/clients/mihomo/' },
      { name: 'v2rayN', href: '/airport-tutorials/clients/v2rayn/' },
      { name: 'Clash Verge Rev', href: '/airport-tutorials/clients/clash-verge-rev/' }
    ]
  },
  {
    slug: 'stash',
    name: 'Stash',
    shortName: 'Stash',
    platforms: 'iOS / iPadOS / macOS / tvOS',
    licenseType: 'App Store 付费买断',
    coreEngine: 'Clash / Mihomo 兼容引擎',
    subscriptionFormat: 'Clash / Mihomo YAML 订阅',
    seoTitle: 'Stash 客户端专题教程 - iOS与macOS订阅配置、Override覆写指南',
    seoDescription: 'Stash 苹果生态专题指南，详解如何通过 Clash YAML 订阅在 iPhone、iPad 与 Mac 上实现规则分流、Override 覆写与 iCloud 多端同步。',
    intro: 'Stash 是专为苹果全生态（iPhone、iPad、Mac、Apple TV）打造的规则代理客户端。它与桌面端 Clash Verge Rev / Mihomo 共享同一套 YAML 配置语法，同时提供原生的 SwiftUI 交互界面、iCloud 多端同步以及强大的 Override（覆写）机制，非常适合桌面用 Clash、移动端用 iPhone 的用户。',
    preparation: [
      '准备外区 Apple ID（仅在 App Store 登录下载，切勿在系统设置登录共享 ID）。',
      '确认机场后台提供「Clash / Mihomo 订阅」链接。',
      '关闭设备上正在运行的 Shadowrocket、Surge 或其他 VPN 软件。'
    ],
    installSteps: [
      '在 App Store 登录外区账号搜索「Stash - Rule Based Proxy」购买并安装。',
      '打开应用后确认版本为最新稳定版，以获得完整的 VLESS 与 Hysteria 2 支持。',
      '若有多台苹果设备，可按需开启 iCloud 同步配置文件。'
    ],
    subscriptionSteps: [
      '进入「设置 / 配置文件」，选择「从 URL 下载配置（Download from URL）」。',
      '粘贴机场提供的 Clash 订阅链接并填写名称保存。',
      '也可在 Safari 浏览器登录机场面板，点击「一键导入 Stash」直接唤醒导入。'
    ],
    basicConfig: [
      '在首页确认运行模式为「规则（Rule）」。',
      '展开策略组执行延迟测试，选定主力地区节点。',
      '点击顶部启动按钮，按系统提示允许添加 VPN 配置并输入设备密码。'
    ],
    advancedSettings: [
      '使用「覆写（Override）」功能独立维护个人自定义分流域名与规则集，避免每次更新远程订阅被覆盖。',
      '开启「按需连接（On Demand）」，设置在连接公司/学校特定内网 Wi-Fi 时自动暂停代理。',
      '利用内置「请求（Requests）」面板实时查看单条连接命中的规则与延迟耗时。'
    ],
    faqs: [
      { q: 'Stash 和 Shadowrocket 该选哪一个？', a: '如果桌面端已经在用 Clash/Mihomo 并且希望手机直接复用同一套规则和策略组逻辑，选 Stash 更顺手；如果追求轻量简单和最低买断成本，选 Shadowrocket。' },
      { q: 'Stash 能直接导入 V2Ray Base64 订阅吗？', a: 'Stash 主打 Clash YAML 格式，若机场仅提供纯 Base64 链接，需在机场面板选择 Clash 订阅入口或使用合规转换。' }
    ],
    troubleshooting: [
      { issue: '导入配置提示 YAML 解析错误', cause: '误粘贴了 V2Ray Base64 或纯文本链接，而非 Clash YAML 订阅', fix: '回到机场面板复制「Clash 订阅」专用地址重新导入。' },
      { issue: '部分国内金融 App 在开启 Stash 后报错', cause: '金融 App 探测到了虚拟网卡路由或 Fake-IP', fix: '通过覆写将相关域名设为 DIRECT 并加入 skip-proxy 列表。' }
    ],
    relatedArticles: [
      { title: 'Stash 客户端教程：iOS 与 macOS 订阅配置、规则覆写与常见问题排查', href: '/airport-tutorials/stash-ios-macos-setup/', summary: '完整讲解 Stash 下载、YAML 导入、Override 覆写与 iCloud 同步。' },
      { title: 'iOS获取Shadowrocket必读安全须知：外区Apple ID防锁机规范', href: '/airport-tutorials/shadowrocket-apple-id-safety/', summary: '同样适用于购买下载 Stash 等外区 App Store 代理工具的安全规范。' },
      { title: 'Fake-IP与Redir-Host模式有什么区别？DNS解析原理与选择建议', href: '/airport-knowledge/fake-ip-vs-redir-host/', summary: '帮助理解 Stash 内置 DNS 模式的工作方式与兼容处理。' }
    ],
    relatedClients: [
      { name: 'Shadowrocket', href: '/airport-tutorials/clients/shadowrocket/' },
      { name: 'Surge', href: '/airport-tutorials/clients/surge/' },
      { name: 'Clash Verge Rev', href: '/airport-tutorials/clients/clash-verge-rev/' }
    ]
  },
  {
    slug: 'surge',
    name: 'Surge',
    shortName: 'Surge',
    platforms: 'macOS / iOS / iPadOS / tvOS',
    licenseType: '商业付费授权',
    coreEngine: 'Surge 原生网络引擎',
    subscriptionFormat: 'Surge 托管配置（.conf Managed Profile）',
    seoTitle: 'Surge 客户端专题教程 - macOS与iOS托管配置、策略组与排错指南',
    seoDescription: 'Surge 专题教程，涵盖 Surge Mac 5 与 Surge iOS 5 正版授权定位、机场托管配置导入、Policy Group 策略组管理及增强模式排错。',
    intro: 'Surge 是苹果生态中定位高端的专业网络调试与代理工具，集成了规则分流、HTTP/HTTPS 抓包、请求重写与网关模式。对于已经拥有 Surge 正版授权的用户，接入机场时核心需把握「托管配置（Managed Profile）」与「模块（Module）」两项机制，避免与 Clash YAML 格式混淆。',
    preparation: [
      '通过 Surge 官网（macOS）或外区 App Store（iOS）获取正版授权客户端。',
      '确认机场后台明确提供「Surge 4 / Surge 5」托管配置链接。',
      '退出设备上其他正在运行的 Clash Verge Rev、Stash 或 Shadowrocket。'
    ],
    installSteps: [
      'macOS 下载官方安装包完成安装与激活；iOS 通过外区 App Store 下载并恢复授权。',
      '首次运行按向导授予必要的网络扩展（Network Extension）与系统权限。',
      '不要急于手写空白 `.conf` 文件，机场用户应直接导入现成托管配置。'
    ],
    subscriptionSteps: [
      '在机场面板复制「Surge 订阅 / Surge 托管配置」URL。',
      '在 macOS 点击菜单栏「配置 → 从 URL 安装配置」（iOS 在「配置」页点「从 URL 下载配置」）。',
      '导入后即可通过「更新配置」同步机场最新节点与策略组。'
    ],
    basicConfig: [
      '将主出站模式保持在「规则判定（Rule-based Proxy）」。',
      '进入「策略（Policy）」面板测试节点延迟并选定目标节点。',
      'macOS 日常使用可先开「设置为系统代理」，有终端或全局软件需求再开「增强模式」。'
    ],
    advancedSettings: [
      '利用 `.sgmodule` 模块叠加自定义规则或分流增强，保持原始托管配置干净可更新。',
      '核对 `[General]` 中的 `skip-proxy` 列表，确保局域网与苹果推送服务不被误代理。',
      '非网络抓包调试场景切勿长期全局开启 MITM 解密，避免触发证书校验异常。'
    ],
    faqs: [
      { q: '为什么导入机场链接提示 Missing [General] section？', a: 'Surge 使用 INI 风格的 `.conf` 配置，不能直接导入 Clash YAML 或 Base64 订阅链接，请在机场后台寻找 Surge 专用链接。' },
      { q: 'Surge 4 和 Surge 5 协议支持有什么差异？', a: '现代机场普遍采用 VLESS 等新协议，需要 Surge 5 及以上版本才能获得完整原生支持。' }
    ],
    troubleshooting: [
      { issue: '开启增强模式后 Mac 彻底无法联网', cause: '与同时运行的 Clash Verge Rev TUN 模式或其他 VPN 发生路由表冲突', fix: '彻底退出其他代理软件，仅保留 Surge 单一增强模式运行。' },
      { issue: '某个海外网页打不开但其他网页正常', cause: '规则未覆盖该域名导致命中 FINAL 直连', fix: '打开 Surge「请求查看器」搜索该域名，确认命中规则后将其加入代理策略组。' }
    ],
    relatedArticles: [
      { title: 'Surge 使用指南：macOS 与 iOS 托管配置、策略组及 DNS 注意事项', href: '/airport-tutorials/surge-macos-ios-guide/', summary: '系统讲解 Surge 托管配置导入、策略组管理、增强模式与排错方法。' },
      { title: 'Stash 客户端教程：iOS 与 macOS 订阅配置、规则覆写与常见问题排查', href: '/airport-tutorials/stash-ios-macos-setup/', summary: '对比同为苹果生态的 Stash 在规则体系与同步上的差异。' },
      { title: '关闭代理软件后浏览器上不了网？本地端口残留与DNS恢复教程', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', summary: '解决 Mac 异常退出增强模式或系统代理后的网络恢复问题。' }
    ],
    relatedClients: [
      { name: 'Stash', href: '/airport-tutorials/clients/stash/' },
      { name: 'Shadowrocket', href: '/airport-tutorials/clients/shadowrocket/' },
      { name: 'Clash Verge Rev', href: '/airport-tutorials/clients/clash-verge-rev/' }
    ]
  }
];

export const TUTORIAL_DEVICE_MATRIX = [
  { platform: 'Windows 10 / 11', primary: 'Clash Verge Rev / v2rayN', format: 'Clash YAML / V2Ray Base64', notes: '首次使用优先开「系统代理 + 规则模式」；终端或游戏需开 TUN 模式（需管理员/服务权限）。' },
  { platform: 'macOS (M系列 / Intel)', primary: 'Clash Verge Rev / Stash / Surge', format: 'Clash YAML / Surge .conf', notes: 'M 系列芯片选 arm64/aarch64 包；异常退出后需核对系统网络代理开关是否已清除。' },
  { platform: 'iOS / iPadOS', primary: 'Shadowrocket / Stash / Surge', format: '通用订阅 / Clash YAML / Surge', notes: '需使用本人外区 App Store 账号下载，严禁在系统 iCloud 登录共享 Apple ID。' },
  { platform: 'Android 手机 / 平板', primary: 'v2rayNG / Clash Meta / SFA', format: 'V2Ray Base64 / Clash YAML', notes: '优先选 arm64-v8a 包；开启分应用代理排除网银，并关闭国产系统后台省电限制。' }
];

export const TUTORIAL_CLIENT_COMPARE = [
  { name: 'Clash Verge Rev', platforms: 'Win / Mac / Linux', core: 'Mihomo', configStyle: 'YAML 规则集', strength: '开源免费、桌面端生态成熟、支持系统代理与 TUN 切换', limit: '无原生 iOS/Android 移动版' },
  { name: 'Shadowrocket', platforms: 'iOS / iPadOS', core: '原生引擎', configStyle: '节点列表 + 规则配置', strength: '兼容格式广、支持扫码与一键导入、轻量省电', limit: '需外区 App Store 付费购买' },
  { name: 'v2rayN', platforms: 'Windows / 跨平台 v7', core: 'Xray / sing-box / Mihomo', configStyle: '订阅分组 + 绕过大陆', strength: '体积小巧、单节点管理直观、支持真连接测速', limit: '复杂 YAML 规则覆写不如 Clash 直观' },
  { name: 'v2rayNG', platforms: 'Android', core: 'Xray-core', configStyle: '订阅分组 + 分应用代理', strength: '安卓端轻量省电、分应用代理黑/白名单直观', limit: '仅限 Android 平台' },
  { name: 'sing-box', platforms: '全平台 (SFI/SFA/SFM)', core: 'sing-box', configStyle: 'JSON + .srs 规则集', strength: '全平台配置统一、移动端内存占用低、路由精度高', limit: '纯 JSON 手动编写门槛高于图形化 YAML' },
  { name: 'Stash', platforms: 'iOS / macOS / tvOS', core: 'Clash 兼容引擎', configStyle: 'Clash YAML + Override', strength: '苹果生态原生体验、与桌面 Clash 规则无缝衔接', limit: '需 App Store 付费购买' }
];

export const TUTORIAL_ERROR_MATRIX = [
  { symptom: '订阅更新失败（Failed to fetch / 超时）', cause: '正挂着失效代理拉取订阅、链接复制截断或域名被本地 DNS 污染', fix: '先关闭代理开关改直连更新；核对 URL 首尾无空格；回机场官网复制最新订阅地址。' },
  { symptom: '所有节点延迟测试均显示 Timeout', cause: '系统时间与标准时间偏差超过 90 秒、套餐过期或客户端内核过旧', fix: '开启操作系统自动同步时间与时区；登录机场核对剩余流量；升级至支持 VLESS 的新版客户端。' },
  { symptom: '软件显示已连接但浏览器打不开任何网页', cause: '本地代理端口冲突、系统代理未生效或模式误设为直连', fix: '确认客户端处于「规则模式」且已打开系统代理；排查是否同时运行了两个代理工具。' },
  { symptom: '关闭代理软件后国内网页也全面断网', cause: '强杀进程或异常断电导致系统代理残留指向 127.0.0.1 本地端口', fix: '手动进入 Windows/macOS 系统网络设置，关闭手动代理服务器开关后立即恢复。' },
  { symptom: '海外网页能打开但 ChatGPT / Claude 频繁弹验证', cause: '使用了自动切换策略组导致 IP 频繁跨区跳动，或当前节点共享人数过多', fix: '在规则策略组中为 AI 服务固定单个低风控地区节点，避免短时间频繁切区。' }
];

export const TUTORIAL_PORTAL_FAQS = [
  { q: '1. 零基础新手应该从哪一个客户端开始？', a: 'Windows 与 Mac 用户优先从开源免费的 Clash Verge Rev 开始；iPhone 用户推荐 Shadowrocket（小火箭）；Android 用户推荐 v2rayNG。这三款客户端与机场订阅生态契合度最高。' },
  { q: '2. 为什么一定要复制「订阅链接」而不是单个节点？', a: '机场会定期优化或更换中转入口 IP。使用订阅链接只需点击一次「更新订阅」即可同步全部最新节点；手动添加单个节点一旦服务器变动就会彻底失效。' },
  { q: '3. 「规则模式（Rule）」和「全局模式（Global）」日常该用哪一个？', a: '日常 99% 的时间都应保持「规则模式」。规则模式能让国内网站与 App 直连，既不影响访问速度也不浪费机场流量；全局模式仅在排查特定域名是否因规则遗漏而无法访问时临时切换。' },
  { q: '4. 23 家收录品牌都支持哪些客户端？', a: '根据当前公开资料，23 家收录品牌均支持 VLESS 协议，主流开源与商业客户端（Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、v2rayNG、sing-box、Stash）均原生支持 VLESS。具体是否提供某款软件的一键订阅按钮以各品牌后台为准。' },
  { q: '5. 苹果手机下载 Shadowrocket 时需要注意什么？', a: '必须通过本人外区 Apple ID 仅在 App Store 内登录下载，下载完成后立即切回自己的国区账号。绝不要在系统「设置 → Apple ID」登录来历不明的共享账号，以免被远程锁机。' },
  { q: '6. Windows 下载 v2rayN 时为什么必须选 With-Core 版本？', a: 'v2rayN 主程序本身只是一个界面壳，需要搭配 Xray-core 或 sing-box 核心文件才能连接节点。With-Core 压缩包已预先打包好核心，解压即用，适合新手避免手动配核出错。' },
  { q: '7. 客户端测速显示 80ms，为什么打开网页还是感觉卡顿？', a: '部分测试显示的是 TCP Ping（仅测入口握手）而非真连接 HTTP 延迟，或者当前节点在晚高峰存在丢包与落地机房负载过高。建议改用 URL-Test 真连接测试并观察实际网页响应。' },
  { q: '8. 开启代理后微信、支付宝或国内网银变慢怎么办？', a: '检查是否误开了「全局模式」。将其切回「规则模式」或「绕过大陆」，在 Android v2rayNG 中还可以通过「分应用代理」直接排除银行与本地生活类 App。' },
  { q: '9. 什么是 TUN 模式？我需要一直开着吗？', a: 'TUN 模式通过创建虚拟网卡接管设备底层所有网络流量，主要解决命令行终端（Git/npm/CLI）、部分游戏和 UWP 应用不走系统代理的问题。普通浏览器上网只需开启「系统代理」，无需长期开 TUN。' },
  { q: '10. 机场订阅链接可以分享给朋友一起用吗？', a: '不建议。订阅链接内含你的个人身份 Token，分享后不仅会被他人消耗套餐流量，还可能因同时在线设备数超限被机场系统风控封号。' },
  { q: '11. 怀疑订阅链接不小心泄露了怎么处理？', a: '第一时间登录机场用户中心，找到「重置订阅链接 / Reset UUID」按钮并点击确认。重置后旧链接立即作废，随后把新链接重新导入自己的客户端即可。' },
  { q: '12. 为什么网上搜「免费在线订阅转换」会有安全隐患？', a: '第三方在线转换网站必须拉取你的明文订阅才能生成新配置，这意味着对方服务端能看到你所有的节点地址与账户 Token。如非必须，请优先使用机场原生提供的订阅格式。' },
  { q: '13. 电脑上同时装了 Clash Verge Rev 和 v2rayN 会冲突吗？', a: '可以同时安装作为备用，但同一时间只能运行并开启其中一款的代理或 TUN 服务，否则会抢占本地监听端口和系统代理配置。' },
  { q: '14. Android 手机锁屏一会儿节点就断开了怎么解决？', a: '前往手机系统的电池管理与自启动设置，将 v2rayNG 或 Clash Meta 设为「不限制后台运行 / 允许自启动」，并在多任务视图中锁定应用卡片。' },
  { q: '15. 刚购买月付试水套餐后第一件事应该检查什么？', a: '先核对套餐到期时间、总流量与倍率说明，再在电脑或手机客户端导入订阅执行一次真连接测速，确认常用地区节点可正常握手后，再逐步配置多端设备。' }
];
