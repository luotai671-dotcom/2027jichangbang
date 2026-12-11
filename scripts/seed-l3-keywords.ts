import fs from 'node:fs';
import path from 'node:path';
import { generateAllFromKeywordMap, type KeywordMapFile, type KeywordRecord } from './generate-dashboard.js';

const KEYWORD_MAP_PATH = path.join(process.cwd(), 'docs', 'seo', 'keyword-map.json');
const TODAY = '2026-12-10';

interface SeedItem {
  id: string;
  kw: string;
  level: '二级' | '三级';
  parent: string;
  intent: string;
  url: string;
  type: string;
  priority: 'P1' | 'P2' | 'P3';
  entities: string[];
  goal: string;
}

const NEW_SEEDS: SeedItem[] = [
  {
    id: 'KW-L2-059',
    kw: '极连云机场评测',
    level: '二级',
    parent: '机场评测',
    intent: '商业调查型',
    url: '/airport-reviews/jilianyun/',
    type: '品牌深度评测页',
    priority: 'P2',
    entities: ['极连云'],
    goal: '核实并展示极连云套餐与线路参数'
  },
  // L3 expansions (KW-L3-019 .. KW-L3-105 -> total L3 = 105)
  {
    id: 'KW-L3-019',
    kw: '2027年稳定机场怎么选？',
    level: '三级',
    parent: '稳定机场推荐',
    intent: '商业调查型',
    url: '/airport-recommendation/stable-airports-2027-guide/',
    type: '长尾决策文章',
    priority: 'P2',
    entities: ['稳定性', '冗余入口', 'IEPL'],
    goal: '给出2027年稳定机场筛选步骤'
  },
  {
    id: 'KW-L3-020',
    kw: '新手机场第一天需要注意什么？',
    level: '三级',
    parent: '新手机场推荐',
    intent: '信息型',
    url: '/airport-recommendation/beginner-first-day-checklist/',
    type: '长尾指南文章',
    priority: 'P2',
    entities: ['订阅保护', '月付试水', '客户端选择'],
    goal: '降低新手配置失误与订阅泄露风险'
  },
  {
    id: 'KW-L3-021',
    kw: '高性价比机场的判断标准是什么？',
    level: '三级',
    parent: '性价比机场',
    intent: '信息型',
    url: '/airport-recommendation/value-criteria/',
    type: '长尾方法文章',
    priority: 'P2',
    entities: ['有效流量单价', '晚高峰可用率'],
    goal: '定义可量化的性价比评估模型'
  },
  {
    id: 'KW-L3-022',
    kw: '多设备同时在线会被机场封号吗？',
    level: '三级',
    parent: '多设备机场推荐',
    intent: '问题解决型',
    url: '/airport-recommendation/multi-device-ip-limit/',
    type: '长尾问答文章',
    priority: 'P2',
    entities: ['IP数限制', '设备数限制', '审计规则'],
    goal: '解释设备数与在线IP数差异'
  },
  {
    id: 'KW-L3-023',
    kw: '路由器挂机场节点需要什么条件？',
    level: '三级',
    parent: '多设备机场推荐',
    intent: '问题解决型',
    url: '/airport-recommendation/router-proxy-requirements/',
    type: '长尾实操文章',
    priority: 'P3',
    entities: ['OpenWrt', 'Mihomo', '透明代理'],
    goal: '说明家庭路由器接入代理的硬件与套餐要求'
  },
  {
    id: 'KW-L3-024',
    kw: '为什么老用户更推荐月付机场？',
    level: '三级',
    parent: '月付机场推荐',
    intent: '信息型',
    url: '/airport-recommendation/why-monthly-billing/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['风险控制', '灵活切换'],
    goal: '说明月付对冲跑路与降速风险的价值'
  },
  {
    id: 'KW-L3-025',
    kw: '500GB大流量机场适合哪些用户？',
    level: '三级',
    parent: '大流量机场推荐',
    intent: '信息型',
    url: '/airport-recommendation/500gb-high-bandwidth-users/',
    type: '长尾场景文章',
    priority: 'P2',
    entities: ['4K流媒体', '云端同步', '开发拉取'],
    goal: '帮助用户估算真实月流量消耗'
  },
  {
    id: 'KW-L3-026',
    kw: '不限流量机场是真的不限量吗？',
    level: '三级',
    parent: '大流量机场推荐',
    intent: '信息型',
    url: '/airport-recommendation/unlimited-traffic-truth/',
    type: '长尾避坑文章',
    priority: 'P2',
    entities: ['公平使用原则FUP', '限速阈值'],
    goal: '揭秘不限流量背后的限速与FUP条款'
  },
  {
    id: 'KW-L3-027',
    kw: '流媒体解锁原生IP有多重要？',
    level: '三级',
    parent: '流媒体解锁机场推荐',
    intent: '信息型',
    url: '/airport-recommendation/streaming-native-ip-importance/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['Netflix', 'Disney+', 'DNS解锁'],
    goal: '区分原生IP与DNS解锁的体验差异'
  },
  {
    id: 'KW-L3-028',
    kw: '访问AI工具对机场节点有什么要求？',
    level: '三级',
    parent: '流媒体解锁机场推荐',
    intent: '信息型',
    url: '/airport-recommendation/ai-tools-node-requirements/',
    type: '长尾场景文章',
    priority: 'P2',
    entities: ['纯净IP', '低风控ASN', '地区合规'],
    goal: '说明IP纯净度对AI服务风控的影响'
  },
  {
    id: 'KW-L3-029',
    kw: '2027机场排行榜评分权重是如何设定的？',
    level: '三级',
    parent: '机场排行榜2027',
    intent: '信息型',
    url: '/airport-ranking/scoring-methodology/',
    type: '长尾透明说明',
    priority: 'P2',
    entities: ['评分模型', '客观参数', '稳定性权重'],
    goal: '公开排行榜评分逻辑，建立公信力'
  },
  {
    id: 'KW-L3-030',
    kw: '低价机场排行榜和专线排行榜该看哪个？',
    level: '三级',
    parent: '低价机场排行',
    intent: '比较型',
    url: '/airport-ranking/budget-vs-dedicated-ranking/',
    type: '长尾对比文章',
    priority: 'P3',
    entities: ['预算优先', '稳定性优先'],
    goal: '引导用户按需求选择对应榜单'
  },
  {
    id: 'KW-L3-031',
    kw: '如何看懂机场评测里的真实数据与水分？',
    level: '三级',
    parent: '23家机场横向对比',
    intent: '信息型',
    url: '/airport-reviews/how-to-spot-fake-reviews/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['测速造假识别', '返佣披露'],
    goal: '教用户辨别营销软文与客观评测'
  },
  {
    id: 'KW-L3-032',
    kw: '机场流量每月几号重置？按自然月还是购买日？',
    level: '三级',
    parent: '机场套餐对比',
    intent: '信息型',
    url: '/airport-pricing/traffic-reset-rules/',
    type: '长尾问答文章',
    priority: 'P2',
    entities: ['购买日重置', '自然月1号重置', '不限时流量'],
    goal: '解答套餐重置周期常见疑问'
  },
  {
    id: 'KW-L3-033',
    kw: '按量付费不限时机场套餐划算吗？',
    level: '三级',
    parent: '机场套餐对比',
    intent: '比较型',
    url: '/airport-pricing/pay-as-you-go-worth-it/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['按量付费', '备用机场', '轻度用户'],
    goal: '分析不限时流量包的适用人群'
  },
  {
    id: 'KW-L3-034',
    kw: '机场优惠码怎么使用才不会失效？',
    level: '三级',
    parent: '机场优惠码',
    intent: '问题解决型',
    url: '/airport-pricing/how-to-use-coupons/',
    type: '长尾操作文章',
    priority: 'P2',
    entities: ['循环折扣', '首单折扣', '大小写校验'],
    goal: '解释优惠码规则与常见失效原因'
  },
  {
    id: 'KW-L3-035',
    kw: '机场续费时价格会上涨吗？',
    level: '三级',
    parent: '机场历史价格',
    intent: '信息型',
    url: '/airport-pricing/renewal-price-policy/',
    type: '长尾避坑文章',
    priority: 'P2',
    entities: ['原价续费', '老用户锁价'],
    goal: '提醒用户下单前确认循环优惠政策'
  },
  {
    id: 'KW-L3-036',
    kw: 'BGP中转机场是什么意思？',
    level: '三级',
    parent: 'BGP机场',
    intent: '信息型',
    url: '/airport-network/what-is-bgp-transit/',
    type: '长尾百科文章',
    priority: 'P2',
    entities: ['BGP协议', '三网优化入口'],
    goal: '科普BGP多线入口原理'
  },
  {
    id: 'KW-L3-037',
    kw: 'BGP中转和IEPL专线在实际体验上差多少？',
    level: '三级',
    parent: 'BGP机场',
    intent: '比较型',
    url: '/airport-network/bgp-vs-iepl/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['BGP中转', 'IEPL专线', '晚高峰抖动'],
    goal: '对比中转与专线在稳定性与价格上的平衡'
  },
  {
    id: 'KW-L3-038',
    kw: '公网中转和隧道中转有什么区别？',
    level: '三级',
    parent: '中转机场',
    intent: '比较型',
    url: '/airport-network/public-vs-tunnel-transit/',
    type: '长尾技术文章',
    priority: 'P2',
    entities: ['转发安全', '加密隧道', '端口转发'],
    goal: '科普中转转发层的安全性差异'
  },
  {
    id: 'KW-L3-039',
    kw: '直连机场为什么晚高峰容易卡顿？',
    level: '三级',
    parent: '直连机场',
    intent: '信息型',
    url: '/airport-network/why-direct-lags-at-peak/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['163骨干网', '国际出口拥塞', 'QoS限速'],
    goal: '解释国际公网出口拥塞机制'
  },
  {
    id: 'KW-L3-040',
    kw: 'CN2 GIA线路和IEPL专线哪个更适合机场？',
    level: '三级',
    parent: '直连机场',
    intent: '比较型',
    url: '/airport-network/cn2-gia-vs-iepl/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['CN2 GIA', 'IEPL', '电信优化'],
    goal: '对比优质优化直连与内网专线'
  },
  {
    id: 'KW-L3-041',
    kw: '如何检测机场节点是不是原生IP？',
    level: '三级',
    parent: '原生IP',
    intent: '问题解决型',
    url: '/airport-network/how-to-check-native-ip/',
    type: '长尾实操文章',
    priority: 'P2',
    entities: ['IP归属地', 'ASN类型', '解锁检测'],
    goal: '提供客观的IP属性核验思路'
  },
  {
    id: 'KW-L3-042',
    kw: '家宽IP、原生IP和广播IP有什么区别？',
    level: '三级',
    parent: '原生IP',
    intent: '比较型',
    url: '/airport-network/residential-native-broadcast-ip/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['住宅ISP', '机房原生', 'BGP广播'],
    goal: '理清三大IP类型的风控与解锁差异'
  },
  {
    id: 'KW-L3-043',
    kw: '为什么ICMP Ping延迟低但实际网页打开很慢？',
    level: '三级',
    parent: '机场延迟测试',
    intent: '问题解决型',
    url: '/airport-speed-test/icmp-vs-url-test/',
    type: '长尾排错文章',
    priority: 'P2',
    entities: ['ICMP', 'TCPing', 'URL-Test真连接'],
    goal: '解释真连接延迟与ICMP的本质区别'
  },
  {
    id: 'KW-L3-044',
    kw: '机场测速单线程和多线程结果怎么看？',
    level: '三级',
    parent: '机场延迟测试',
    intent: '信息型',
    url: '/airport-speed-test/single-vs-multi-thread/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['单线程吞吐', '多线程并发', '网页加载体验'],
    goal: '说明为何单线程更能反映真实体验'
  },
  {
    id: 'KW-L3-045',
    kw: '看4K视频需要多少机场带宽速度？',
    level: '三级',
    parent: '晚高峰测速',
    intent: '信息型',
    url: '/airport-speed-test/4k-streaming-bandwidth/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['4K码率', '25-50Mbps', '缓冲余量'],
    goal: '给出科学的带宽需求参考值'
  },
  {
    id: 'KW-L3-046',
    kw: '如何用MTR排查机场节点丢包是在哪一跳？',
    level: '三级',
    parent: '丢包率测试',
    intent: '问题解决型',
    url: '/airport-speed-test/mtr-packet-loss-guide/',
    type: '长尾排错文章',
    priority: 'P2',
    entities: ['MTR路由追踪', '本地宽带', '入口丢包'],
    goal: '区分本地网络问题与机场服务器问题'
  },
  {
    id: 'KW-L3-047',
    kw: '机场节点经常断流怎么排查本地原因？',
    level: '三级',
    parent: '节点稳定性测试',
    intent: '问题解决型',
    url: '/airport-speed-test/troubleshoot-disconnects/',
    type: '长尾排错文章',
    priority: 'P2',
    entities: ['Wi-Fi休眠', 'TUN冲突', 'DNS超时'],
    goal: '提供本地断流排查清单'
  },
  {
    id: 'KW-L3-048',
    kw: 'Clash Verge Rev系统代理和TUN模式有什么区别？',
    level: '三级',
    parent: 'Clash教程',
    intent: '比较型',
    url: '/airport-tutorials/clash-system-proxy-vs-tun/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['系统代理', 'TUN虚拟网卡', 'UWP与游戏代理'],
    goal: '讲清何时开启系统代理、何时开启TUN'
  },
  {
    id: 'KW-L3-049',
    kw: 'Clash规则模式、全局模式和直连模式怎么选？',
    level: '三级',
    parent: 'Clash教程',
    intent: '比较型',
    url: '/airport-tutorials/clash-rule-global-direct/',
    type: '长尾操作文章',
    priority: 'P2',
    entities: ['Rule分流', 'Global全局', 'Direct直连'],
    goal: '指导日常使用优先选择Rule模式'
  },
  {
    id: 'KW-L3-050',
    kw: 'macOS电脑如何使用Clash Verge Rev导入订阅？',
    level: '三级',
    parent: 'Clash教程',
    intent: '问题解决型',
    url: '/airport-tutorials/macos-clash-verge-setup/',
    type: '长尾实操文章',
    priority: 'P2',
    entities: ['macOS', 'Apple Silicon', 'Clash Verge Rev'],
    goal: '提供Mac端完整配置流程'
  },
  {
    id: 'KW-L3-051',
    kw: 'Mihomo Party和Clash Verge Rev哪个更好用？',
    level: '三级',
    parent: 'Mihomo教程',
    intent: '比较型',
    url: '/airport-tutorials/mihomo-party-vs-clash-verge/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['Mihomo Party', 'Clash Verge Rev', 'Mihomo内核'],
    goal: '客观对比两款主流桌面端客户端'
  },
  {
    id: 'KW-L3-052',
    kw: 'Mihomo内核如何配置覆写规则避免国内网站走代理？',
    level: '三级',
    parent: 'Mihomo教程',
    intent: '问题解决型',
    url: '/airport-tutorials/mihomo-override-rules/',
    type: '长尾实操文章',
    priority: 'P3',
    entities: ['覆写Script', 'GeoSite CN', '分流优化'],
    goal: '教进阶用户自定义分流规则'
  },
  {
    id: 'KW-L3-053',
    kw: 'Shadowrocket小火箭如何开启分流与去广告规则？',
    level: '三级',
    parent: 'Shadowrocket教程',
    intent: '问题解决型',
    url: '/airport-tutorials/shadowrocket-routing-config/',
    type: '长尾实操文章',
    priority: 'P2',
    entities: ['Shadowrocket', '配置模式', '规则集'],
    goal: '提升iOS端小火箭分流准确性'
  },
  {
    id: 'KW-L3-054',
    kw: 'Shadowrocket提示订阅无效或超时怎么解决？',
    level: '三级',
    parent: 'Shadowrocket教程',
    intent: '问题解决型',
    url: '/airport-tutorials/shadowrocket-subscription-fix/',
    type: '长尾排错文章',
    priority: 'P2',
    entities: ['系统时间', '网络切换', '备用订阅域名'],
    goal: '解决iOS端订阅拉取报错'
  },
  {
    id: 'KW-L3-055',
    kw: 'v2rayN如何添加机场订阅并开启自动分流？',
    level: '三级',
    parent: 'v2rayN教程',
    intent: '问题解决型',
    url: '/airport-tutorials/v2rayn-subscription-setup/',
    type: '长尾实操文章',
    priority: 'P2',
    entities: ['v2rayN', 'Xray-core', '绕过大陆'],
    goal: '指导v2rayN新手完成订阅与路由配置'
  },
  {
    id: 'KW-L3-056',
    kw: 'v2rayN和Clash Verge Rev选哪个客户端更好？',
    level: '三级',
    parent: 'v2rayN教程',
    intent: '比较型',
    url: '/airport-tutorials/v2rayn-vs-clash-verge/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['v2rayN', 'Clash Verge Rev', '分流易用性'],
    goal: '对比两者适用人群与协议支持'
  },
  {
    id: 'KW-L3-057',
    kw: 'sing-box客户端适合哪些平台和机场订阅？',
    level: '三级',
    parent: 'sing-box教程',
    intent: '信息型',
    url: '/airport-tutorials/sing-box-platforms-support/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['sing-box', 'iOS', 'Android', 'macOS', 'Linux'],
    goal: '介绍sing-box全平台生态与订阅格式'
  },
  {
    id: 'KW-L3-058',
    kw: '机场订阅链接泄露了怎么办？如何重置？',
    level: '三级',
    parent: '机场订阅导入教程',
    intent: '问题解决型',
    url: '/airport-tutorials/reset-leaked-subscription/',
    type: '长尾安全文章',
    priority: 'P2',
    entities: ['重置订阅URL', '防盗刷流量'],
    goal: '防止订阅泄露导致流量被他人盗用'
  },
  {
    id: 'KW-L3-059',
    kw: 'Android安卓手机用什么机场客户端最好？',
    level: '三级',
    parent: '机场订阅导入教程',
    intent: '商业调查型',
    url: '/airport-tutorials/android-clients-guide/',
    type: '长尾操作文章',
    priority: 'P2',
    entities: ['Clash Meta for Android', 'v2rayNG', 'sing-box'],
    goal: '梳理安卓端安全开源客户端与导入方法'
  },
  {
    id: 'KW-L3-060',
    kw: 'Linux桌面和命令行如何配置机场代理？',
    level: '三级',
    parent: 'Clash教程',
    intent: '问题解决型',
    url: '/airport-tutorials/linux-proxy-setup/',
    type: '长尾实操文章',
    priority: 'P3',
    entities: ['Linux', 'Clash Verge Rev', 'http_proxy环境变量'],
    goal: '帮助Linux开发者配置终端与桌面代理'
  },
  {
    id: 'KW-L3-061',
    kw: 'VLESS Reality协议为什么抗封锁能力更强？',
    level: '三级',
    parent: 'VLESS协议',
    intent: '信息型',
    url: '/airport-knowledge/vless-reality-explained/',
    type: '长尾百科文章',
    priority: 'P2',
    entities: ['Reality', 'TLS指纹伪装', '无特征握手'],
    goal: '深入浅出解释Reality技术优势'
  },
  {
    id: 'KW-L3-062',
    kw: 'Trojan协议和Shadowsocks协议有什么区别？',
    level: '三级',
    parent: 'Trojan协议',
    intent: '比较型',
    url: '/airport-knowledge/trojan-vs-shadowsocks/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['TLS伪装', 'AEAD加密', '专线效率'],
    goal: '对比两种经典协议的适用场景'
  },
  {
    id: 'KW-L3-063',
    kw: 'Shadowsocks 2022比老版本SS改进了什么？',
    level: '三级',
    parent: 'Shadowsocks协议',
    intent: '信息型',
    url: '/airport-knowledge/shadowsocks-2022-improvements/',
    type: '长尾百科文章',
    priority: 'P3',
    entities: ['SS2022', '防重放攻击', 'PSK密钥'],
    goal: '科普SS2022协议安全性升级'
  },
  {
    id: 'KW-L3-064',
    kw: 'Hysteria 2协议在晚高峰弱网环境下表现如何？',
    level: '三级',
    parent: 'Hysteria 2',
    intent: '信息型',
    url: '/airport-knowledge/hysteria2-weak-network/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['QUIC', 'Brutal拥塞控制', 'UDP QoS'],
    goal: '客观分析Hysteria 2优势与运营商UDP限速局限'
  },
  {
    id: 'KW-L3-065',
    kw: '机场流量倍率0.5x、1x、2x、5x怎么计算扣费？',
    level: '三级',
    parent: '流量倍率',
    intent: '信息型',
    url: '/airport-knowledge/traffic-multiplier-examples/',
    type: '长尾计算文章',
    priority: 'P2',
    entities: ['倍率扣费公式', '高倍率专线节点'],
    goal: '通过具体算例帮用户算清流量消耗'
  },
  {
    id: 'KW-L3-066',
    kw: 'DNS泄露是什么？使用机场如何防止DNS污染？',
    level: '三级',
    parent: '代理技术原理',
    intent: '信息型',
    url: '/airport-knowledge/dns-leak-and-pollution-fix/',
    type: '长尾技术文章',
    priority: 'P2',
    entities: ['Fake-IP', 'Redir-Host', 'DoH/DoT'],
    goal: '解释DNS分流机制与泄露防护'
  },
  {
    id: 'KW-L3-067',
    kw: '机场跑路前通常有哪些危险信号？',
    level: '三级',
    parent: '机场跑路风险',
    intent: '信息型',
    url: '/airport-risk-guide/exit-scam-warning-signs/',
    type: '长尾风险文章',
    priority: 'P1',
    entities: ['大额充值促销', '工单失联', '节点大面积下线'],
    goal: '帮助用户提前识别高危跑路信号'
  },
  {
    id: 'KW-L3-068',
    kw: '遇到机场突然连不上先检查哪5步？',
    level: '三级',
    parent: '机场服务异常',
    intent: '问题解决型',
    url: '/airport-risk-guide/5-steps-outage-check/',
    type: '长尾排错文章',
    priority: 'P2',
    entities: ['系统时间校准', '订阅更新', '备用节点', '官方公告'],
    goal: '提供标准化断网自救排查流程'
  },
  {
    id: 'KW-L3-069',
    kw: '为什么系统时间不准会导致机场节点全部超时？',
    level: '三级',
    parent: '机场服务异常',
    intent: '问题解决型',
    url: '/airport-risk-guide/system-time-sync-fix/',
    type: '长尾排错文章',
    priority: 'P2',
    entities: ['TLS证书校验', 'NTP时间同步', '误差超过90秒'],
    goal: '解决高频且容易被忽视的时间偏差报错'
  },
  {
    id: 'KW-L3-070',
    kw: '机场支付方式安全吗？如何降低支付隐私风险？',
    level: '三级',
    parent: '机场隐私保护',
    intent: '信息型',
    url: '/airport-risk-guide/payment-privacy-safety/',
    type: '长尾安全文章',
    priority: 'P2',
    entities: ['一次性邮箱', '支付渠道', '最小化个人信息'],
    goal: '提供合理的账号与支付隐私保护建议'
  },
  {
    id: 'KW-L3-071',
    kw: '机场能看到我的银行卡密码和聊天内容吗？',
    level: '三级',
    parent: '机场隐私保护',
    intent: '信息型',
    url: '/airport-risk-guide/can-airport-see-https-traffic/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['HTTPS加密', 'SNI域名可见性', '端到端加密'],
    goal: '客观科普代理服务器可见与不可见的数据边界'
  },
  {
    id: 'KW-L3-072',
    kw: '买机场之前如何确认是否支持退款或试用？',
    level: '三级',
    parent: '机场退款问题',
    intent: '信息型',
    url: '/airport-risk-guide/check-refund-before-buying/',
    type: '长尾避坑文章',
    priority: 'P2',
    entities: ['服务条款ToS', '流量消耗扣费', '月付试水'],
    goal: '提醒用户下单前阅读退款细则'
  },
  {
    id: 'KW-L3-073',
    kw: '传统VPN和机场哪个速度更快、更适合国内使用？',
    level: '三级',
    parent: 'VPN与机场区别',
    intent: '比较型',
    url: '/vpn-guide/vpn-vs-airport-speed/',
    type: '长尾对比文章',
    priority: 'P2',
    entities: ['协议特征', '国内分流', 'IEPL专线'],
    goal: '从网络协议与路由优化角度对比两者速度差异'
  },
  {
    id: 'KW-L3-074',
    kw: '为什么很多海外知名VPN在国内经常连不上？',
    level: '三级',
    parent: 'VPN推荐',
    intent: '信息型',
    url: '/vpn-guide/why-foreign-vpns-fail-in-china/',
    type: '长尾科普文章',
    priority: 'P2',
    entities: ['OpenVPN/WireGuard特征', 'GFW阻断', '混淆缺失'],
    goal: '解释传统VPN协议易被识别阻断的技术原因'
  },
  {
    id: 'KW-L3-075',
    kw: '手机端用VPN客户端还是用机场客户端更省电？',
    level: '三级',
    parent: '手机VPN',
    intent: '比较型',
    url: '/vpn-guide/mobile-battery-vpn-vs-airport/',
    type: '长尾对比文章',
    priority: 'P3',
    entities: ['按需分流', '后台保活', 'Shadowrocket'],
    goal: '对比全局VPN与规则分流在手机续航上的差异'
  },
  {
    id: 'KW-L3-076',
    kw: '电脑端开代理后国内网站变慢怎么解决？',
    level: '三级',
    parent: '电脑VPN',
    intent: '问题解决型',
    url: '/vpn-guide/desktop-domestic-slowdown-fix/',
    type: '长尾排错文章',
    priority: 'P2',
    entities: ['Rule分流模式', '绕过国内IP', 'DNS优化'],
    goal: '指导用户通过分流规则解决国内网站绕远路问题'
  },
  // Additional 29 curated L3 keywords to reach 105 L3 keywords total
  { id: 'KW-L3-077', kw: '学生党预算有限买哪种机场套餐最划算？', level: '三级', parent: '便宜机场推荐', intent: '商业调查型', url: '/airport-recommendation/student-budget-plans/', type: '长尾决策文章', priority: 'P2', entities: ['月付入门', '100GB套餐'], goal: '匹配低预算轻度学习科研需求' },
  { id: 'KW-L3-078', kw: '科研查资料写论文用什么线路的机场更稳？', level: '三级', parent: '稳定机场推荐', intent: '商业调查型', url: '/airport-recommendation/academic-research-airports/', type: '长尾场景文章', priority: 'P2', entities: ['Google Scholar', 'GitHub', '低丢包'], goal: '推荐低故障率学术科研路线' },
  { id: 'KW-L3-079', kw: '跨境电商与远程办公需要什么样的机场节点？', level: '三级', parent: '专线机场推荐', intent: '商业调查型', url: '/airport-recommendation/remote-work-nodes/', type: '长尾场景文章', priority: 'P2', entities: ['固定地区IP', 'IEPL专线'], goal: '说明稳定IP与低抖动对办公的重要性' },
  { id: 'KW-L3-080', kw: '游戏玩家选机场要注意哪些延迟与UDP指标？', level: '三级', parent: '专线机场推荐', intent: '信息型', url: '/airport-recommendation/gaming-udp-latency/', type: '长尾场景文章', priority: 'P3', entities: ['UDP转发', 'NAT类型', '低抖动'], goal: '说明机场与专业游戏加速器的适用边界' },
  { id: 'KW-L3-081', kw: '如何把一个机场账号安全分享给家人多台设备？', level: '三级', parent: '多设备机场推荐', intent: '问题解决型', url: '/airport-recommendation/family-device-sharing/', type: '长尾实操文章', priority: 'P3', entities: ['设备数上限', '路由器统一代理'], goal: '避免触发多IP风控封禁' },
  { id: 'KW-L3-082', kw: '季付、半年付和年付机场的折扣临界点怎么算？', level: '三级', parent: '机场年付价格', intent: '比较型', url: '/airport-pricing/quarterly-vs-annual-breakeven/', type: '长尾计算文章', priority: 'P3', entities: ['折现对比', '风险溢价'], goal: '量化不同付费周期的性价比与风险' },
  { id: 'KW-L3-083', kw: '为什么有些机场节点香港和新加坡延迟差很多？', level: '三级', parent: '机场延迟测试', intent: '信息型', url: '/airport-speed-test/hk-vs-sg-latency/', type: '长尾科普文章', priority: 'P3', entities: ['物理距离', '海缆路由', '华南/华东入口'], goal: '解释不同地区用户的最优落地选择' },
  { id: 'KW-L3-084', kw: '日本、美国和台湾机场节点各自适合什么用途？', level: '三级', parent: '机场线路', intent: '信息型', url: '/airport-network/jp-us-tw-node-uses/', type: '长尾场景文章', priority: 'P2', entities: ['台湾动画', '美国AI与流媒体', '日本低延迟'], goal: '帮助用户按需求选择节点地区' },
  { id: 'KW-L3-085', kw: '什么是机场的落地IP与中转入口IP？', level: '三级', parent: '中转机场', intent: '信息型', url: '/airport-network/entry-vs-exit-ip/', type: '长尾百科文章', priority: 'P2', entities: ['入口服务器', '落地服务器'], goal: '理清中转架构中两段IP的分工' },
  { id: 'KW-L3-086', kw: 'Anycast任播技术用在机场线路上有什么作用？', level: '三级', parent: 'BGP机场', intent: '信息型', url: '/airport-network/anycast-in-airports/', type: '长尾百科文章', priority: 'P3', entities: ['Anycast', '就近接入'], goal: '科普Anycast如何优化跨运营商访问' },
  { id: 'KW-L3-087', kw: '机场订阅里的Emby媒体库是什么？算流量吗？', level: '三级', parent: '大流量机场推荐', intent: '信息型', url: '/airport-recommendation/emby-media-traffic/', type: '长尾问答文章', priority: 'P3', entities: ['Emby直连', '专线观影'], goal: '解答部分机场附带Emby服务的流量计费规则' },
  { id: 'KW-L3-088', kw: 'Clash Verge Rev开启TUN模式提示权限不足怎么办？', level: '三级', parent: 'Clash教程', intent: '问题解决型', url: '/airport-tutorials/clash-verge-tun-permission/', type: '长尾排错文章', priority: 'P2', entities: ['Service Mode服务模式', '管理员权限'], goal: '解决TUN虚拟网卡安装失败报错' },
  { id: 'KW-L3-089', kw: 'Clash订阅节点全部显示Timeout超时怎么排查？', level: '三级', parent: 'Clash教程', intent: '问题解决型', url: '/airport-tutorials/clash-all-nodes-timeout/', type: '长尾排错文章', priority: 'P2', entities: ['系统时间', '本地防火墙', '订阅更新'], goal: '排查全节点超时的五大常见原因' },
  { id: 'KW-L3-090', kw: 'Shadowrocket如何开启按需连接实现自动切换？', level: '三级', parent: 'Shadowrocket教程', intent: '问题解决型', url: '/airport-tutorials/shadowrocket-on-demand/', type: '长尾实操文章', priority: 'P3', entities: ['On Demand', 'Wi-Fi/蜂窝切换'], goal: '提升iOS端日常使用自动化体验' },
  { id: 'KW-L3-091', kw: 'iOS没有外区Apple ID如何准备Shadowrocket环境？', level: '三级', parent: 'Shadowrocket教程', intent: '问题解决型', url: '/airport-tutorials/ios-app-store-region-guide/', type: '长尾指南文章', priority: 'P2', entities: ['外区Apple ID', '正版购买安全'], goal: '提示通过官方渠道合规获取正版客户端，避免共享账号风险' },
  { id: 'KW-L3-092', kw: 'v2rayN如何更新Xray和Mihomo内核版本？', level: '三级', parent: 'v2rayN教程', intent: '问题解决型', url: '/airport-tutorials/v2rayn-update-core/', type: '长尾实操文章', priority: 'P3', entities: ['Xray-core', 'Mihomo', '新协议兼容'], goal: '确保客户端支持VLESS Reality与Hysteria 2' },
  { id: 'KW-L3-093', kw: 'sing-box配置文件和Clash配置文件能通用吗？', level: '三级', parent: 'sing-box教程', intent: '比较型', url: '/airport-tutorials/sing-box-vs-clash-config/', type: '长尾对比文章', priority: 'P2', entities: ['JSON配置', 'YAML配置', '订阅转换'], goal: '说明两者配置格式差异与转换注意事项' },
  { id: 'KW-L3-094', kw: '使用第三方在线订阅转换安全吗？有哪些风险？', level: '三级', parent: '机场订阅导入教程', intent: '信息型', url: '/airport-risk-guide/subscription-converter-safety/', type: '长尾安全文章', priority: 'P2', entities: ['订阅泄露风险', '本地转换', '官方多格式订阅'], goal: '提醒优先使用机场原生多客户端订阅' },
  { id: 'KW-L3-095', kw: '浏览器插件Proxy SwitchyOmega怎么配合机场使用？', level: '三级', parent: 'Clash教程', intent: '问题解决型', url: '/airport-tutorials/switchyomega-with-clash/', type: '长尾实操文章', priority: 'P3', entities: ['SwitchyOmega', '本地端口7890', '浏览器分流'], goal: '满足开发者精细化浏览器代理需求' },
  { id: 'KW-L3-096', kw: '终端Git和npm拉取代码如何走机场代理？', level: '三级', parent: '电脑VPN', intent: '问题解决型', url: '/airport-tutorials/git-npm-terminal-proxy/', type: '长尾实操文章', priority: 'P2', entities: ['git config http.proxy', 'TUN模式'], goal: '解决命令行工具不走系统代理的问题' },
  { id: 'KW-L3-097', kw: '什么是机场的审计规则？为什么部分网站打不开？', level: '三级', parent: '代理技术原理', intent: '信息型', url: '/airport-knowledge/airport-audit-rules/', type: '长尾百科文章', priority: 'P2', entities: ['BT下载限制', '合规屏蔽', '端口限制'], goal: '解释节点屏蔽BT或特定端口的原因' },
  { id: 'KW-L3-098', kw: '机场节点显示的0x倍率免费节点有什么限制？', level: '三级', parent: '流量倍率', intent: '信息型', url: '/airport-knowledge/zero-multiplier-nodes/', type: '长尾问答文章', priority: 'P3', entities: ['0x倍率', '限速策略', '非高峰可用'], goal: '说明免流节点常见带宽或稳定性限制' },
  { id: 'KW-L3-099', kw: '什么是Clash的Fake-IP模式？它和Redir-Host差在哪？', level: '三级', parent: '代理技术原理', intent: '比较型', url: '/airport-knowledge/fake-ip-vs-redir-host/', type: '长尾技术文章', priority: 'P2', entities: ['Fake-IP', 'Redir-Host', 'DNS解析速度'], goal: '科普两种DNS处理模式的性能与兼容差异' },
  { id: 'KW-L3-100', kw: '机场官网打不开被屏蔽了怎么安全找回新域名？', level: '三级', parent: '机场服务异常', intent: '问题解决型', url: '/airport-risk-guide/find-official-mirror-domain/', type: '长尾避坑文章', priority: 'P2', entities: ['官方发布页', '防假冒钓鱼站', '客户端内公告'], goal: '防范搜索引擎假冒官网钓鱼陷阱' },
  { id: 'KW-L3-101', kw: '如何辨别搜索引擎上的假冒机场官网和钓鱼网站？', level: '三级', parent: '机场跑路风险', intent: '信息型', url: '/airport-risk-guide/spot-phishing-airport-sites/', type: '长尾安全文章', priority: 'P2', entities: ['仿冒域名', '官方频道核验'], goal: '保护用户账号与资金安全' },
  { id: 'KW-L3-102', kw: '机场老牌站点和新开小机场各有什么优缺点？', level: '三级', parent: '23家机场横向对比', intent: '比较型', url: '/airport-reviews/established-vs-new-airports/', type: '长尾对比文章', priority: 'P2', entities: ['运营年限', '超售控制', '价格弹性'], goal: '客观分析运营时长与性价比的权衡' },
  { id: 'KW-L3-103', kw: '2027年机场常用客户端有哪些安全下载渠道？', level: '三级', parent: '机场使用教程', intent: '导航型', url: '/airport-tutorials/official-client-download-channels/', type: '长尾导航文章', priority: 'P2', entities: ['GitHub Releases', 'App Store', 'SHA256校验'], goal: '引导用户从开源官方仓库下载客户端，远离木马魔改版' },
  { id: 'KW-L3-104', kw: '为什么同一个机场在不同宽带运营商下速度差异很大？', level: '三级', parent: '晚高峰测速', intent: '信息型', url: '/airport-speed-test/isp-routing-differences/', type: '长尾科普文章', priority: 'P2', entities: ['电信163', '联通4837', '移动CMI'], goal: '科普三网国际出口差异及BGP入口的重要性' },
  { id: 'KW-L3-105', kw: '机场评测中的流媒体解锁测试应该看哪些指标？', level: '三级', parent: '流媒体解锁机场推荐', intent: '信息型', url: '/airport-speed-test/streaming-unlock-metrics/', type: '长尾科普文章', priority: 'P2', entities: ['自制剧 vs 非自制剧', '地区稳定性'], goal: '教用户正确解读流媒体解锁状态' }
];

