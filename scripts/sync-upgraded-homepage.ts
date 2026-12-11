import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTICLES_PATH = path.join(ROOT, 'src', 'data', 'articles.json');
const SECTIONS_PATH = path.join(ROOT, 'src', 'data', 'homepage-sections.json');

interface ArticleMeta {
  id: string;
  title: string;
  url: string;
  primaryKeyword: string;
  summary: string;
  publishDate: string;
  updatedDate: string;
  status: string;
  readingTime?: string;
}

interface SectionConfig {
  id: string;
  order: number;
  title: string;
  description: string;
  targetKeyword: string;
  sectionUrl: string;
  articleIds: string[];
}

const UPGRADED_SECTIONS: SectionConfig[] = [
  {
    id: 'section-01',
    order: 1,
    title: '2027机场推荐综合指南',
    description: '围绕第一核心词「机场推荐」，建立全局选型决策树、四维筛选标准与主备容灾组合方案。',
    targetKeyword: '机场推荐',
    sectionUrl: '/airport-recommendation/',
    articleIds: ['art-01-01', 'art-new-01', 'art-new-02']
  },
  {
    id: 'section-02',
    order: 2,
    title: '机场品牌排行榜与选择参考',
    description: '拆解 1–23 家固定商业展示顺序的阅读方法、横向比较维度与常见榜单反常识。',
    targetKeyword: '机场排行榜',
    sectionUrl: '/airport-ranking/',
    articleIds: ['art-03-01', 'art-03-03', 'art-new-03']
  },
  {
    id: 'section-03',
    order: 3,
    title: '高性价比机场推荐',
    description: '聚焦 10–18 元均衡价位段的单位流量成本、1x 倍率占比与稳定性平衡。',
    targetKeyword: '高性价比机场推荐',
    sectionUrl: '/airport-recommendation/value-criteria/',
    articleIds: ['art-02-03', 'art-04-03', 'art-new-04']
  },
  {
    id: 'section-04',
    order: 4,
    title: '便宜机场与低预算选购',
    description: '面向学生与轻量检索用户，拆解 8–10 元入门月付机场的适用边界与防踩坑要点。',
    targetKeyword: '便宜机场推荐',
    sectionUrl: '/airport-ranking/budget/',
    articleIds: ['art-01-03', 'art-02-01', 'art-04-01', 'art-new-05']
  },
  {
    id: 'section-05',
    order: 5,
    title: 'IEPL与IPLC专线机场研究',
    description: '解析 IEPL 与 IPLC 国际跨境专线原理、封装层级、扩容成本与 23 家品牌线路分布。',
    targetKeyword: 'IEPL与IPLC专线',
    sectionUrl: '/airport-network/',
    articleIds: ['art-09-01', 'art-09-02', 'art-09-03', 'art-03-02']
  },
  {
    id: 'section-06',
    order: 6,
    title: '稳定性与晚高峰使用分析',
    description: '分析 20:00–23:00 晚高峰国际出口拥塞规律、三网互联差异与连续稳定性验证方法。',
    targetKeyword: '机场稳定性',
    sectionUrl: '/airport-speed-test/peak-hour-stability-method/',
    articleIds: ['art-12-02', 'art-12-03', 'art-new-06']
  },
  {
    id: 'section-07',
    order: 7,
    title: '新手机场选择与入门指南',
    description: '帮助零基础新手理解机场订阅概念、完成购前本地核查并顺利度过第一天配置。',
    targetKeyword: '新手机场推荐',
    sectionUrl: '/airport-recommendation/beginner-first-day-checklist/',
    articleIds: ['art-01-02', 'art-new-07', 'art-new-08']
  },
  {
    id: 'section-08',
    order: 8,
    title: '月付机场与长期套餐对比',
    description: '对比单月试水风控、年付沉没隐患与优惠券折后真实现金流支出。',
    targetKeyword: '月付机场推荐',
    sectionUrl: '/airport-pricing/',
    articleIds: ['art-04-02', 'art-07-01', 'art-07-02', 'art-08-03']
  },
  {
    id: 'section-09',
    order: 9,
    title: '大流量机场选择指南',
    description: '面向 4K 影音、模型下载与多端共享家庭的高流量套餐选型、按量包与倍率管理。',
    targetKeyword: '大流量机场推荐',
    sectionUrl: '/airport-pricing/high-bandwidth-guide/',
    articleIds: ['art-07-03', 'art-16-01', 'art-new-09']
  },
  {
    id: 'section-10',
    order: 10,
    title: 'ChatGPT与Claude专用网络环境',
    description: '聚焦 AI 对话工具与编程 CLI 对落地地区合规、IP 纯净度及防降智隔离的真实要求。',
    targetKeyword: 'ChatGPT机场推荐',
    sectionUrl: '/ai-network/',
    articleIds: ['art-new-10', 'art-new-11', 'art-new-12']
  },
  {
    id: 'section-11',
    order: 11,
    title: 'Netflix与流媒体使用场景',
    description: '拆解原生 IP 与 DNS 解锁差异、4K 观影单线程带宽测算及 Apple TV 大屏接入方案。',
    targetKeyword: '流媒体解锁机场',
    sectionUrl: '/streaming-guide/',
    articleIds: ['art-new-13', 'art-new-14', 'art-new-15']
  },
  {
    id: 'section-12',
    order: 12,
    title: '跨境电商与海外业务网络',
    description: '界定共享机场与店铺防关联独享 IP 边界，覆盖海外 SaaS 视频会议与创作者上传需求。',
    targetKeyword: '跨境电商网络环境',
    sectionUrl: '/business-network/',
    articleIds: ['art-new-16', 'art-new-17', 'art-new-18']
  },
  {
    id: 'section-13',
    order: 13,
    title: 'Clash客户端机场使用指南',
    description: '覆盖 Clash Verge Rev 与 Mihomo 内核的订阅导入、Rule 规则覆写与 TUN 模式。',
    targetKeyword: 'Clash教程',
    sectionUrl: '/airport-tutorials/clash-verge-subscription/',
    articleIds: ['art-13-01', 'art-13-02', 'art-new-19']
  },
  {
    id: 'section-14',
    order: 14,
    title: 'Shadowrocket机场使用指南',
    description: '专注 iOS 小火箭（Shadowrocket）外区账号防锁机规范、订阅导入与配置分流设置。',
    targetKeyword: 'Shadowrocket教程',
    sectionUrl: '/airport-tutorials/shadowrocket-add-subscription/',
    articleIds: ['art-new-20', 'art-new-21', 'art-new-22']
  },
  {
    id: 'section-15',
    order: 15,
    title: 'Windows与Android客户端配置',
    description: '覆盖 Windows v2rayN、Android Clash Meta / v2rayNG 及全平台 sing-box 配置与保活。',
    targetKeyword: 'Android机场客户端',
    sectionUrl: '/airport-tutorials/',
    articleIds: ['art-14-01', 'art-14-03', 'art-13-03', 'art-new-23']
  },
  {
    id: 'section-16',
    order: 16,
    title: '机场线路类型与技术原理',
    description: '系统科普加密代理工作流、国内入口与海外落地分工、BGP 中转与原生 IP 技术概念。',
    targetKeyword: '机场线路',
    sectionUrl: '/airport-knowledge/',
    articleIds: ['art-15-01', 'art-15-02', 'art-16-02', 'art-16-03']
  },
  {
    id: 'section-17',
    order: 17,
    title: '节点速度、延迟与丢包知识',
    description: '建立单线程科学测速规范，解读 URL-Test 真连接延迟与 0% 丢包率的核心意义。',
    targetKeyword: '机场测速',
    sectionUrl: '/airport-speed-test/',
    articleIds: ['art-11-01', 'art-11-02', 'art-11-03', 'art-12-01']
  },
  {
    id: 'section-18',
    order: 18,
    title: '机场连接失败与故障排查',
    description: '集中解决订阅更新 Failed to fetch、节点全部 Timeout 与关闭代理后浏览器断网修复。',
    targetKeyword: '机场订阅更新失败',
    sectionUrl: '/airport-tutorials/node-timeout-system-time-fix/',
    articleIds: ['art-new-24', 'art-new-25', 'art-new-26']
  },
  {
    id: 'section-19',
    order: 19,
    title: '机场跑路风险与订阅安全',
    description: '建立购前条款六步核查、跑路前兆识别、透明边界评估与订阅防泄露安全防线。',
    targetKeyword: '机场跑路风险',
    sectionUrl: '/airport-risk-guide/',
    articleIds: ['art-17-01', 'art-17-02', 'art-17-03', 'art-18-01']
  },
  {
    id: 'section-20',
    order: 20,
    title: '23家机场品牌深度测评与横向对比',
    description: '汇总 23 家收录品牌横向参数对比、真实实测证据规范并直连各家独立资料型测评。',
    targetKeyword: '机场评测',
    sectionUrl: '/airport-reviews/',
    articleIds: ['art-05-01', 'art-05-02', 'art-05-03', 'art-06-02', 'art-06-03']
  }
];

