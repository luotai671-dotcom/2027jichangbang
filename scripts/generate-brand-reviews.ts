import fs from 'node:fs';
import path from 'node:path';
import { syncBrandKeywordsAndCsv, countChineseBodyChars } from './sync-brand-keywords.js';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const SUMMARIES_PATH = path.join(ROOT, 'src', 'data', 'brand-summaries.json');

interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  rank: number;
  displayOrder: number;
  isFeatured?: boolean;
  referralUrl: string;
  discountCode: string | null;
  priceFrom: number;
  billingPeriod: string;
  lineTypes: string[];
  protocols: string[];
  sponsored: boolean;
  source: string;
  lastVerified: string;
  reviewType: string;
  reviewStatus: string;
  testEvidence: string;
  riskStatus: string;
}

function getPriceAnalysis(s: ServiceItem, all: ServiceItem[]): string {
  const cheaperOrEqual = all.filter((x) => x.id !== s.id && x.priceFrom <= s.priceFrom).length;
  const samePriceBrands = all.filter((x) => x.id !== s.id && x.priceFrom === s.priceFrom).map((x) => x.name);
  const samePriceNote = samePriceBrands.length > 0
    ? `与同处于 ${s.priceFrom} 元/${s.billingPeriod}起步价位段的 ${samePriceBrands.join('、')} 相比，${s.name} 在对比时应重点关注相同起步预算下实际可获得的月度流量额度与倍率规则。`
    : `${s.name} 的 ${s.priceFrom} 元/${s.billingPeriod}起步定价在当前 23 家收录品牌中属于独立档位，用户可据此直接定位自身预算区间。`;

  if (s.priceFrom <= 10) {
    return `${s.name} 当前已披露的起步价格为每月 ${s.priceFrom} 元，在 23 家收录品牌中处于明显低门槛区间（全库仅有 ${cheaperOrEqual} 家品牌起步价不高于该水平）。低月付起价的核心意义在于显著降低了新用户的首次试水沉没成本：即便暂未完成第三方长期晚高峰实测，用户也仅需承担 ${s.priceFrom} 元的月度预算即可在个人宽带环境下完成初步连通性验证。不过需要客观指出，低起步价往往对应入门级流量配额或较低并发设备上限，不能直接等同于高流量重度使用时的最终单价优势。${samePriceNote} 在实际下单前，建议将入门套餐的可用流量除以标价，并核实是否存在高于一倍的流量倍率节点，以免出现表面低价但实际可用流量偏紧的情况。`;
  }
  if (s.priceFrom <= 18) {
    return `${s.name} 的起步价格设定为每月 ${s.priceFrom} 元，属于 23 家品牌中的中档均衡定价区间（全库有 ${cheaperOrEqual} 家品牌起价低于或等于该数值）。这一价位通常避开了极端低价套餐常见的过度超售压力，同时依然保持在多数个人用户可接受的月度支出范围内。${samePriceNote} 对于每月需要稳定检索海外技术文档、使用在线协作平台或间歇性观看高清视频的用户而言，${s.priceFrom} 元档位的核心考察重点不在于绝对低价，而在于该起步套餐是否已完整开放全部核心地区节点、是否限制了并发设备数量，以及后续月度续费价格是否保持一致。`;
  }
  return `${s.name} 的起步门槛为每月 ${s.priceFrom} 元，在 23 家收录品牌中属于中高价位段（全库已有 ${cheaperOrEqual} 家品牌起价低于或等于该数值）。较高的起步定价意味着用户在首次试水时需要承担相对更高的月度预付成本，因此下单前的参数核实显得尤为关键。${samePriceNote} 面对 ${s.priceFrom} 元起步的方案，用户应当重点向服务商确认：起步档位是否包含更高的基础月流量配额、是否提供更高优先级的中转或专线带宽保障，以及是否存在更小周期的试用或按量方案，避免在尚未验证本地宽带兼容性前投入过高成本。`;
}

