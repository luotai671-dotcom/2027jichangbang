import fs from 'node:fs';
import path from 'node:path';
import { generateAllFromKeywordMap, type KeywordMapFile } from './generate-dashboard.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');

const ALLOWED_STATUSES = [
  '待研究',
  '已完成关键词分析',
  '待撰写',
  '已生成内容',
  '待人工审核',
  '已发布',
  '已提交搜索引擎',
  '已收录',
  '待更新'
] as const;

function parseArgs(argv: string[]): Record<string, string | boolean> {
  const args: Record<string, string | boolean> = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    }
  }
  return args;
}

function main(): void {
  const args = parseArgs(process.argv.slice(2));
  const raw = fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8');
  const data: KeywordMapFile = JSON.parse(raw);
  const today = new Date().toISOString().slice(0, 10);

  if (args['check-stale']) {
    const maxDays = Number(args['days'] ?? 90);
    const now = Date.now();
    let staleCount = 0;
    for (const item of data.keywords) {
      if (item.publication_status === '已发布' && item.last_updated) {
        const diffDays = (now - new Date(item.last_updated).getTime()) / (1000 * 60 * 60 * 24);
        if (diffDays > maxDays) {
          item.content_status = '待更新';
          staleCount++;
        }
      }
    }
    data.last_synced = today;
    fs.writeFileSync(KEYWORD_MAP_PATH, JSON.stringify(data, null, 2) + '\n', 'utf-8');
    generateAllFromKeywordMap();
    console.log(`[update-keyword-status] Marked ${staleCount} stale items as 待更新 (>${maxDays} days).`);
    return;
  }

  const targetId = args['id'] as string | undefined;
  const targetKw = args['keyword'] as string | undefined;
  if (!targetId && !targetKw) {
    console.error('Usage: tsx scripts/update-keyword-status.ts --id KW-L1-01 --content-status 已生成内容 [--evidence "..."]');
    console.error('   or: tsx scripts/update-keyword-status.ts --check-stale [--days 90]');
    process.exit(1);
  }

  const record = data.keywords.find(
    (k) => (targetId && k.keyword_id === targetId) || (targetKw && k.keyword === targetKw)
  );
  if (!record) {
    console.error(`[update-keyword-status] Keyword not found: ${targetId ?? targetKw}`);
    process.exit(1);
  }

  const newContentStatus = args['content-status'] as string | undefined;
  if (newContentStatus) {
    if (!ALLOWED_STATUSES.includes(newContentStatus as (typeof ALLOWED_STATUSES)[number])) {
      console.error(`[update-keyword-status] Invalid status "${newContentStatus}". Allowed: ${ALLOWED_STATUSES.join(', ')}`);
      process.exit(1);
    }
    if (newContentStatus === '已收录' && !args['evidence']) {
      console.error('[update-keyword-status] ERROR: Marking status as "已收录" requires --evidence "<real index proof>".');
      process.exit(1);
    }
    record.content_status = newContentStatus;
    if (newContentStatus === '已发布') {
      record.publication_status = '已发布';
    }
    if (newContentStatus === '已提交搜索引擎') {
      record.index_status = '已提交搜索引擎';
    }
    if (newContentStatus === '已收录') {
      record.index_status = '已收录';
    }
  }

  if (typeof args['url'] === 'string') {
    record.target_url = args['url'];
  }
  if (typeof args['evidence'] === 'string') {
    record.evidence_source = args['evidence'];
  }
  if (typeof args['research-status'] === 'string') {
    record.research_status = args['research-status'];
  }

  record.last_updated = today;
  data.last_synced = today;

  fs.writeFileSync(KEYWORD_MAP_PATH, JSON.stringify(data, null, 2) + '\n', 'utf-8');
  generateAllFromKeywordMap();
  console.log(`[update-keyword-status] Updated ${record.keyword_id} (${record.keyword}).`);
}

main();
