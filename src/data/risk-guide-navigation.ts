export interface RiskEntryLink {
  title: string;
  href: string;
  note: string;
}

export interface RiskModule {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  coreProblem: string;
  keywords: string[];
  knowledgeLinks: RiskEntryLink[];
  identificationMethods: string[];
  checklist: string[];
  featuredArticles: { title: string; href: string; tag: string }[];
}

export const RISK_MODULES: RiskModule[] = [
  {
    id: 'risk-mod-01',
    code: '01',
    title: '新手选购避坑中心',
    shortTitle: '新手选购',
    coreProblem: '新手初次购买机场时，常被「超低价年付」「永久无限流量」「全节点百兆」等宣传吸引，忽略了线路承载成本与服务商运营周期，导致刚下单就遭遇节点不可用或无法退款。',
    keywords: ['新手选购', '免费机场', '月付试水', '年付风险', '跑路前兆'],
    knowledgeLinks: [
      { title: '新手如何选择机场', href: '/airport-recommendation/beginner-first-day-checklist/', note: '四维筛选与首日试水流程' },
      { title: '机场价格与套餐陷阱', href: '/airport-pricing/hidden-costs/', note: '识别手续费、倍率与虚标' },
      { title: '免费机场与付费机场区别', href: '/airport-risk-guide/spot-opaque-promises/', note: '无商业闭环背后的隐私隐患' },
      { title: '月付与年付风险', href: '/airport-pricing/monthly-vs-annual/', note: '资金占用与折扣权衡' },
      { title: '机场跑路风险识别', href: '/airport-risk-guide/exit-scam-warning-signs/', note: '异常大促与失联预警信号' }
    ],
    identificationMethods: [
      '先看是否支持小额月付：凡是强制要求年付起买、或年付折扣低至 2–3 折且无合理成本解释的服务，需高度警惕。',
      '核对「不限时」与「无限流量」口径：确认是否存在并发设备限制、峰值限速或节点高倍率扣费规则。',
      '远离来历不明的「永久免费机场」：免费节点通常缺乏运维预算，极易存在流量审计、广告注入或节点随时关停问题。'
    ],
    checklist: [
      '首次购买只选月付最低档套餐试水（如 8–15 元/月档位）。',
      '使用独立注册邮箱与独立密码，不绑定常用社交或银行密码。',
      '下单前核对支持的客户端格式（Clash / Shadowrocket / v2rayN）与设备上限。'
    ],
    featuredArticles: [
      { title: '2027年机场选择指南：新手如何判断服务商是否值得选择', href: '/airport-risk-guide/how-to-judge-provider-worth-2027/', tag: '选购标准' },
      { title: '机场购买前必须核查的12项重要信息', href: '/airport-risk-guide/12-checks-before-buying/', tag: '12项核查' },
      { title: '免费机场与付费机场的区别及潜在风险', href: '/airport-risk-guide/free-vs-paid-airports-risks/', tag: '免费风险' },
      { title: '机场月付、季付、年付如何评估资金风险', href: '/airport-risk-guide/billing-cycle-financial-risk/', tag: '周期风险' },
      { title: '低价机场推荐背后需要注意的套餐与服务问题', href: '/airport-risk-guide/cheap-airport-package-issues/', tag: '低价边界' }
    ]
  },
  {
    id: 'risk-mod-02',
    code: '02',
    title: '机场品牌核验中心',
    shortTitle: '品牌核验',
    coreProblem: '中文代理市场存在大量仿冒钓鱼域名、过时优惠码以及将商业推广排序伪装成「客观实测第一」的软文，用户若不核验原始信息，极易误入高仿站点或被虚假跑分误导。',
    keywords: ['品牌核验', '钓鱼官网', '优惠码核实', '资料型评测', '虚假评测'],
    knowledgeLinks: [
      { title: '机场品牌资料核验', href: '/airport-reviews/how-to-analyze-public-brand-data/', note: '从公开报价与线路声明看定位' },
      { title: '官网与真实入口识别', href: '/airport-risk-guide/pre-purchase-verification/', note: '核对域名跳转与证书特征' },
      { title: '优惠码与推广信息识别', href: '/airport-pricing/coupons/', note: '区分首单折扣与续费原价' },
      { title: '品牌运营信息核查', href: '/airport-reviews/', note: '查看 23 家收录品牌独立档案' },
      { title: '评测数据真实性判断', href: '/airport-reviews/how-to-judge-review-evidence/', note: '区分资料型评测与真实实测' }
    ],
    identificationMethods: [
      '警惕搜索引擎广告里的「同名高仿官网」：核对域名拼写与邀请注册链接是否来自可信导航页，避免在钓鱼页输入常用邮箱与支付信息。',
      '区分「资料型评测」与「真实实测」：没有标注测试时间、本地运营商、测试设备与测速方法却直接给出「99.9%在线率」「秒开8K」的文章，多为营销通稿。',
      '核实优惠码适用范围：确认优惠码仅限首月使用还是循环折扣，避免续费时账单翻倍。'
    ],
    checklist: [
      '在本站 23 家品牌独立档案核对最新起步价、协议（VLESS）与优惠码。',
      '查看推广链接旁的商业披露说明，明确商业展示序与实测排名的界限。',
      '对标记为「待核实」的节点数、晚高峰速度等参数，先用月付自行验证。'
    ],
    featuredArticles: [
      { title: '如何核实机场官网及真实运营入口', href: '/airport-risk-guide/verify-official-site-entry/', tag: '防钓鱼' },
      { title: '机场品牌宣传内容应该如何交叉验证', href: '/airport-risk-guide/cross-verify-brand-claims/', tag: '交叉验证' },
      { title: '机场推广链接、邀请码与优惠码识别指南', href: '/airport-risk-guide/referral-invite-coupon-guide/', tag: '优惠识别' },
      { title: '机场评测数据如何判断是否具有参考价值', href: '/airport-risk-guide/judge-review-data-value/', tag: '评测真伪' },
      { title: '机场服务商出现哪些变化需要提高警惕', href: '/airport-risk-guide/provider-warning-changes/', tag: '预警信号' }
    ]
  },
  {
    id: 'risk-mod-03',
    code: '03',
    title: '线路与节点避坑',
    shortTitle: '线路节点',
    coreProblem: '许多商家宣传「全线 IEPL/IPLC 专线」「超低延迟」，但实际仅在个别高倍率节点使用专线，或者用仅测入口端口的 ICMP Ping 掩盖晚高峰跨境段高丢包问题。',
    keywords: ['IEPL', 'IPLC', '中转与直连', '晚高峰', '丢包率', '流量倍率'],
    knowledgeLinks: [
      { title: 'IEPL与IPLC线路区别', href: '/airport-network/iepl-vs-iplc/', note: '二层以太网与私有专线架构对比' },
      { title: '专线与中转的区别', href: '/airport-network/transit-vs-direct/', note: '跨境通道稳定性与成本差异' },
      { title: '晚高峰速度判断', href: '/airport-speed-test/peak-hour-stability-method/', note: '20:00–23:00 连续验证方法' },
      { title: '节点延迟与丢包', href: '/airport-speed-test/latency-vs-packet-loss/', note: '为何 0% 丢包比低延迟更关键' },
      { title: '流量倍率与套餐核算', href: '/airport-knowledge/traffic-multiplier/', note: '0.5x/1x/2x/5x 实际扣费拆解' }
    ],
    identificationMethods: [
      '不要只看静态 Ping 值：ICMP Ping 只测本地到国内入口服务器的延迟，必须看客户端 URL-Test 真连接延迟与晚高峰连续网页加载表现。',
      '结合本地运营商判断路由：电信、联通、移动在不同入口机房（广州/深圳/上海/北京 BGP）下的跨境抖动差异显著。',
      '核查节点名称里的倍率标识：部分专线节点可能标注 `2x` 或 `3x` 倍率，高强度下载或看 4K 视频时流量消耗会成倍放大。'
    ],
    checklist: [
      '使用真连接测试（Ctrl+R / URL-Test）排除「假低延迟」节点。',
      '在晚高峰 20:30–22:30 测试常用节点连续访问稳定性。',
      '使用 AI 工具（ChatGPT/Claude）时锁定单一纯净落地节点，勿混用香港。'
    ],
    featuredArticles: [
      { title: 'IEPL、IPLC与中转线路选购避坑', href: '/airport-risk-guide/iepl-iplc-transit-pitfalls/', tag: '线路对比' },
      { title: '晚高峰网络拥堵的原因与判断方法', href: '/airport-risk-guide/peak-hour-congestion-judgment/', tag: '晚高峰' },
      { title: '节点延迟、丢包与实际体验之间的关系', href: '/airport-risk-guide/latency-packet-loss-experience/', tag: '延迟丢包' },
      { title: '流量倍率如何影响套餐实际成本', href: '/airport-risk-guide/multiplier-impact-on-cost/', tag: '倍率成本' },
      { title: '机场线路宣传与实际使用体验如何核对', href: '/airport-risk-guide/verify-line-claims-vs-experience/', tag: '体验核对' }
    ]
  },
  {
    id: 'risk-mod-04',
    code: '04',
    title: '套餐与价格避坑',
    shortTitle: '套餐价格',
    coreProblem: '单纯比较月费「8 元 vs 20 元」容易产生误判：标称 200GB 的低价套餐如果主力节点普遍 2x 倍率或限制单设备并发，实际可用性价比反而不如规则透明的中档套餐。',
    keywords: ['低价机场', '8元至30元', '无限流量', '年付成本', '每GB成本'],
    knowledgeLinks: [
      { title: '低价机场是否值得选择', href: '/airport-recommendation/budget-airport-boundaries/', note: '8–10 元入门档适用边界' },
      { title: '8元至30元套餐如何判断', href: '/airport-pricing/monthly/', note: '各价位月付档位匹配模型' },
      { title: '无限流量套餐注意事项', href: '/airport-risk-guide/spot-opaque-promises/', note: '警惕隐性限速与公平使用条款' },
      { title: '年付优惠的真实成本', href: '/airport-pricing/annual/', note: '年付折扣背后的四大隐患' },
      { title: '流量倍率造成的额外消耗', href: '/airport-pricing/effective-cost-calculation/', note: '按倍率折算每 GB 实际单价' }
    ],
    identificationMethods: [
      '用「实际每 GB 单价」算账：月付价格 ÷（标称流量 ÷ 常用节点平均倍率），而非直接看月费标价。',
      '警惕支付网关隐性手续费：部分渠道结账时会叠加 3%–8% 通道费，对比优惠前后实付总额更准确。',
      '核实「不限时流量包」与「月付重置」差异：低频备用适合不限时，日常高强度刷视频优先选周期重置月付。'
    ],
    checklist: [
      '计算自己月均真实流量需求（轻度浏览 30–50GB，高清视频/AI 开发 150–300GB+）。',
      '核对套餐设备数限制与是否允许家庭多端同时在线。',
      '首次使用切忌直接买半年付/年付或充值大额余额进站内钱包。'
    ],
    featuredArticles: [
      { title: '8元、15元、30元机场套餐如何比较', href: '/airport-risk-guide/compare-8-15-30-yuan-plans/', tag: '价位对比' },
      { title: '无限流量机场是否真的适合所有人', href: '/airport-risk-guide/unlimited-traffic-airports-fit/', tag: '无限流量' },
      { title: '机场年付优惠的资金风险分析', href: '/airport-risk-guide/annual-discount-financial-risk/', tag: '年付风险' },
      { title: '流量倍率和套餐有效流量计算方法', href: '/airport-risk-guide/multiplier-effective-traffic-math/', tag: '有效流量' },
      { title: '如何根据实际使用量选择机场套餐', href: '/airport-risk-guide/choose-plan-by-usage/', tag: '按需选型' }
    ]
  },
  {
    id: 'risk-mod-05',
    code: '05',
    title: '网络安全与隐私保护',
    shortTitle: '安全隐私',
    coreProblem: '在日常使用代理时，订阅链接泄露、第三方在线转换、来历不明的修改版客户端以及错误的外区 Apple ID 登录方式，比线路本身更容易造成个人账号与设备安全事故。',
    keywords: ['订阅安全', 'DNS泄漏', '原生IP', '公共Wi-Fi', '客户端权限', 'Apple ID'],
    knowledgeLinks: [
      { title: '订阅链接安全', href: '/airport-tutorials/subscription-converter-and-multi-device/', note: '防 Token 泄露与转换风险' },
      { title: 'DNS泄漏原理', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/', note: '避免本地明文 DNS 抢答' },
      { title: 'IP地址与地理位置隐私', href: '/airport-network/native-ip/', note: '原生 IP、ASN 与风控识别' },
      { title: '公共Wi-Fi使用注意事项', href: '/airport-risk-guide/public-wifi-safety/', note: '酒店/咖啡馆网络防护守则' },
      { title: '客户端权限与配置文件安全', href: '/airport-risk-guide/check-client-permissions/', note: '只从官方开源仓库下载' }
    ],
    identificationMethods: [
      '只使用开源官方仓库（GitHub Releases）或官方 App Store 正版客户端，拒绝网盘「破解版」「绿色整合版」防止植入木马。',
      'iOS 下载小火箭或 Stash 时，仅在 App Store 内登录外区 Apple ID，严禁在系统「设置 → Apple ID」登录共享账号。',
      '避免把带有个人 Token 的订阅链接提交给陌生免费在线订阅转换网页，以免节点配置与流量额度被盗刷。'
    ],
    checklist: [
      '定期检查订阅链接是否被他人共用，必要时在机场面板点击「重置订阅链接」。',
      '在客户端使用规则模式（Rule）并确认银行/政务类国内 App 走直连或分应用绕过。',
      '在公共 Wi-Fi 下开启代理与系统防火墙，不安装来历不明的根证书（MITM）。'
    ],
    featuredArticles: [
      { title: '机场订阅链接泄露有哪些风险', href: '/airport-risk-guide/subscription-url-leak-risks/', tag: '订阅安全' },
      { title: 'DNS泄漏是什么及如何进行基础检查', href: '/airport-risk-guide/dns-leak-basics-and-check/', tag: 'DNS检查' },
      { title: '科学上网时如何保护个人隐私', href: '/airport-risk-guide/privacy-protection-while-proxying/', tag: '隐私防护' },
      { title: '公共Wi-Fi环境下的网络安全注意事项', href: '/airport-risk-guide/public-wifi-proxy-precautions/', tag: '公共Wi-Fi' },
      { title: '代理客户端权限和配置文件安全检查', href: '/airport-risk-guide/client-permissions-config-safety/', tag: '权限检查' }
    ]
  },
  {
    id: 'risk-mod-06',
    code: '06',
    title: '使用过程中的风险识别',
    shortTitle: '使用故障',
    coreProblem: '使用过程中遇到订阅更新失败、全节点 Timeout、流量异常暴涨或官网突然打不开时，新手往往误以为「机场跑路了」，或者盲目重装系统，其实多数属于本地端口残留、时间同步或域名防屏蔽切换。',
    keywords: ['连接异常', '订阅失效', '节点更换', '流量异常', '官网打不开'],
    knowledgeLinks: [
      { title: '机场连接异常', href: '/airport-tutorials/node-timeout-system-time-fix/', note: '系统时间偏差与内核过期排查' },
      { title: '订阅突然失效', href: '/airport-tutorials/subscription-update-failed-fix/', note: 'Failed to fetch 五步修复' },
      { title: '节点频繁更换', href: '/airport-tutorials/subscription-converter-and-multi-device/', note: '理解自动更新与防屏蔽机制' },
      { title: '流量异常消耗', href: '/airport-knowledge/traffic-multiplier/', note: '排查全局模式与高倍率节点' },
      { title: '官网无法访问', href: '/airport-risk-guide/exit-scam-warning-signs/', note: '区分域名更换与真实跑路失联' }
    ],
    identificationMethods: [
      '全节点 Timeout 时先检查设备时间与时区：VLESS/VMess 对系统时间误差极其敏感，偏差超 90 秒即可全面断连。',
      '更新订阅失败时先关掉代理再点更新：挂着已失效的旧代理去拉取新订阅，必然触发网络超时。',
      '区分「官方换备用域名」与「跑路失联」：正规持续运营的服务商通常会在客户端公告栏、TG 通知频道或邮件同步最新防屏蔽入口。'
    ],
    checklist: [
      '养成主备搭配习惯（重要工作/AI 用户准备一个极低价不限时或小额月付备用）。',
      '强杀代理软件后若全面断网，第一时间去系统网络设置关闭残留的手动代理开关。',
      '发现流量异常飞涨时，立即检查是否误开了「全局模式」以及是否选中了 5x/10x 特殊节点，必要时重置订阅链接。'
    ],
    featuredArticles: [
      { title: '机场突然无法连接应该如何排查', href: '/airport-risk-guide/sudden-connection-failure-debug/', tag: '断连排查' },
      { title: '订阅链接失效的原因与处理方法', href: '/airport-risk-guide/subscription-link-expired-fix/', tag: '订阅失效' },
      { title: '节点频繁掉线如何判断问题来源', href: '/airport-risk-guide/frequent-node-drops-diagnosis/', tag: '掉线定位' },
      { title: '机场流量异常消耗的原因分析', href: '/airport-risk-guide/abnormal-traffic-drain-analysis/', tag: '流量异常' },
      { title: '官网无法访问时如何核实官方信息', href: '/airport-risk-guide/verify-official-info-site-down/', tag: '入口核实' }
    ]
  }
];

export const RISK_SELF_CHECKLIST = [
  { id: 'chk-1', title: '确认支持小额月付试水', detail: '首次购买只选 1 个月最低档，不直接上半年/年付。' },
  { id: 'chk-2', title: '核对协议与主流客户端兼容', detail: '确认支持 VLESS/Trojan 等现代协议及 Clash Verge Rev / Shadowrocket / v2rayNG。' },
  { id: 'chk-3', title: '算清流量倍率与实际每 GB 成本', detail: '查看节点是否有 2x/3x 高倍率标注，按实际可用流量核算单价。' },
  { id: 'chk-4', title: '使用独立邮箱与密码注册', detail: '不与常用工作邮箱、银行或社交平台使用相同密码。' },
  { id: 'chk-5', title: '核验客户端下载来源安全', detail: '仅从官方 GitHub Releases 或本人外区 App Store 下载正版客户端。' },
  { id: 'chk-6', title: '了解设备数限制与重置周期', detail: '确认套餐允许的同时在线设备数，以及流量按自然月还是购买日重置。' }
];

export const RISK_LINE_MATRIX = [
  { type: 'IEPL 专线', path: '国内入口 → 运营商二层以太网跨境专线 → 落地机房', peakStability: '高（晚高峰跨境段受公网拥塞影响小）', costLevel: '中高（常见 8–30 元/月起，部分节点带倍率）', trap: '注意核实是否全节点均为 IEPL，还是仅少量高级节点为专线。' },
  { type: 'IPLC 专线', path: '国内入口 → 国际私有租赁点对点专线 → 落地机房', peakStability: '高（点对点物理/SDH 承载，抖动低）', costLevel: '高（带宽成本高，需核实单节点并发负载）', trap: '低价超售的所谓 IPLC 在晚高峰仍可能因入口或落地超载而卡顿。' },
  { type: 'BGP 中转', path: '国内多线 BGP 机房 → 公网跨境加密转发 → 落地机房', peakStability: '中高（三网就近接入，依赖跨境出口质量）', costLevel: '中（性价比突出，适合日常多设备）', trap: '需观察晚高峰 20:00–23:00 丢包率变化。' },
  { type: '普通直连', path: '本地宽带 → 公网直接连接海外 VPS', peakStability: '低–中（受国际出口波动与 QoS 限制明显）', costLevel: '极低', trap: '白天测速很快，但晚高峰极易出现高丢包、视频加载转圈。' }
];

export const RISK_BRAND_VERIFY_STEPS = [
  { step: '01 核对官方档案与起步价', desc: '在本站 23 家品牌档案核对官方标称起步价、线路类型（IEPL/IPLC/内网专线）及协议（VLESS）。' },
  { step: '02 核实推广披露与真实入口', desc: '确认点击的是本站完整保留邀请码的官方合作入口或用户自行核验的最新官网，避免搜索引擎广告钓鱼站。' },
  { step: '03 验证优惠码有效期与折扣口径', desc: '在结账页面输入优惠码（如 sd88、dly88 等），确认显示实际扣减金额，并留意续费是否同价。' },
  { step: '04 区分资料型评测与实测证据', desc: '对于标注「待核实」的节点数、晚高峰速度与流媒体解锁项，不轻信无时间/无环境的口头承诺。' },
  { step: '05 先月付试水再决定长期使用', desc: '用 1 个月周期亲自在本地电信/联通/移动宽带下完成晚高峰验证，再决定是否续费或搭配备用。' }
];

export const RISK_PRIVACY_CHECKLIST = [
  '不在微信、QQ 群或公开论坛发送包含个人 Token 的机场订阅 URL。',
  '不在陌生免费在线网站随意执行订阅转换，降低节点密钥泄露风险。',
  'iPhone/iPad 下载小火箭/Stash 后立即退出外区 App Store，绝不在系统 iCloud 登录共享 ID。',
  '客户端保持在「规则模式 / 绕过大陆」，并用分应用代理排除手机银行、政务 App。',
  '退出桌面端代理软件时正常退出，若强杀导致断网先关闭系统手动代理开关。',
  '在咖啡馆、酒店等公共 Wi-Fi 下开启代理通道，且不安装不明来源的 HTTPS 解密根证书。'
];

export const RISK_20_QUESTIONS: { q: string; summary: string; href: string }[] = [
  { q: '01. 免费机场真的能长期白嫖吗？有哪些安全风险？', summary: '免费节点缺乏稳定运维收入，常伴随流量劫持、频繁失联与隐私暴露风险。', href: '/airport-risk-guide/spot-opaque-promises/' },
  { q: '02. 8元到10元的便宜机场到底能不能买？', summary: '适合轻度网页浏览与月付试水，但需明确其高并发或倍率上的客观边界。', href: '/airport-recommendation/budget-airport-boundaries/' },
  { q: '03. 机场年付优惠很诱人，什么时候能买、什么时候不能买？', summary: '新站、未经过多月观察的商家切忌直接年付，避免遇到异常停服造成资金损失。', href: '/airport-pricing/annual/' },
  { q: '04. 机场跑路前通常会出现哪几种危险信号？', summary: '突然推出超低价永久套餐、全线节点长期失修、工单全面无响应是典型前兆。', href: '/airport-risk-guide/exit-scam-warning-signs/' },
  { q: '05. 下单机场前必须核对的六项核心信息是什么？', summary: '月付门槛、协议支持、设备数限制、流量倍率、重置规则与官网真实性。', href: '/airport-risk-guide/pre-purchase-verification/' },
  { q: '06. 怎么判断一篇机场评测是不是虚假软文？', summary: '检查是否区分商业展示与实测、是否交代测试时间与本地宽带环境。', href: '/airport-reviews/how-to-spot-fake-reviews/' },
  { q: '07. 宣传「无限流量」的机场有什么常见套路？', summary: '往往暗含峰值限速、单日阈值触发降速或严格限制同时在线设备数。', href: '/airport-risk-guide/spot-opaque-promises/' },
  { q: '08. 流量倍率 2x、3x 是怎么扣流量的？', summary: '使用 2 倍率节点下载 1GB 文件，后台账户会扣除 2GB 套餐流量额度。', href: '/airport-knowledge/traffic-multiplier/' },
  { q: '09. 怎么计算某款机场套餐每 GB 真实使用成本？', summary: '用实付月费除以折算倍率后的可用流量，避免被虚高标称流量误导。', href: '/airport-pricing/effective-cost-calculation/' },
  { q: '10. 机场优惠码输入无效或续费涨价怎么办？', summary: '核对大小写与首单限制，结账前对比优惠前后实付金额与续费规则。', href: '/airport-pricing/compare-before-after-discount/' },
  { q: '11. IEPL 和 IPLC 专线到底有什么区别？', summary: '两者均为运营商级跨境内网传输，但在二层以太网弹性与点对点成本上不同。', href: '/airport-network/iepl-vs-iplc/' },
  { q: '12. 为什么白天测速几百兆，晚上看视频却一直转圈？', summary: '受晚高峰国际出口拥塞与三网 QoS 调度影响，应以 20:00–23:00 实测为准。', href: '/airport-speed-test/why-speeds-vary-by-time/' },
  { q: '13. 延迟很低（30ms）为什么网页还是打不开？', summary: 'ICMP Ping 仅测入口服务器连通，真连接 URL-Test 与 0% 丢包率才是关键。', href: '/airport-speed-test/icmp-vs-url-test/' },
  { q: '14. 购买小火箭（Shadowrocket）为什么不能在系统设置登录共享 ID？', summary: '在 iCloud 系统设置登录他人账号可能被恶意开启丢失模式远程锁机。', href: '/airport-tutorials/shadowrocket-apple-id-safety/' },
  { q: '15. 网上下载的「Clash 汉化整合版」安全吗？', summary: '非官方开源仓库打包的客户端可能被植入窃密木马，务必核验 GitHub 官方源。', href: '/airport-risk-guide/check-client-permissions/' },
  { q: '16. 为什么用 ChatGPT 或 Claude 频繁弹人机验证甚至封号？', summary: '共享出口 IP 并发过高或使用自动切换组频繁跨国跳区极易触发风控。', href: '/ai-network/avoid-ai-ip-ban-and-captcha/' },
  { q: '17. 订阅更新失败提示 Failed to fetch 怎么排查？', summary: '先关闭失效代理直连更新，检查 URL 首尾空格及是否需要更换最新订阅域名。', href: '/airport-tutorials/subscription-update-failed-fix/' },
  { q: '18. 节点全部显示 Timeout 超时是什么原因？', summary: '最常见是电脑/手机系统时间误差超过 90 秒，或使用了不支持 VLESS 的旧内核。', href: '/airport-tutorials/node-timeout-system-time-fix/' },
  { q: '19. 关掉代理软件后国内网页也全面打不开怎么办？', summary: '强退软件导致系统代理端口残留，去网络设置关闭「手动代理服务器」即可恢复。', href: '/airport-tutorials/proxy-port-conflict-and-dns-fix/' },
  { q: '20. 重要工作或科研场景如何防止单家机场突然故障断网？', summary: '采用「1 家主力月付 + 1 家低价不限时/月付备用」的双机场容灾组合。', href: '/airport-recommendation/primary-backup-setup/' }
];
