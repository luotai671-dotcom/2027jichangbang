import fs from 'node:fs';
import path from 'node:path';
import { generateAllFromKeywordMap, type KeywordMapFile, type KeywordRecord } from './generate-dashboard.js';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');
const BRAND_KW_PATH = path.join(ROOT, 'docs', 'seo', 'brand-keyword-map.json');
const BRAND_CSV_PATH = path.join(ROOT, 'docs', 'seo', 'brand-content-map.csv');
const TODAY = '2026-12-10';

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

export function countChineseBodyChars(filePath: string): number {
  if (!fs.existsSync(filePath)) return 0;
  let content = fs.readFileSync(filePath, 'utf-8');
  content = content
    .replace(/^---[\s\S]*?---\n/, '') // strip frontmatter
    .replace(/```[\s\S]*?```/g, '') // strip code blocks
    .replace(/<[^>]+>/g, '') // strip HTML/Vue tags
    .replace(/^\|.*\|$/gm, '') // strip markdown table rows
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // keep link anchor text only
    .replace(/^#+\s*/gm, '');
  const matches = content.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

export function syncBrandKeywordsAndCsv(): void {
  const servicesFile = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const services = servicesFile.services as ServiceItem[];

  // Update reviewType in services.json to 资料型评测 if not already real test
  for (const s of services) {
    if (s.reviewType !== '真实实测') {
      s.reviewType = '资料型评测';
    }
  }
  fs.writeFileSync(SERVICES_PATH, JSON.stringify(servicesFile, null, 2) + '\n', 'utf-8');

  const kwData: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));

  const brandMapEntries = services.map((s) => {
    const targetUrl = `/airport-reviews/${s.slug}/`;
    const reviewFilePath = path.join(ROOT, 'src', 'content', 'reviews', `${s.slug}.md`);
    const charCount = countChineseBodyChars(reviewFilePath);
    const hasEnoughChars = charCount >= 2000;

    const primaryKeyword = `${s.name}机场评测`;
    const brandKeywords = {
      primary: `${s.name}机场`,
      secondary: [
        `${s.name}机场评测`,
        `${s.name}机场价格`,
        `${s.name}机场优惠码`,
        `${s.name}机场线路`,
        `${s.name}机场套餐`,
        `${s.name}机场优缺点`
      ],
      longTail: [
        `${s.name}机场怎么样？值不值得买？`,
        `${s.name}机场${s.priceFrom}元月付套餐适合什么人？`,
        `${s.name}机场如何配合VLESS客户端使用？`
      ]
    };

    // Ensure brand review entry exists in keyword-map.json
    const existing = kwData.keywords.find((k) => k.target_url === targetUrl);
    const desiredStatus = hasEnoughChars ? '待人工审核' : '待撰写';
    if (existing) {
      existing.keyword = primaryKeyword;
      existing.secondary_keywords = [...brandKeywords.secondary, ...brandKeywords.longTail];
      existing.content_status = desiredStatus;
      existing.research_status = '已完成关键词分析';
      existing.evidence_source = 'src/data/services.json（资料型评测）';
      existing.last_updated = TODAY;
    } else {
      const nextNum = kwData.keywords.filter((k) => k.keyword_level === '二级').length + 1;
      const record: KeywordRecord = {
        keyword_id: `KW-L2-${String(nextNum).padStart(3, '0')}`,
        keyword: primaryKeyword,
        secondary_keywords: [...brandKeywords.secondary, ...brandKeywords.longTail],
        keyword_level: '二级',
        parent_keyword: '机场评测',
        search_intent: '商业调查型',
        target_url: targetUrl,
        content_type: '资料型品牌评测页',
        priority: s.isFeatured ? 'P1' : 'P2',
        related_entities: [s.name, ...s.lineTypes, ...s.protocols],
        conversion_goal: `展示${s.name}资料型评测与合规商业直达入口`,
        search_volume: '未知',
        keyword_difficulty: '未知',
        content_status: desiredStatus,
        research_status: '已完成关键词分析',
        publication_status: '未发布',
        index_status: '未提交',
        evidence_source: 'src/data/services.json（资料型评测）',
        last_researched: TODAY,
        last_updated: TODAY
      };
      kwData.keywords.push(record);
    }

    return {
      brand_id: s.id,
      name: s.name,
      rank: s.rank,
      displayOrder: s.displayOrder,
      target_url: targetUrl,
      primary_keyword: brandKeywords.primary,
      review_keyword: primaryKeyword,
      secondary_keywords: brandKeywords.secondary,
      long_tail_keywords: brandKeywords.longTail,
      search_intent: '商业调查型',
      priority: s.isFeatured ? 'P1' : 'P2',
      article_chars: charCount,
      review_type: s.reviewType,
      evidence_status: '无实测证据（待核实）',
      content_status: desiredStatus,
      review_status: hasEnoughChars ? '待人工审核' : '待补充字数',
      publication_status: '未发布',
      submission_status: '未提交',
      index_status: '未收录',
      last_updated: TODAY
    };
  });

  // Write brand-keyword-map.json
  fs.writeFileSync(
    BRAND_KW_PATH,
    JSON.stringify(
      {
        schema_version: '1.0.0',
        source_data: 'src/data/services.json',
        total_brands: brandMapEntries.length,
        last_updated: TODAY,
        brands: brandMapEntries
      },
      null,
      2
    ) + '\n',
    'utf-8'
  );

  // Write brand-content-map.csv
  const csvHeaders = [
    '品牌名称',
    '固定排名',
    '品牌关键词',
    '目标URL',
    '文章字数',
    '评测类型',
    '证据状态',
    '内容状态',
    '审核状态',
    '发布状态',
    '搜索提交状态',
    '收录状态',
    '更新时间'
  ];
  const csvLines = [
    csvHeaders.join(','),
    ...brandMapEntries.map((b) =>
      [
        b.name,
        b.rank,
        b.review_keyword,
        b.target_url,
        b.article_chars,
        b.review_type,
        b.evidence_status,
        b.content_status,
        b.review_status,
        b.publication_status,
        b.submission_status,
        b.index_status,
        b.last_updated
      ].join(',')
    )
  ];
  fs.writeFileSync(BRAND_CSV_PATH, '\uFEFF' + csvLines.join('\n') + '\n', 'utf-8');

  kwData.last_synced = TODAY;
  fs.writeFileSync(KEYWORD_MAP_PATH, JSON.stringify(kwData, null, 2) + '\n', 'utf-8');
  generateAllFromKeywordMap();
  console.log(`[sync-brand-keywords] Synced ${brandMapEntries.length} brands to brand-keyword-map.json, brand-content-map.csv, and keyword-map.json.`);
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename ?? '');
if (isDirect) {
  syncBrandKeywordsAndCsv();
}