function getLineAnalysis(s: ServiceItem): string {
  if (s.lineTypes.length === 0) {
    return `${s.name} 在当前导入的原始资料中，线路类型字段为空（已明确标记为「待核实」）。这是本篇资料型评测中需要重点提示的缺失项：在未确认该品牌究竟采用公网直连、BGP 多线中转还是 IEPL/IPLC 专线之前，任何关于其晚高峰抗拥塞能力的推断都缺乏事实依据。直连线路与内网专线在晚高峰（20:00–23:00）国际出口拥塞时的表现差异极大，因此强烈建议用户在注册 ${s.name} 后，先通过官方套餐说明或工单确认其真实传输架构，再结合个人所在地区的电信、联通或移动宽带环境进行小周期验证。`;
  }
  const hasIepl = s.lineTypes.some((l) => l.includes('IEPL'));
  const hasIplc = s.lineTypes.some((l) => l.includes('IPLC'));
  const hasIntranet = s.lineTypes.some((l) => l.includes('内网专线'));

  if (hasIepl && hasIntranet) {
    return `根据已导入的品牌资料，${s.name} 同时标注了「${s.lineTypes.join('、')}」架构。IEPL（国际以太网专线）与内网专线的共同技术特征，在于跨境传输阶段走专用内网通道，绕开普通公网国际出口的拥塞节点与常规干扰路径。从架构理论上讲，这种组合在晚高峰时段更容易维持相对平稳的握手延迟与较低的丢包率。但必须强调的是，资料标注「IEPL / 内网专线」仅代表其披露的传输路径类型，实际体验仍高度依赖入口服务器带宽冗余、单用户限速策略以及总在线用户密度。在缺少真实晚高峰连续测速记录之前，我们将其列为具备专线架构声明、但仍待实测验证的候选方案。`;
  }
  if (hasIplc) {
    return `${s.name} 在现有资料中明确标注采用「IPLC专线」架构。IPLC（国际私有租用线路）属于传统点对点跨境私有电路，同样不经过公网国际出口，理论上能够有效规避晚高峰公网骨干网拥塞。与基于以太网二层灵活调度的 IEPL 相比，IPLC 线路的带宽扩容成本通常较高，这也在一定程度上解释了标注 IPLC 专线的品牌往往起步定价在 15 元至 30 元区间。需要提醒用户的是，并非所有节点都必然全程走 IPLC，部分服务商可能会在特定地区搭配普通中转或设置高于一倍的流量倍率，购买前务必核实各地区节点的具体倍率与线路归属。`;
  }
  return `${s.name} 的已披露线路类型为「${s.lineTypes.join('、')}」。IEPL 国际以太网专线通过运营商二层专网完成跨境传输，能够避开国内公网国际出口在晚高峰时段的拥塞瓶颈，是当前主流中高端机场常见的架构标注。然而，「IEPL」标签本身并不自动等于不限速或零丢包：入口机房所在的国内城市（如广深、沪杭或京津）是否适配用户本地宽带运营商，以及落地节点在海外的路由质量，同样会直接影响最终网页打开与视频缓冲体验。`;
}

function getDiscountAnalysis(s: ServiceItem): string {
  if (s.discountCode) {
    return `${s.name} 目前在原始资料中提供了优惠码 \`${s.discountCode}\`。结合其每月 ${s.priceFrom} 元的起步价格，使用优惠码可在一定程度上降低首次购买或续费时的实际支出。但在结算页面输入 \`${s.discountCode}\` 时，请务必逐项核实以下三个关键细节：第一，确认该优惠码属于「仅限首单折扣」还是「循环续费同享折扣」，以免次月恢复原价后超出预算；第二，确认优惠码是否设置了最低购买周期门槛（例如是否支持月付使用，还是仅限季付/年付可用）；第三，严格区分大小写并核对结算页面最终显示的应付金额。`;
  }
  return `${s.name} 在当前导入的原始资料中未提供优惠码（页面统一展示为「暂无提供」，严禁自行猜测或编造折扣代码）。没有公开优惠码意味着用户将直接按照官网标示的每月 ${s.priceFrom} 元起步价或其他公开套餐价结算，好处是价格体系相对直观，不存在首单低价但续费暴涨的心理落差；建议用户在注册后先留意官网公告栏或节假日活动说明，同时以不依赖优惠码的真实月付成本作为横向对比基准。`;
}

