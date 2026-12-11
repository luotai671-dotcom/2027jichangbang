import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile } from './generate-dashboard.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');
const TRACKER_PATH = path.join(ROOT, 'docs', 'seo', 'ranking-tracker.json');

function main(): void {
  const kwMap: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));

  const tracked = kwMap.keywords.map((k) => ({
    keyword_id: k.keyword_id,
    keyword: k.keyword,
    keyword_level: k.keyword_level,
    target_url: k.target_url,
    impressions: '待接入',
    clicks: '待接入',
    ctr: '待接入',
    average_position: '待接入',
    index_status: k.index_status,
    crawl_status: '待接入',
    last_updated: '2026-12-10'
  }));

  fs.writeFileSync(
    TRACKER_PATH,
    JSON.stringify(
      {
        schema_version: '1.0.0',
        project: '2027机场榜',
        data_status: '待接入',
        note: '涵盖全站一级、二级、三级及23家品牌关键词（共' + tracked.length + '条）。正式域名确定并接入 Google Search Console 与 Bing Webmaster Tools 后导入真实数据，严禁模拟曝光、点击、排名与收录。',
        total_tracked: tracked.length,
        tracked_keywords: tracked
      },
      null,
      2
    ) + '\n',
    'utf-8'
  );
  console.log(`[sync-ranking-tracker] Synced ${tracked.length} keywords to docs/seo/ranking-tracker.json (status: 待接入).`);
}

main();
