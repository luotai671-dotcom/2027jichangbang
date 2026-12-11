import fs from 'node:fs';
import path from 'node:path';
import { generateAllFromKeywordMap, type KeywordMapFile } from './generate-dashboard.js';
import { urlToDocPath } from './keyword-validator.js';
import { auditSinglePage } from './content-quality-check.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');
const TODAY = new Date().toISOString().slice(0, 10);

export function syncContentStatuses(): void {
  const data: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));

  let pendingReview = 0;
  let generated = 0;
  let pendingWrite = 0;
  let pendingResearch = 0;

  for (const item of data.keywords) {
    const filePath = urlToDocPath(item.target_url);
    if (!fs.existsSync(filePath)) {
      if (item.research_status.includes('待')) {
        item.content_status = '待研究';
        pendingResearch++;
      } else {
        item.content_status = '待撰写';
        pendingWrite++;
      }
      continue;
    }

    // Do not overwrite already published / indexed statuses
    if (['已发布', '已提交搜索引擎', '已收录', '待更新'].includes(item.content_status)) {
      continue;
    }

    const audit = auditSinglePage(filePath, item.keyword);
    if (item.research_status.includes('待')) {
      // Page exists as placeholder/skeleton awaiting brand source verification
      item.content_status = '待研究';
      pendingResearch++;
    } else if (audit.score >= 70) {
      item.content_status = '待人工审核';
      pendingReview++;
    } else {
      item.content_status = '已生成内容';
      generated++;
    }
    item.last_updated = TODAY;
  }

  data.last_synced = TODAY;
  fs.writeFileSync(KEYWORD_MAP_PATH, JSON.stringify(data, null, 2) + '\n', 'utf-8');
  generateAllFromKeywordMap();
  console.log(
    `[content-status-sync] Synced statuses -> 待人工审核:${pendingReview}, 已生成内容:${generated}, 待撰写:${pendingWrite}, 待研究:${pendingResearch}`
  );
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename ?? '');
if (isDirect) {
  syncContentStatuses();
}
