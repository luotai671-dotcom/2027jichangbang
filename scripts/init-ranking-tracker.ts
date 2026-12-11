import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile } from './generate-dashboard.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');
const TRACKER_PATH = path.join(ROOT, 'docs', 'seo', 'ranking-tracker.json');
const TODAY = '2026-12-10';

function main(): void {
  const kwData: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));

  const tracked = kwData.keywords.map((k) => ({
    keyword_id: k.keyword_id,
    keyword: k.keyword,
    keyword_level: k.keyword_level,
    target_url: k.target_url,
    priority: k.priority,
    gsc_status: '待接入',
    bing_status: '待接入',
    impressions: null,
    clicks: null,
    ctr: null,
    avg_position: null,
    index_status: k.index_status,
    index_evidence: null,
    last_updated: TODAY
  }));

  const output = {
    schema_version: '1.0.0',
    project: '2027机场榜',
    core_keyword: '机场推荐',
    domain_status: '正式域名暂未确定（SITE_URL 未配置）',
    gsc_integration: '待接入',
    bing_webmaster_integration: '待接入',
    last_updated: TODAY,
    note: '所有展示次数、点击次数、CTR 与平均排名均需通过 Google Search Console / Bing Webmaster Tools 真实数据更新，严禁编造数据。',
    total_tracked: tracked.length,
    keywords: tracked
  };

  fs.writeFileSync(TRACKER_PATH, JSON.stringify(output, null, 2) + '\n', 'utf-8');
  console.log(`[init-ranking-tracker] Initialized docs/seo/ranking-tracker.json with ${tracked.length} keywords (all marked 待接入).`);
}

main();
