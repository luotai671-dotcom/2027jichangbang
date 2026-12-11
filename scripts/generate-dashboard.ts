import fs from 'node:fs';
import path from 'node:path';

export interface KeywordRecord {
  keyword_id: string;
  keyword: string;
  secondary_keywords?: string[];
  keyword_level: '一级' | '二级' | '三级';
  parent_keyword: string | null;
  search_intent: string;
  target_url: string;
  content_type: string;
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  related_entities: string[];
  conversion_goal: string;
  search_volume: string;
  keyword_difficulty: string;
  content_status: string;
  research_status: string;
  publication_status: string;
  index_status: string;
  evidence_source: string;
  last_researched: string;
  last_updated: string;
}

export interface KeywordMapFile {
  schema_version: string;
  project: string;
  core_keyword: string;
  last_synced: string;
  keywords: KeywordRecord[];
}

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');
const KEYWORD_CSV_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.csv');
const DASHBOARD_MD_PATH = path.join(ROOT, 'docs', 'seo', 'content-production-dashboard.md');
const DASHBOARD_CSV_PATH = path.join(ROOT, 'docs', 'seo', 'content-production-dashboard.csv');
const DASHBOARD_JSON_PATH = path.join(ROOT, 'docs', 'seo', 'content-production-dashboard.json');

function escapeCsv(value: string | string[] | null | undefined): string {
  const raw = Array.isArray(value) ? value.join(' | ') : (value ?? '');
  const str = String(raw);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function generateAllFromKeywordMap(): void {
  const raw = fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8');
  const data: KeywordMapFile = JSON.parse(raw);
  const rows = data.keywords;

  // 1. Sync docs/seo/keyword-map.csv
  const kwCsvHeaders = [
    'keyword_id',
    'keyword',
    'keyword_level',
    'parent_keyword',
    'search_intent',
    'target_url',
    'content_type',
    'priority',
    'related_entities',
    'conversion_goal',
    'search_volume',
    'keyword_difficulty',
    'content_status',
    'research_status',
    'publication_status',
    'index_status',
    'evidence_source',
    'last_researched',
    'last_updated'
  ];

  const kwCsvLines = [
    kwCsvHeaders.join(','),
    ...rows.map((r) =>
      [
        r.keyword_id,
        r.keyword,
        r.keyword_level,
        r.parent_keyword ?? '',
        r.search_intent,
        r.target_url,
        r.content_type,
        r.priority,
        r.related_entities,
        r.conversion_goal,
        r.search_volume,
        r.keyword_difficulty,
        r.content_status,
        r.research_status,
        r.publication_status,
        r.index_status,
        r.evidence_source,
        r.last_researched,
        r.last_updated
      ]
        .map(escapeCsv)
        .join(',')
    )
  ];
  fs.writeFileSync(KEYWORD_CSV_PATH, '\uFEFF' + kwCsvLines.join('\n') + '\n', 'utf-8');

  // 2. Build Dashboard Rows
  const dashboardRows = rows.map((r) => ({
    keyword_id: r.keyword_id,
    关键词: r.keyword,
    关键词层级: r.keyword_level,
    上级关键词: r.parent_keyword ?? '-',
    目标URL: r.target_url,
    搜索意图: r.search_intent,
    内容类型: r.content_type,
    关键词优先级: r.priority,
    内容状态: r.content_status,
    关键词分析状态: r.research_status,
    发布状态: r.publication_status,
    搜索引擎提交状态: r.index_status === '已提交搜索引擎' || r.index_status === '已收录' ? '已提交' : '未提交',
    收录状态: r.index_status,
    最后更新时间: r.last_updated,
    资料来源: r.evidence_source
  }));

  // Summary counts
  const l1Count = rows.filter((r) => r.keyword_level === '一级').length;
  const l2Count = rows.filter((r) => r.keyword_level === '二级').length;
  const l3Count = rows.filter((r) => r.keyword_level === '三级').length;

  const statusCounts: Record<string, number> = {};
  for (const r of rows) {
    statusCounts[r.content_status] = (statusCounts[r.content_status] ?? 0) + 1;
  }

  // 3. Write content-production-dashboard.json
  const dashboardJson = {
    generated_at: new Date().toISOString(),
    source_file: 'docs/seo/keyword-map.json',
    summary: {
      total_keywords: rows.length,
      level_1: l1Count,
      level_2: l2Count,
      level_3: l3Count,
      status_breakdown: statusCounts
    },
    items: dashboardRows
  };
  fs.writeFileSync(DASHBOARD_JSON_PATH, JSON.stringify(dashboardJson, null, 2) + '\n', 'utf-8');

  // 4. Write content-production-dashboard.csv
  const dashHeaders = [
    '关键词',
    '关键词层级',
    '上级关键词',
    '目标URL',
    '搜索意图',
    '内容类型',
    '关键词优先级',
    '内容状态',
    '关键词分析状态',
    '发布状态',
    '搜索引擎提交状态',
    '收录状态',
    '最后更新时间',
    '资料来源'
  ] as const;

  const dashCsvLines = [
    dashHeaders.join(','),
    ...dashboardRows.map((row) =>
      dashHeaders.map((h) => escapeCsv(row[h])).join(',')
    )
  ];
  fs.writeFileSync(DASHBOARD_CSV_PATH, '\uFEFF' + dashCsvLines.join('\n') + '\n', 'utf-8');

  // 5. Write content-production-dashboard.md
  const mdLines: string[] = [
    '# 2027机场榜 — 关键词内容自动生产看板',
    '',
    '> 本文件由 `scripts/generate-dashboard.ts` 根据 `docs/seo/keyword-map.json` 自动同步生成，禁止手动修改。',
    '',
    '## 概览统计',
    '',
    `- **关键词总数**：${rows.length}`,
    `- **一级核心词**：${l1Count}`,
    `- **二级分类词**：${l2Count}`,
    `- **三级长尾词**：${l3Count}`,
    `- **最后同步时间**：${new Date().toISOString().slice(0, 10)}`,
    '',
    '### 内容状态分布',
    '',
    ...Object.entries(statusCounts).map(([k, v]) => `- ${k}：${v}`),
    '',
    '## 生产明细表',
    '',
    `| ${dashHeaders.join(' | ')} |`,
    `| ${dashHeaders.map(() => '---').join(' | ')} |`,
    ...dashboardRows.map(
      (row) => `| ${dashHeaders.map((h) => String(row[h]).replace(/\|/g, '\\|')).join(' | ')} |`
    ),
    ''
  ];
  fs.writeFileSync(DASHBOARD_MD_PATH, mdLines.join('\n'), 'utf-8');

  console.log(`[generate-dashboard] Synced ${rows.length} keywords (L1:${l1Count}, L2:${l2Count}, L3:${l3Count}) to CSV, JSON, and Markdown.`);
}

// Run if executed directly
const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename ?? '');
if (isDirect) {
  generateAllFromKeywordMap();
}
