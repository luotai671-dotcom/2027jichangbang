export interface RouteSubTopic {
  id: string;
  title: string;
  summary: string;
  href: string;
  keywords: string[];
  badge?: string;
}

export interface RouteCategory {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  hubHref: string;
  hubLabel: string;
  keywords: string[];
  subTopics: RouteSubTopic[];
  relatedArticles: {
    title: string;
    href: string;
    tag: string;
  }[];
}

export interface QuickLinkItem {
  title: string;
  href: string;
  meta?: string;
}

export const ROUTE_CATEGORIES: RouteCategory[] = [
  {
    id: 'cat-01-basics',
    code: '01',
    title: '机场线路基础知识',
    shortTitle: '线路基础',
    description: '理解代理节点从本地客户端到落地服务器的完整传输路径，分清直连、中转与专线的本质差异。',
    hubHref: '/airport-knowledge/',
    hubLabel: '进入机场知识百科',
    keywords: ['机场线路', '直连线路', '中转线路', '专线线路', '入口与出口IP', '代理原理'],
    subTopics: [
      {
        id: 'sub-01-01',
        title: '什么是机场线路',
        summary: '拆解入口机房、传输链路与落地出口节点的三段式结构。',
        href: '/airport-knowledge/proxy-principles/',
        keywords: ['什么是机场线路', '机场节点', '传输链路'],
        badge: '基础'
      },
      {
        id: 'sub-01-02',
        title: '机场线路工作原理',
        summary: '说明客户端加密封装、入口转发与落地服务器解封访问目标网站的全过程。',
        href: '/airport-network/entry-vs-exit-ip/',
        keywords: ['线路工作原理', '入口IP', '出口IP']
      },
      {
        id: 'sub-01-03',
        title: '直连线路解析',
        summary: '分析公网直接连接海外VPS在电信、联通、移动宽带下的路由特征与晚高峰瓶颈。',
        href: '/airport-network/transit-vs-direct/',
        keywords: ['直连线路', '公网直连', '普通直连']
      },
      {
        id: 'sub-01-04',
        title: '中转线路解析',
        summary: '介绍国内BGP或三网优化服务器作为中转跳板如何改善跨境连接稳定性。',
        href: '/airport-network/transit-vs-direct/',
        keywords: ['中转线路', '国内中转', '端口转发']
      },
      {
        id: 'sub-01-05',
        title: '专线线路解析',
        summary: '概述企业级运营商内网跨境通道（IEPL/IPLC）在跨境传输中的定位与成本门槛。',
        href: '/airport-network/iepl-guide/',
        keywords: ['专线线路', '企业专线', '跨境专线'],
        badge: '热门'
      }
    ],
    relatedArticles: [
      { title: '代理网络核心工作原理：从客户端分流到节点转发', href: '/airport-knowledge/proxy-principles/', tag: '原理' },
      { title: '中转与直连线路区别全解：架构、延迟与成本差异', href: '/airport-network/transit-vs-direct/', tag: '对比' },
      { title: '入口IP与落地出口IP解析：决定延迟与解锁的关键', href: '/airport-network/entry-vs-exit-ip/', tag: '架构' }
    ]
  },
  {
    id: 'cat-02-dedicated',
    code: '02',
    title: '专线技术研究',
    shortTitle: '专线技术',
    description: '深入分析 IEPL、IPLC 跨境专线及 BGP 多线路由的底层承载架构，避免被营销术语误导。',
    hubHref: '/airport-network/iepl-vs-iplc/',
    hubLabel: '查看 IEPL 与 IPLC 对比全篇',
    keywords: ['IEPL', 'IPLC', 'IEPL与IPLC区别', 'BGP网络', '跨境传输', '内网专线'],
    subTopics: [
      {
        id: 'sub-02-01',
        title: 'IEPL专线原理',
        summary: '国际以太网专线（IEPL）在二层链路隔离与低抖动传输上的技术特征。',
        href: '/airport-network/iepl-guide/',
        keywords: ['IEPL', 'IEPL专线', '以太网专线'],
        badge: '核心'
      },
      {
        id: 'sub-02-02',
        title: 'IPLC专线原理',
        summary: '国际私有租赁线路（IPLC）的点对点物理/SDH承载机制与带宽成本构成。',
        href: '/airport-network/iplc-guide/',
        keywords: ['IPLC', 'IPLC专线', '国际私有专线']
      },
      {
        id: 'sub-02-03',
        title: 'IEPL与IPLC区别',
        summary: '从链路层级、带宽弹性、延迟表现与常见套餐价位四个维度横向对比。',
        href: '/airport-network/iepl-vs-iplc/',
        keywords: ['IEPL和IPLC区别', '专线对比'],
        badge: '必读'
      },
      {
        id: 'sub-02-04',
        title: 'BGP网络技术',
        summary: '解析多线BGP入口如何解决电信、联通、移动跨网调度与单线拥堵问题。',
        href: '/airport-speed-test/isp-routing-differences/',
        keywords: ['BGP', 'BGP中转', '三网优化']
      },
      {
        id: 'sub-02-05',
        title: '跨境传输架构',
        summary: '对比公网绕路、CN2 GIA优化与企业内网专线在跨境段上的路径差异。',
        href: '/airport-network/transit-vs-direct/',
        keywords: ['跨境传输', '路由架构', 'CN2']
      }
    ],
    relatedArticles: [
      { title: 'IEPL专线机场原理与选购指南：2027技术解析', href: '/airport-network/iepl-guide/', tag: 'IEPL' },
      { title: 'IPLC专线机场完全指南：特性、成本与核实要点', href: '/airport-network/iplc-guide/', tag: 'IPLC' },
      { title: 'IEPL与IPLC有什么区别？专线技术与实际体验对比', href: '/airport-network/iepl-vs-iplc/', tag: '对比' }
    ]
  },
  {
    id: 'cat-03-protocols',
    code: '03',
    title: '代理协议研究',
    shortTitle: '代理协议',
    description: '对比 Shadowsocks、VLESS、Trojan 与 Hysteria2 的握手开销、加密方式及客户端兼容性。',
    hubHref: '/airport-knowledge/proxy-protocols-comparison/',
    hubLabel: '查看主流协议横向对比',
    keywords: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria2', 'Reality', '代理协议'],
    subTopics: [
      {
        id: 'sub-03-01',
        title: 'Shadowsocks协议',
        summary: '轻量级 AEAD 加密协议的演进历程、低CPU占用优势与适用客户端范围。',
        href: '/airport-knowledge/proxy-protocols-comparison/',
        keywords: ['Shadowsocks', 'SS协议', 'AEAD']
      },
      {
        id: 'sub-03-02',
        title: 'VLESS协议',
        summary: '2027主流无状态轻量传输协议解析，重点关注 XTLS / Reality 组合特性。',
        href: '/airport-knowledge/vless-protocol/',
        keywords: ['VLESS', 'VLESS协议', 'Reality'],
        badge: '主流'
      },
      {
        id: 'sub-03-03',
        title: 'Trojan协议',
        summary: '基于标准 TLS 伪装 HTTPS 流量的设计思路与端口复用特点。',
        href: '/airport-knowledge/vless-vs-trojan/',
        keywords: ['Trojan', 'Trojan协议', 'TLS伪装']
      },
      {
        id: 'sub-03-04',
        title: 'Hysteria2协议',
        summary: '基于 QUIC/UDP 拥塞控制的弱网高丢包优化协议及其适用局限。',
        href: '/airport-knowledge/proxy-protocols-comparison/',
        keywords: ['Hysteria2', 'QUIC', 'UDP协议']
      },
      {
        id: 'sub-03-05',
        title: '主流协议横向对比',
        summary: '从握手延迟、抗干扰能力、移动端耗电与客户端支持度综合比对四大协议。',
        href: '/airport-knowledge/proxy-protocols-comparison/',
        keywords: ['协议对比', 'VLESS和Trojan区别']
      }
    ],
    relatedArticles: [
      { title: 'VLESS协议深度解析：原理、优势与客户端兼容性', href: '/airport-knowledge/vless-protocol/', tag: 'VLESS' },
      { title: 'VLESS与Trojan协议有什么区别？技术特征对比', href: '/airport-knowledge/vless-vs-trojan/', tag: '对比' },
      { title: '主流代理协议横向对比：VLESS、Trojan、SS与Hysteria2', href: '/airport-knowledge/proxy-protocols-comparison/', tag: '大全' }
    ]
  },
  {
    id: 'cat-04-performance',
    code: '04',
    title: '网络性能与稳定性',
    shortTitle: '性能稳定',
    description: '建立科学的延迟、丢包、抖动与晚高峰观测方法，学会辨别测速图中的水分与真实可用性。',
    hubHref: '/airport-speed-test/',
    hubLabel: '进入机场测速专题',
    keywords: ['节点延迟', '丢包率', '网络抖动', '晚高峰', '测速方法', 'ICMP', 'URL-Test'],
    subTopics: [
      {
        id: 'sub-04-01',
        title: '节点延迟分析',
        summary: '区分 ICMP Ping 与真实握手 URL-Test 延迟，避免被虚假低延迟数字误导。',
        href: '/airport-speed-test/icmp-vs-url-test/',
        keywords: ['节点延迟', 'ICMP', 'URL-Test']
      },
      {
        id: 'sub-04-02',
        title: '网络丢包原理',
        summary: '分析跨境链路丢包对 TCP 重传、网页白屏和视频卡顿的指数级放大效应。',
        href: '/airport-speed-test/latency-vs-packet-loss/',
        keywords: ['网络丢包', '丢包率', 'TCP重传']
      },
      {
        id: 'sub-04-03',
        title: '抖动与延迟区别',
        summary: '说明平均延迟与延迟方差（Jitter）在实时语音、游戏及AI流式输出中的不同影响。',
        href: '/airport-speed-test/latency-vs-packet-loss/',
        keywords: ['网络抖动', 'Jitter', '延迟区别']
      },
      {
        id: 'sub-04-04',
        title: '晚高峰网络拥堵',
        summary: '解释 20:00–23:30 出口带宽拥塞规律及规范的多时段对照观测方法。',
        href: '/airport-speed-test/peak-hour-stability-method/',
        keywords: ['晚高峰', '网络拥堵', '稳定性测试'],
        badge: '关键'
      },
      {
        id: 'sub-04-05',
        title: '节点速度测试方法',
        summary: '规范记录测试时间、本地运营商、设备型号与单/多线程测速口径的标准流程。',
        href: '/airport-speed-test/standard-speed-test-method/',
        keywords: ['测速方法', '测速环境', '下载速度']
      }
    ],
    relatedArticles: [
      { title: '延迟和丢包率有什么区别？如何科学判断节点稳定性', href: '/airport-speed-test/latency-vs-packet-loss/', tag: '核心' },
      { title: '晚高峰如何测试机场稳定性？可复现的对比观测方法', href: '/airport-speed-test/peak-hour-stability-method/', tag: '晚高峰' },
      { title: '电信、联通、移动三大运营商使用机场的路由差异解析', href: '/airport-speed-test/isp-routing-differences/', tag: '运营商' }
    ]
  },
  {
    id: 'cat-05-traffic',
    code: '05',
    title: '流量与套餐技术',
    shortTitle: '流量计费',
    description: '弄清流量倍率、上下行双向计费与实际每 GB 使用成本的计算方法，避免隐性扣费陷阱。',
    hubHref: '/airport-pricing/',
    hubLabel: '进入价格与套餐专题',
    keywords: ['流量倍率', '流量计费', '每GB成本', '大流量套餐', '月度流量计算'],
    subTopics: [
      {
        id: 'sub-05-01',
        title: '流量倍率解析',
        summary: '解释 0.5x、1x、2x、5x 节点倍率如何在后台扣减账户可用流量额度。',
        href: '/airport-knowledge/traffic-multiplier/',
        keywords: ['流量倍率', '高倍率节点', '扣费规则'],
        badge: '必看'
      },
      {
        id: 'sub-05-02',
        title: '流量计费原理',
        summary: '说明上行+下行双向统计、多端并发统计及重置周期（自然月/账单日）的计费差异。',
        href: '/airport-knowledge/traffic-multiplier/',
        keywords: ['流量计费', '重置周期', '双向计费']
      },
      {
        id: 'sub-05-03',
        title: '不同节点倍率区别',
        summary: '为何专线、冷门地区或特定解锁节点常设置更高倍率，以及如何按需分流。',
        href: '/airport-knowledge/traffic-multiplier/',
        keywords: ['节点倍率', '专线倍率', '分流省流量']
      },
      {
        id: 'sub-05-04',
        title: '月度流量计算',
        summary: '结合图文浏览、AI对话、4K流媒体与代码拉取，建立个人月度流量消耗估算模型。',
        href: '/airport-pricing/effective-cost-calculation/',
        keywords: ['月度流量', '每GB成本', '套餐计算']
      },
      {
        id: 'sub-05-05',
        title: '大流量套餐使用分析',
        summary: '针对 500GB/月以上高频用户，分析倍率陷阱、限速规则与性价比评估方法。',
        href: '/airport-pricing/high-bandwidth-guide/',
        keywords: ['大流量套餐', '大流量机场', '高频下载']
      }
    ],
    relatedArticles: [
      { title: '机场流量倍率是什么意思？节点倍率如何影响实际可用流量', href: '/airport-knowledge/traffic-multiplier/', tag: '倍率' },
      { title: '如何计算机场套餐的每GB实际使用成本（含倍率折算示例）', href: '/airport-pricing/effective-cost-calculation/', tag: '成本' },
      { title: '大流量机场怎么选？月耗 500GB 以上用户的套餐与倍率核实指南', href: '/airport-pricing/high-bandwidth-guide/', tag: '大流量' }
    ]
  },
  {
    id: 'cat-06-dns',
    code: '06',
    title: 'DNS与网络解析',
    shortTitle: 'DNS解析',
    description: '掌握域名解析链路、DoH/DoT 加密、Fake-IP 映射与常见 DNS 泄漏排查逻辑。',
    hubHref: '/airport-tutorials/',
    hubLabel: '进入客户端与排错教程',
    keywords: ['DNS解析', 'DoH', 'DoT', 'CDN', 'Fake-IP', 'Redir-Host', 'DNS泄漏'],
    subTopics: [
      {
        id: 'sub-06-01',
        title: 'DNS解析原理',
        summary: '理解分流规则中域名解析发生的位置（本地 vs 远程节点）对访问速度的决定性影响。',
        href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/',
        keywords: ['DNS解析', '远程解析', '域名分流']
      },
      {
        id: 'sub-06-02',
        title: 'DoH与DoT',
        summary: '对比 DNS-over-HTTPS 与 DNS-over-TLS 的加密端口、防劫持效果与客户端配置要点。',
        href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/',
        keywords: ['DoH', 'DoT', '加密DNS']
      },
      {
        id: 'sub-06-03',
        title: 'CDN工作原理',
        summary: '说明出口节点 DNS 解析到的最近 CDN 边缘节点如何影响视频缓冲与网页加载。',
        href: '/streaming-guide/netflix-disney-unlock-basics/',
        keywords: ['CDN', '边缘节点', '流媒体加载']
      },
      {
        id: 'sub-06-04',
        title: 'Fake-IP机制',
        summary: '对比 Clash/Mihomo 中 Fake-IP 与 Redir-Host 两种 DNS 模式的响应速度与兼容边界。',
        href: '/airport-knowledge/fake-ip-vs-redir-host/',
        keywords: ['Fake-IP', 'Redir-Host', 'Clash DNS'],
        badge: '进阶'
      },
      {
        id: 'sub-06-05',
        title: 'DNS泄漏与排查',
        summary: '定位国内直连 DNS 抢答、端口占用与系统代理冲突导致的海外服务异常问题。',
        href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/',
        keywords: ['DNS泄漏', '代理端口冲突', '故障排查']
      }
    ],
    relatedArticles: [
      { title: 'Fake-IP 与 Redir-Host 模式有什么区别？原理与选择建议', href: '/airport-knowledge/fake-ip-vs-redir-host/', tag: 'DNS模式' },
      { title: '代理端口冲突与DNS泄漏排查：本地网络异常的系统化修复', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', tag: '排错' },
      { title: 'Netflix、Disney+与YouTube流媒体解锁原理：原生IP与DNS解锁对比', href: '/streaming-guide/netflix-disney-unlock-basics/', tag: '流媒体' }
    ]
  },
  {
    id: 'cat-07-security',
    code: '07',
    title: '网络安全与隐私',
    shortTitle: '安全隐私',
    description: '认识原生IP、ASN归属与双栈地址特性，建立机场账号隔离与公共网络使用安全规范。',
    hubHref: '/airport-risk-guide/',
    hubLabel: '进入避坑与安全指南',
    keywords: ['IP地址', 'ASN归属', '原生IP', 'IPv4与IPv6', 'DNS隐私', '账户安全'],
    subTopics: [
      {
        id: 'sub-07-01',
        title: 'IP地址基础',
        summary: '区分机房广播IP、住宅原生IP与共享出口IP在风控系统中的信用等级。',
        href: '/airport-network/native-ip/',
        keywords: ['IP地址', '原生IP', '广播IP']
      },
      {
        id: 'sub-07-02',
        title: 'ASN与IP归属',
        summary: '了解自治系统编号（ASN）如何决定流媒体版权区域识别与AI风控拦截率。',
        href: '/airport-network/native-ip/',
        keywords: ['ASN', 'IP归属地', '纯净度']
      },
      {
        id: 'sub-07-03',
        title: 'IPv4与IPv6',
        summary: '分析双栈环境下 IPv6 泄漏风险以及部分节点未开启 IPv6 转发的应对策略。',
        href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/',
        keywords: ['IPv4', 'IPv6', '双栈网络']
      },
      {
        id: 'sub-07-04',
        title: 'DNS隐私',
        summary: '防范明文 UDP 53 查询暴露访问记录，保护订阅链接与账户邮箱隐私。',
        href: '/airport-risk-guide/account-privacy-protection/',
        keywords: ['DNS隐私', '订阅安全', '账号隔离']
      },
      {
        id: 'sub-07-05',
        title: '网络连接安全',
        summary: '在公共 Wi-Fi、酒店与咖啡馆网络环境下配合代理规则降低中间人监听风险。',
        href: '/airport-risk-guide/public-wifi-safety/',
        keywords: ['网络安全', '公共Wi-Fi', '隐私保护']
      }
    ],
    relatedArticles: [
      { title: '原生IP是什么意思？流媒体与风控场景下的真实作用', href: '/airport-network/native-ip/', tag: 'IP属性' },
      { title: '使用机场时如何保护账户隐私？邮箱隔离与订阅安全实践', href: '/airport-risk-guide/account-privacy-protection/', tag: '隐私' },
      { title: '公共 Wi-Fi 环境下使用代理网络的安全注意事项', href: '/airport-risk-guide/public-wifi-safety/', tag: '安全' }
    ]
  },
  {
    id: 'cat-08-ai-crossborder',
    code: '08',
    title: 'AI与跨境网络技术',
    shortTitle: 'AI与跨境',
    description: '针对 ChatGPT、Claude、Gemini、AI编程CLI及跨境电商团队，提供高纯净度与低抖动节点配置指南。',
    hubHref: '/ai-network/chatgpt-claude-node-requirements/',
    hubLabel: '进入 AI 网络环境专题',
    keywords: ['ChatGPT', 'Claude', 'Gemini', 'AI编程', '跨境办公', '风控防封'],
    subTopics: [
      {
        id: 'sub-08-01',
        title: 'ChatGPT网络连接',
        summary: '解析 ChatGPT 对出口地区、TLS指纹与共享IP并发风控的核心要求。',
        href: '/ai-network/chatgpt-claude-node-requirements/',
        keywords: ['ChatGPT', 'OpenAI网络', '节点要求'],
        badge: '高频'
      },
      {
        id: 'sub-08-02',
        title: 'Claude网络环境',
        summary: '针对 Anthropic 较严格的 IP 纯净度审查，说明固定地区与低跳转策略。',
        href: '/ai-network/avoid-ai-ip-ban-and-captcha/',
        keywords: ['Claude', 'Anthropic', 'AI防封']
      },
      {
        id: 'sub-08-03',
        title: 'Gemini网络访问',
        summary: '梳理 Google 服务地区判定逻辑及避免频繁触发人机验证的分流建议。',
        href: '/ai-network/avoid-ai-ip-ban-and-captcha/',
        keywords: ['Gemini', 'Google AI', '人机验证']
      },
      {
        id: 'sub-08-04',
        title: 'AI编程工具网络配置',
        summary: '为 Cursor、Claude Code、Copilot 等终端与 IDE 工具配置本地 HTTP/SOCKS5 代理。',
        href: '/ai-network/ai-coding-cli-proxy-setup/',
        keywords: ['AI编程', 'Cursor代理', '终端代理']
      },
      {
        id: 'sub-08-05',
        title: '跨境办公网络需求',
        summary: '跨境电商独立站、海外 SaaS 协作团队的固定出口IP隔离与稳定性保障原则。',
        href: '/business-network/cross-border-ecommerce-ip-isolation/',
        keywords: ['跨境办公', '跨境电商', 'IP隔离']
      }
    ],
    relatedArticles: [
      { title: 'ChatGPT与Claude对机场节点的真实要求：地区、纯净度与稳定性', href: '/ai-network/chatgpt-claude-node-requirements/', tag: 'AI对话' },
      { title: 'AI 编程工具终端与 IDE 代理配置：Cursor、Claude Code 与 CLI 排错', href: '/ai-network/ai-coding-cli-proxy-setup/', tag: 'AI编程' },
      { title: '跨境电商与海外店铺运营的网络隔离原则：避免共享IP关联风控', href: '/business-network/cross-border-ecommerce-ip-isolation/', tag: '跨境业务' }
    ]
  }
];

export const ROUTE_RIGHT_SIDEBAR = {
  hotTopics: [
    { title: 'IEPL 与 IPLC 专线核心区别', href: '/airport-network/iepl-vs-iplc/', meta: '专线对比' },
    { title: 'VLESS 与 Trojan 协议技术对比', href: '/airport-knowledge/vless-vs-trojan/', meta: '协议选型' },
    { title: '流量倍率与每 GB 成本计算', href: '/airport-knowledge/traffic-multiplier/', meta: '计费必读' },
    { title: 'ChatGPT / Claude 节点防风控', href: '/ai-network/avoid-ai-ip-ban-and-captcha/', meta: 'AI环境' }
  ] as QuickLinkItem[],
  recentArticles: [
    { title: '电信/联通/移动三大运营商路由差异', href: '/airport-speed-test/isp-routing-differences/', meta: '2026-12-10' },
    { title: 'Fake-IP 与 Redir-Host 模式选择', href: '/airport-knowledge/fake-ip-vs-redir-host/', meta: '2026-12-10' },
    { title: '代理端口冲突与 DNS 泄漏排查', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', meta: '2026-12-10' },
    { title: '原生 IP 在流媒体与风控中的作用', href: '/airport-network/native-ip/', meta: '2026-12-10' }
  ] as QuickLinkItem[],
  faqs: [
    {
      q: 'IEPL 一定比普通中转更快吗？',
      a: 'IEPL 的核心优势在于跨境段走运营商内网、晚高峰丢包与抖动更低，但实际体验仍受本地入口宽带与落地机房负载影响。'
    },
    {
      q: '23 家收录品牌都支持哪些协议？',
      a: '当前收录的 23 家机场品牌公开资料均已标明支持 VLESS 协议，且大多采用 IEPL 或 IPLC 专线架构。'
    },
    {
      q: '如何避免刚买机场就遇到节点无法连接？',
      a: '先按月付小额试水，并核对客户端是否使用最新内核（如 Mihomo / Clash Verge Rev）及是否存在本地端口/DNS 冲突。'
    }
  ],
  knowledgeLinks: [
    { title: '机场知识百科总览', href: '/airport-knowledge/' },
    { title: '机场测速与稳定性专题', href: '/airport-speed-test/' },
    { title: '客户端配置与排错教程', href: '/airport-tutorials/' },
    { title: '机场避坑与风险核查指南', href: '/airport-risk-guide/' }
  ] as QuickLinkItem[],
  recommendationLinks: [
    { title: '2027 机场推荐核心指南', href: '/airport-recommendation/', meta: '主枢纽' },
    { title: '2027 机场推荐排行榜（23家）', href: '/airport-ranking/', meta: '完整榜单' },
    { title: '闪电鼠（#1 主推品牌）测评', href: '/airport-reviews/shandianshu/', meta: '8元/月起' },
    { title: '机场价格与套餐横向对比', href: '/airport-pricing/', meta: '成本分析' }
  ] as QuickLinkItem[]
};
