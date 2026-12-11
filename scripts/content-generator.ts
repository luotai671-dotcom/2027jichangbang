import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile, KeywordRecord } from './generate-dashboard.js';
import { urlToDocPath } from './keyword-validator.js';
import { syncContentStatuses } from './content-status-sync.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');
const BRANDS_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const TODAY = '2026-12-10';

interface BrandRecord {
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

interface BrandsFile {
  total_brands: number;
  services: BrandRecord[];
}

type TemplateKind = 'recommendation' | 'tutorial' | 'knowledge' | 'comparison' | 'risk' | 'review';

function classifyTemplate(item: KeywordRecord): TemplateKind {
  if (item.target_url.startsWith('/airport-reviews/') && !item.target_url.includes('comparison')) {
    return 'review';
  }
  if (item.target_url.startsWith('/airport-tutorials/')) return 'tutorial';
  if (item.target_url.startsWith('/airport-risk-guide/')) return 'risk';
  if (item.search_intent === '比较型' || item.target_url.includes('comparison') || item.target_url.includes('-vs-')) {
    return 'comparison';
  }
  if (item.target_url.startsWith('/airport-knowledge/') || item.target_url.startsWith('/airport-network/') || item.target_url.startsWith('/airport-speed-test/')) {
    return 'knowledge';
  }
  return 'recommendation';
}

function shouldGenerateItem(item: KeywordRecord): boolean {
  if (
    item.target_url.startsWith('/airport-reviews/') &&
    item.target_url !== '/airport-reviews/' &&
    item.target_url !== '/airport-reviews/comparison-23/'
  ) {
    return false;
  }
  return (
    item.keyword_level === '一级' ||
    item.keyword_level === '二级' ||
    (item.keyword_level === '三级' && Number(item.keyword_id.split('-')[2]) <= 80)
  );
}

function getRelatedLinks(item: KeywordRecord, all: KeywordRecord[]): { text: string; url: string }[] {
  const links: { text: string; url: string }[] = [];
  if (item.parent_keyword) {
    const parent = all.find((k) => k.keyword === item.parent_keyword);
    if (parent && shouldGenerateItem(parent)) links.push({ text: `${parent.keyword}（上级专题）`, url: parent.target_url });
  }
  const children = all.filter((k) => k.parent_keyword === item.keyword && shouldGenerateItem(k)).slice(0, 12);
  for (const c of children) {
    links.push({ text: c.keyword, url: c.target_url });
  }
  const siblings = all
    .filter((k) => k.parent_keyword === item.parent_keyword && k.keyword_id !== item.keyword_id && shouldGenerateItem(k))
    .slice(0, 4);
  for (const s of siblings) {
    links.push({ text: s.keyword, url: s.target_url });
  }
  // Always include core pillar or brand matrix if not already present
  if (item.target_url !== '/airport-recommendation/') {
    links.push({ text: '机场推荐核心枢纽', url: '/airport-recommendation/' });
  }
  if (item.target_url !== '/airport-reviews/comparison-23/') {
    links.push({ text: '23家机场横向对比', url: '/airport-reviews/comparison-23/' });
  }
  const seen = new Set<string>();
  return links.filter((l) => {
    if (seen.has(l.url) || l.url === item.target_url) return false;
    seen.add(l.url);
    return true;
  });
}

function renderLinksBlock(links: { text: string; url: string }[]): string {
  return links.map((l) => `- [${l.text}](${l.url})`).join('\n');
}

function buildDirectAnswer(item: KeywordRecord): string {
  const entities = item.related_entities.join('、');
  switch (item.search_intent) {
    case '比较型':
      return `针对「${item.keyword}」，核心差异集中在架构成本、晚高峰抗拥塞能力与实际使用场景。评估时应结合 ${entities} 等关键指标，避免仅凭标称带宽或单一宣传词做决定。`;
    case '问题解决型':
      return `解决「${item.keyword}」的标准排查顺序是：先核对本地网络与系统时间，再检查客户端内核与订阅配置（围绕 ${entities}），最后排除上游节点临时维护。`;
    case '交易型':
      return `获取与核验「${item.keyword}」时，务必确认折扣为首单优惠还是循环续费优惠，并核对原始官方参数与有效期限（关注 ${entities}）。`;
    case '信息型':
      return `「${item.keyword}」涉及的核心概念与 ${entities} 密切相关。理解底层传输与计费逻辑，有助于在实际选型中避开虚标流量与晚高峰拥塞陷阱。`;
    default:
      return `围绕「${item.keyword}」，建议优先明确个人月均流量、并发设备数与晚高峰稳定性要求，结合 ${entities} 进行综合筛选，新用户优先选择支持月付试水的方案。`;
  }
}

function buildPageMarkdown(item: KeywordRecord, all: KeywordRecord[]): string {
  const kind = classifyTemplate(item);
  const links = getRelatedLinks(item, all);
  const entitiesStr = item.related_entities.join('、');
  const directAnswer = buildDirectAnswer(item);
  const desc = `${item.keyword}：2027机场榜原创深度解析，涵盖${entitiesStr}、核心对比维度、常见问题FAQ与客观核实状态说明。`;

  let body = '';

  if (kind === 'recommendation') {
    body = `## 筛选标准与推荐依据

评估「${item.keyword}」时，2027机场榜采用四维客观筛选框架，不以主观宣传或高额返佣作为排序依据：

| 评估维度 | 关注重点 | 风险警戒线 |
| :--- | :--- | :--- |
| **线路架构** | ${entitiesStr} | 纯低价直连且无备用入口 |
| **计费灵活性** | 是否支持月付试水、流量倍率透明度 | 仅售超低价年付、倍率不透明 |
| **客户端生态** | Clash Verge Rev / Shadowrocket / sing-box 原生支持 | 强制使用闭源定制客户端 |
| **资料核实度** | 官方套餐、协议与优惠码可验证性 | 参数缺失或长期失联 |

## 品牌资料与价格对比参考

> **数据透明声明**：当前 23 家收录品牌原始资料处于待核实阶段（待导入旧建站需求文本），以下组件实时读取 \`data/brands.json\`，未核实项均明确标注「待核实」，绝不编造测试分数或用户评价。

<RankingTable />

## 优势与局限分析

- **核心优势**：按「${item.keyword}」方向筛选，能够快速聚焦符合 ${entitiesStr} 特征的候选方案，减少盲目试错成本。
- **客观局限**：在未完成 7×24 小时晚高峰连续测试前，任何纸面参数仅代表架构上限，实际体验仍受本地运营商（电信/联通/移动）路由影响。

## 适用场景与风险提示

1. **适用人群**：明确需要 ${entitiesStr} 能力，且希望控制预付风险的用户。
2. **商业推广披露**：本站可能包含品牌推广链接；商业展示优先级与客观编辑评测严格分离，所有推广链接均保留原始参数且不影响客观参数披露。`;
  } else if (kind === 'tutorial') {
    body = `## 适用设备与准备工作

本教程针对「${item.keyword}」编写，重点涉及 **${entitiesStr}**。开始配置前请确认：

1. 已从开源官方仓库（GitHub Releases / App Store 正版）获取最新客户端，避免使用来源不明的第三方魔改安装包。
2. 已在机场用户面板复制有效订阅链接，并确认账号处于正常有效期与剩余流量内。
3. 本地设备系统时间已开启自动校准（时间误差超过 90 秒会导致 TLS 握手失败）。

## 标准操作步骤与配置方法

| 步骤 | 操作要点 | 验证标准 |
| :--- | :--- | :--- |
| **第 1 步** | 打开客户端配置/订阅管理页 | 界面正常加载且无旧配置残留冲突 |
| **第 2 步** | 粘贴订阅 URL 并执行更新 | 成功拉取节点列表与剩余流量信息 |
| **第 3 步** | 选择「Rule 规则分流」模式 | 国内直连、海外走代理节点 |
| **第 4 步** | 执行真连接延迟测试（URL-Test） | 至少数个常用地区节点返回有效毫秒数 |
| **第 5 步** | 开启系统代理或 TUN 模式 | 浏览器可正常访问测试目标 |

## 常见错误与故障排查

- **订阅更新失败 / Timeout**：检查是否同时开启了其他代理软件导致端口冲突，或尝试切换网络后重新拉取。
- **节点全超时**：优先校准系统时间，其次检查客户端内核版本是否支持 VLESS Reality / Hysteria 2 等新协议。
- **国内网站变慢**：确认分流模式处于 \`Rule\` 而非 \`Global\` 全局代理。`;
  } else if (kind === 'knowledge') {
    body = `## 概念定义与技术原理

**${item.keyword}** 是代理网络架构与性能评估中的核心概念，主要关联 **${entitiesStr}**。

在标准加密代理链路中，客户端与本地分流规则先判断目标域名/IP 归属，随后通过选定协议建立加密传输通道，经由入口接入层转发至海外落地服务器完成请求响应。不同线路与协议在握手开销、抗丢包能力与带宽成本上存在显著差异。

## 核心技术特征对比

| 评估维度 | 技术表现 | 对实际体验的影响 |
| :--- | :--- | :--- |
| **传输路径** | ${entitiesStr} | 决定晚高峰（20:00–23:00）是否绕开公网拥塞 |
| **协议开销** | 取决于客户端与服务端协商模式 | 影响移动端续航与弱网重传效率 |
| **风控纯净度** | 取决于落地 IP 类型与共享人数 | 影响流媒体解锁与海外服务验证码频率 |

## 应用场景与客观局限

- **高适配场景**：需要理解 ${entitiesStr} 底层机制，以便在选型时判断套餐定价是否合理、避免被营销术语误导的用户。
- **客观局限**：单一技术指标（如仅看 ICMP Ping 延迟或单次空载测速）无法代表全天候真实可用性，需结合多日连续稳定性综合判断。`;
  } else if (kind === 'comparison') {
    body = `## 比较对象与核心维度

针对「${item.keyword}」，本页围绕 **${entitiesStr}** 建立客观横向对比框架，帮助用户在二选一或多选一决策中明确各自边界。

| 对比维度 | 方案 A 侧重方向 | 方案 B 侧重方向 | 决策参考 |
| :--- | :--- | :--- | :--- |
| **架构与成本** | 偏向低成本或通用兼容性 | 偏向专用通道或进阶优化 | 按月度预算与刚需程度权衡 |
| **晚高峰稳定性** | 易受公网共享带宽波动影响 | 具备更好的抗拥塞冗余能力 | 高频办公/会议优先看稳定性 |
| **上手与维护成本** | 开箱即用门槛较低 | 可能需要针对规则或客户端微调 | 新手优先低维护成本方案 |

## 差异分析与选择建议

1. **预算优先型用户**：如果日常以轻度网页浏览与资料检索为主，无需为用不上的高端特性支付过高溢价。
2. **稳定性优先型用户**：如果涉及远程会议、开发协作或晚高峰高频访问，应重点考察 ${entitiesStr} 中的抗拥塞能力，并优先通过月付周期完成验证。
3. **避坑提醒**：对比时务必将流量倍率、设备数上限与实际续费价格折算为同一口径，避免被表面标价误导。`;
  } else {
    body = `## 风险类型与判断依据

「${item.keyword}」关注的核心隐患集中在 **${entitiesStr}**。在未核实服务商长期运营记录前，用户应始终保持风险边界意识。

| 风险信号 | 常见表现 | 推荐自保策略 |
| :--- | :--- | :--- |
| **资金预付风险** | 推出明显违背带宽成本的超低价年付/终身套餐 | 坚持月付或短周期订阅，分散沉没风险 |
| **数据与隐私风险** | 来历不明的免费节点或第三方在线订阅转换 | 仅使用可信开源客户端与官方原生订阅 |
| **钓鱼仿冒风险** | 搜索引擎广告位出现高仿域名站点 | 通过官方发布页或客户端内公告核验域名 |

## 用户自查与应急处理步骤

1. **核验信息来源**：确认访问的官网域名与客户端下载地址来自可信渠道。
2. **最小化个人敏感信息**：注册账号尽量使用独立邮箱，避免在不同平台复用同一高权限密码。
3. **应急替代方案**：若遇服务异常或突发失联，先按系统时间、订阅更新与本地网络三步排查；若确认服务商长期失联，及时切换月付备用方案并重置相关订阅密钥。`;
  }

  return `---
title: ${item.keyword} — 2027机场榜
description: ${desc}
---

# ${item.keyword}

> **核心结论**：${directAnswer}

${body}

## 常见问题 FAQ

### 1. 关于「${item.keyword}」，新手最容易忽略什么？
新手最容易忽略实际使用口径的一致性（例如流量倍率、系统时间同步、规则分流模式与月付风险控制），建议先小周期验证再做长期决定。

### 2. 如何结合 ${entitiesStr} 做进一步核验？
建议对照本站 [机场测速方法论](/airport-speed-test/) 与 [23家机场横向对比](/airport-reviews/comparison-23/) 中的客观指标清单逐项核对，不轻信无来源的截图宣传。

## 相关延伸阅读

${renderLinksBlock(links)}

---

- **关键词层级**：${item.keyword_level}（\`${item.keyword_id}\`）
- **搜索意图**：${item.search_intent}
- **最后更新日期**：${TODAY}
- **资料来源**：${item.evidence_source}
`;
}

function buildBrandPageMarkdown(brand: BrandRecord): string {
  const linesStr = brand.lineTypes.length ? brand.lineTypes.join(' / ') : '待核实';
  const protosStr = brand.protocols.length ? brand.protocols.join(' / ') : '待核实';
  const isFeaturedNote = brand.isFeatured ? '（主推品牌）' : '';
  const couponStr = brand.discountCode ?? '暂无';

  return `---
title: ${brand.name}机场评测与资料档案${isFeaturedNote} — 2027机场榜
description: ${brand.name}官方套餐起价、线路类型、支持协议、优惠码、风险提示与客观核实状态档案。
---

# ${brand.name}机场评测与资料档案${isFeaturedNote}

> **商业展示顺序**：第 ${brand.rank} 位（\`displayOrder: ${brand.displayOrder}\`，属于商业展示顺序，不代表客观实测排名）。**评测状态**：\`${brand.reviewStatus}\`。

## 品牌基础资料

| 参数项 | 当前记录 | 说明 |
| :--- | :--- | :--- |
| **品牌编号** | \`${brand.id}\` | 收录于 \`src/data/services.json\` |
| **商业展示位** | 第 ${brand.rank} 位 | ${brand.reviewType} |
| **月付起价** | ¥${brand.priceFrom} / ${brand.billingPeriod} | 以官网实际结算为准 |
| **线路类型** | ${linesStr} | 依据原始资料录入 |
| **支持协议** | ${protosStr} | 建议搭配主流现代内核使用 |
| **优惠码** | \`${couponStr}\` | 下单前核实适用周期 |
| **官网直达** | [前往 ${brand.name} 官网](${brand.referralUrl}) | 原样保留原始推广参数与大小写 |

## 实测证据与风险披露

- **实测证据**：${brand.testEvidence}
- **风险状态**：${brand.riskStatus}
- **商业推广披露**：本页包含商业推广链接（\`sponsored: ${brand.sponsored}\`），推广展示顺序与客观评测分离，不编造任何节点数量、延迟或速度数据。

## 常见问题 FAQ

### 1. ${brand.name} 的排名顺序代表实测成绩吗？
不代表。本站第 1–23 位的展示顺序为固定商业展示顺序，客观实测数据需等待真实测试证据补充后单独披露。

### 2. 如何横向对比 ${brand.name} 与其他品牌？
请前往 [23家机场横向对比](/airport-reviews/comparison-23/) 或返回 [机场推荐核心枢纽](/airport-recommendation/)。

---

- **最后更新日期**：${brand.lastVerified}
- **资料来源**：${brand.source}
`;
}

function main(): void {
  const kwData: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));
  const brandsData: BrandsFile = JSON.parse(fs.readFileSync(BRANDS_PATH, 'utf-8'));

  // Select targets to generate:
  // - All 10 L1 pages (if not already rich or overwrite L1/L2/L3 cleanly)
  // - Verified L2 pages (30+ key L2 pages across all clusters)
  // - 75+ L3 pages (exceeding the 60+ high-quality article target)
  let generatedCount = 0;

  for (const item of kwData.keywords) {
    // Preserve hand-enriched core hub page
    if (item.target_url === '/airport-recommendation/') {
      generatedCount++;
      continue;
    }
    if (!shouldGenerateItem(item)) continue;

    const outPath = urlToDocPath(item.target_url);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const md = buildPageMarkdown(item, kwData.keywords);
    fs.writeFileSync(outPath, md, 'utf-8');
    generatedCount++;
  }

  // Generate all 23 brand profile pages from src/data/services.json
  let brandPageCount = 0;
  for (const brand of brandsData.services) {
    const outPath = urlToDocPath(`/airport-reviews/${brand.slug}/`);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, buildBrandPageMarkdown(brand), 'utf-8');
    brandPageCount++;
  }

  console.log(`[content-generator] Generated ${generatedCount} keyword pages and ${brandPageCount} brand pages.`);
  syncContentStatuses();
}

main();