function getPeerComparison(s: ServiceItem, all: ServiceItem[]): string {
  const prev = all.find((x) => x.rank === s.rank - 1);
  const next = all.find((x) => x.rank === s.rank + 1);
  const featured = all.find((x) => x.isFeatured);

  const neighbors: string[] = [];
  if (prev) {
    neighbors.push(`排在商业展示位前一位的 [${prev.name}](/airport-reviews/${prev.slug}/)（起步价 ¥${prev.priceFrom}/${prev.billingPeriod}，线路 ${prev.lineTypes.length ? prev.lineTypes.join('/') : '待核实'}）`);
  }
  if (next) {
    neighbors.push(`排在后一位的 [${next.name}](/airport-reviews/${next.slug}/)（起步价 ¥${next.priceFrom}/${next.billingPeriod}，线路 ${next.lineTypes.length ? next.lineTypes.join('/') : '待核实'}）`);
  }
  const featuredRef = featured && featured.id !== s.id
    ? `以及主推品牌 [${featured.name}](/airport-reviews/${featured.slug}/)（起步价 ¥${featured.priceFrom}/${featured.billingPeriod}）`
    : '';

  return `在 2027机场榜的 23 家固定商业展示序列中，${s.name} 位于第 ${s.rank} 位。将其与${neighbors.join('、')}${featuredRef ? `，${featuredRef}` : ''}放在同一坐标系下观察，可以发现明显的产品定位差异：${s.name} 以每月 ${s.priceFrom} 元起步、${s.lineTypes.length ? s.lineTypes.join('与') : '待核实线路'}及 ${s.protocols.join('/')} 协议作为核心标签，并${s.discountCode ? `附带优惠码 \`${s.discountCode}\`` : '暂无公开优惠码'}。用户在横向对比时，不应仅凭商业展示位的先后顺序做决定，而应将起步价、线路类型、协议兼容性与折后实际月付成本放在同一张表里比对，优先挑选最契合自身预算与地区网络环境的服务。`;
}

function buildReviewMarkdown(s: ServiceItem, summary: string, all: ServiceItem[]): string {
  const lineText = s.lineTypes.length ? s.lineTypes.join(' / ') : '待核实（原始资料未披露）';
  const protoText = s.protocols.join(' / ');
  const couponText = s.discountCode ?? '暂无提供';
  const featuredBadge = s.isFeatured ? '（主推品牌）' : '';
  const otherBrands = all
    .filter((x) => x.id !== s.id)
    .slice(0, 5)
    .map((x) => `- [${x.name}机场资料型评测（展示位 #${x.rank}）](/airport-reviews/${x.slug}/)`)
    .join('\n');

  const body = `---
title: "${s.name}机场评测${featuredBadge} — 价格、线路、VLESS协议与资料型分析 | 2027机场榜"
description: "${s.name}机场2027年资料型评测：起步价¥${s.priceFrom}/${s.billingPeriod}，线路${lineText}，支持${protoText}协议，优惠码${couponText}。完整拆解已知参数、缺失核实清单与适用人群边界。"
summary: "${summary.replace(/"/g, '\\"')}"
author: "2027机场榜编辑部"
publishedAt: "${s.lastVerified}"
updatedAt: "${s.lastVerified}"
category: "机场品牌评测"
tags: ["${s.name}", "资料型评测", "VLESS"${s.lineTypes.map((l) => `, "${l}"`).join('')}]
keyword: "${s.name}机场评测"
source: "${s.source}"
---

> **评测类型声明**：本篇为 **资料型评测**（当前状态：\`${s.reviewStatus}\`）。文中所有品牌基础参数均直接读取自 \`src/data/services.json\`（商业展示位第 ${s.rank} 位）。由于当前尚未获取独立的 7×24 小时实测节点数据与原始测速截图，本文严格区分「已披露官方资料」与「待核实/待实测项目」，绝不虚构下载速度、延迟、丢包率、节点数量或用户评价。

## 一、品牌基本资料与核心摘要

${summary}

根据 2027机场榜品牌数据库记录，${s.name} 当前已核对录入的商业与技术基础档案如下：

| 资料字段 | 已录入信息 | 核实与来源说明 |
| :--- | :--- | :--- |
| **品牌名称** | ${s.name} | 商业展示固定顺序第 ${s.rank} 位（\`displayOrder: ${s.displayOrder}\`） |
| **起步价格** | ¥${s.priceFrom} / ${s.billingPeriod} | 已录入原始起步报价，具体高阶套餐待核实 |
| **线路类型** | ${lineText} | 来源于已导入品牌资料 |
| **支持协议** | ${protoText} | 现代代理客户端主流协议 |
| **优惠码** | \`${couponText}\` | 未提供时严格标注暂无提供 |
| **评测类型** | ${s.reviewType} | 非真实实测报告 |
| **实测证据** | ${s.testEvidence} | 仅在取得完整实测记录后变更状态 |
| **最后核实** | ${s.lastVerified} | 资料来源：${s.source} |

## 二、套餐与起步价格深度分析

${getPriceAnalysis(s, all)}

此外，评估机场套餐的真实性价比不能只看最低起步价。用户还应区分「月付」与「季付/年付」之间的风险差异：无论 ${s.name} 后续是否提供长周期折扣，新用户在首次接入前，都应坚持以单月周期完成实际体验闭环。关于月付和年付的成本权衡与倍率计算公式，可进一步参考 [机场月付和年付哪个更合适？](/airport-pricing/monthly-vs-annual/) 与 [机场套餐如何计算实际使用成本？](/airport-pricing/effective-cost-calculation/)。

## 三、线路资料分析

${getLineAnalysis(s)}

如果你希望更系统地了解不同专线与中转架构之间的技术差异，建议配合阅读本站科普专题 [IEPL 机场指南](/airport-network/iepl-guide/) 以及 [IEPL 和 IPLC 有什么区别？](/airport-network/iepl-vs-iplc/)，从而更准确地判断 ${s.name} 标注的线路类型是否符合自身对晚高峰稳定性的要求。

## 四、VLESS 协议与客户端兼容性核实

${s.name} 在已披露的协议字段中明确支持 **${protoText}** 协议。VLESS 作为新一代轻量级无状态代理传输协议，去除了早期协议中冗余的加密与认证开销，配合 TLS/XTLS 或 Reality 伪装机制，能够在降低客户端功耗的同时提升传输效率与抗探测能力。关于协议底层演进，可参阅 [VLESS 协议百科](/airport-knowledge/vless-protocol/) 与 [VLESS 和 Trojan 协议哪个更好？](/airport-knowledge/vless-vs-trojan/)。

在客户端兼容性方面，**VLESS 协议目前对主流现代开源与商业客户端具备良好兼容性**，下单前只需确认服务商提供对应格式的订阅链接即可：
- **Windows / macOS / Linux 桌面端**：推荐使用基于 Mihomo 或 Xray 内核的 Clash Verge Rev、Mihomo Party 或 v2rayN，具体导入步骤可参考 [Clash Verge Rev 如何导入机场订阅？](/airport-tutorials/clash-verge-subscription/) 与 [v2rayN 教程](/airport-tutorials/v2rayn-subscription-setup/)。
- **iOS 移动端**：推荐使用正版 Shadowrocket（小火箭）或 sing-box，操作方法见 [手机与iOS Shadowrocket 配置常见问题](/airport-tutorials/mobile-network-faq/)。
- **Android 移动端**：推荐使用支持 VLESS 的 Clash Meta for Android、v2rayNG 或 sing-box 客户端。

需要特别留意的是，若使用较老版本的传统客户端或过期内核，可能会出现无法解析新特性参数的情况，建议在导入 ${s.name} 订阅前先将客户端更新至最新稳定版。

## 五、优惠码与购买成本说明

${getDiscountAnalysis(s)}

## 六、已知优势、局限性与资料缺失项

### 1. 已知优势
- **信息结构清晰**：${s.name} 已明确披露了每月 ${s.priceFrom} 元的起步计费门槛与 ${protoText} 协议支持，便于用户在决策初期快速筛选预算与客户端匹配度。
- **架构定位明确**：${s.lineTypes.length ? `已明确标注「${lineText}」线路方向，方便有专线或特定传输偏好的人群进行初筛。` : '虽暂未披露具体线路名称，但已纳入统一的待核实清单，避免信息不透明导致的误判。'}

### 2. 已知局限与资料缺失项（必须诚实披露）
- **缺乏独立实测证据**：当前尚无经过独立验证的 ${s.name} 节点延迟、晚高峰下载/上传吞吐量、连续丢包率及可用率监控数据。
- **运营与细则待核实**：包括各档位套餐的具体月流量配额、节点倍率分布、同时在线设备数上限、流媒体及 AI 平台解锁表现、工单客服响应速度以及具体退款条款，均未在本次原始资料中给出，统一视为**待核实事项**。

## 七、购买前核实清单（Pre-Purchase Checklist）

在决定付费订阅 ${s.name} 之前，建议按以下清单逐项向官网或客服页面核实：
1. **核实起步套餐流量与倍率**：确认 ¥${s.priceFrom}/${s.billingPeriod} 套餐包含多少 GB 月流量，以及常用香港、日本、新加坡、美国节点是否为 1x 倍率。
2. **核实设备并发限制**：确认账号允许同时在线的设备数或出口 IP 数，避免手机、电脑与平板同时连接触发风控。
3. **核实订阅格式**：确认面板是否直接提供 Clash / Mihomo / Shadowrocket / sing-box 原生订阅，尽量避免依赖第三方在线订阅转换工具。
4. **核实退款与试用政策**：阅读服务条款（ToS），确认是否支持试用或按规则退款，优先从单月订阅起步。

## 八、适用场景、适合与不适合人群

### 适合哪些用户
- 预算范围与 ${s.name} 每月 ${s.priceFrom} 元起步定位匹配，且习惯先通过单月订阅测试本地宽带兼容性的用户。
- 设备端已部署支持 VLESS 协议的现代代理客户端（如 Clash Verge Rev、Shadowrocket、v2rayN、sing-box），希望快速完成订阅导入的用户。

### 不适合哪些用户
- 要求必须看到连续数周的第三方公开晚高峰测速图表、明确节点数量与 SLA 承诺后才下单的严谨型采购用户（建议等待后续真实实测数据补充）。
- 无法接受任何预付试错成本、或未阅读服务条款即打算直接购买多年长期套餐的用户。

## 九、与其他收录品牌的差异对比

${getPeerComparison(s, all)}

## 十、资料型编辑分析结论与风险提示

综合现有已核实资料来看，${s.name}（商业展示位第 ${s.rank} 位）具备明确的 ${s.priceFrom} 元/${s.billingPeriod}起步定价、${protoText} 协议基础${s.lineTypes.length ? `以及「${lineText}」线路标注` : ''}，可作为同预算区间内的候选对比对象。但由于独立实测数据、细化套餐配额与售后条款尚待进一步核实，**编辑部现阶段仅给出「资料型评测」档案结论，不对其晚高峰实际速度或长期稳定性作任何无证据背书**。

- **风险状态**：${s.riskStatus}。建议结合 [机场避坑与风险指南](/airport-risk-guide/) 与 [机场跑路风险识别](/airport-risk-guide/exit-scam-warning-signs/) 做好风险控制。
- **商业推广披露**：本站部分链接含商业推广，通过链接注册可能为本站带来佣金。商业展示顺序（第 ${s.rank} 位）与客观评测严格分离，不干预任何缺失项与局限性的如实披露。

## 十一、常见问题 FAQ

### 1. ${s.name} 为什么标为「资料型评测」而不是「真实实测」？
因为目前掌握的资料仅包含起步价格、线路类型、协议、优惠码与官方推广入口，尚缺少可追溯的测试时间、测试网络、测试设备与原始测速记录。本平台严禁编造测速结果，因此如实标注为资料型评测。

### 2. 使用 ${s.name} 的优惠码需要注意什么？
${s.discountCode ? `当前记录的优惠码为 \`${s.discountCode}\`，下单时请注意区分首单折扣与循环折扣，并核实是否适用于月付套餐。` : '当前数据库记录为暂无提供公开优惠码，请以官网结算页面实际价格为准，切勿轻信来源不明的第三方虚假优惠码。'}