function main(): void {
  const articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, 'utf-8')).articles as ArticleMeta[];
  const byId = new Map<string, ArticleMeta>(articles.map((a) => [a.id, a]));

  const sections = UPGRADED_SECTIONS.map((sec) => ({
    id: sec.id,
    order: sec.order,
    title: sec.title,
    description: sec.description,
    targetKeyword: sec.targetKeyword,
    sectionUrl: sec.sectionUrl,
    items: sec.articleIds.map((id) => {
      const a = byId.get(id);
      if (!a) throw new Error(`Missing article ${id} in articles.json`);
      return {
        articleId: a.id,
        title: a.title,
        summary: a.summary,
        url: a.url,
        tag: a.primaryKeyword,
        status: a.status,
        readingTime: a.readingTime ?? '5 分钟',
        publishDate: a.publishDate,
        updatedDate: a.updatedDate
      };
    })
  }));

  fs.writeFileSync(
    SECTIONS_PATH,
    JSON.stringify(
      {
        schema_version: '2.0.0',
        total_sections: sections.length,
        sections
      },
      null,
      2
    ) + '\n',
    'utf-8'
  );
  console.log(`[sync-upgraded-homepage] Updated homepage-sections.json (${sections.length} sections, ${sections.reduce((n, s) => n + s.items.length, 0)} matrix cards).`);
}

main();