function main(): void {
  const data: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));
  const existingIds = new Set(data.keywords.map((k) => k.keyword_id));

  let added = 0;
  for (const s of NEW_SEEDS) {
    if (existingIds.has(s.id)) continue;
    const record: KeywordRecord = {
      keyword_id: s.id,
      keyword: s.kw,
      secondary_keywords: [],
      keyword_level: s.level,
      parent_keyword: s.parent,
      search_intent: s.intent,
      target_url: s.url,
      content_type: s.type,
      priority: s.priority,
      related_entities: s.entities,
      conversion_goal: s.goal,
      search_volume: '未知',
      keyword_difficulty: '未知',
      content_status: '待撰写',
      research_status: '已完成关键词分析',
      publication_status: '未发布',
      index_status: '未提交',
      evidence_source: '第二阶段关键词意图分析与长尾扩展',
      last_researched: TODAY,
      last_updated: TODAY
    };
    data.keywords.push(record);
    added++;
  }

  data.last_synced = TODAY;
  fs.writeFileSync(KEYWORD_MAP_PATH, JSON.stringify(data, null, 2) + '\n', 'utf-8');
  generateAllFromKeywordMap();
  console.log(`[seed-l3-keywords] Added ${added} keywords. Total: ${data.keywords.length}`);
}

main();