### 3. 如何对 ${s.name} 自行完成晚高峰测试？
建议订阅最低周期月付套餐后，在 20:00–23:00 晚高峰时段使用客户端真连接延迟（URL-Test）与实际网页/视频加载测试本地连通性，具体方法可参考 [晚高峰如何测试机场稳定性？](/airport-speed-test/peak-hour-stability-method/)。

## 十二、相关延伸阅读与品牌对比

- [返回 2027机场推荐排行榜首页](/)
- [机场推荐核心枢纽](/airport-recommendation/)
- [23家机场横向对比](/airport-reviews/comparison-23/)
- [机场价格与套餐对比](/airport-pricing/)
- [Clash Verge Rev 如何导入机场订阅？](/airport-tutorials/clash-verge-subscription/)
${otherBrands}

---

- **评测类型**：${s.reviewType}
- **资料来源**：${s.source}
- **最后更新日期**：${s.lastVerified}
`;

  return body;
}

function main(): void {
  const servicesFile = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const summariesFile = JSON.parse(fs.readFileSync(SUMMARIES_PATH, 'utf-8'));
  const services = servicesFile.services as ServiceItem[];
  const summaries = summariesFile.summaries as Record<string, string>;

  const counts: Array<{ name: string; slug: string; chars: number }> = [];

  for (const s of services) {
    const outPath = path.join(ROOT, 'src', 'content', 'reviews', `${s.slug}.md`);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const md = buildReviewMarkdown(s, summaries[s.slug] ?? '', services);
    fs.writeFileSync(outPath, md, 'utf-8');
    const chars = countChineseBodyChars(outPath);
    counts.push({ name: s.name, slug: s.slug, chars });
  }

  console.log(`[generate-brand-reviews] Generated ${counts.length} independent brand reviews.`);
  for (const c of counts) {
    console.log(`  - ${c.name} (/airport-reviews/${c.slug}/): ${c.chars} Chinese chars`);
  }

  syncBrandKeywordsAndCsv();
}

main();
