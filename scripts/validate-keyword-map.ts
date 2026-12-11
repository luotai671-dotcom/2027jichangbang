import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile } from './generate-dashboard.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');

const REQUIRED_FIELDS = [
  'keyword_id',
  'keyword',
  'keyword_level',
  'search_intent',
  'target_url',
  'content_type',
  'priority',
  'related_entities',
  'conversion_goal',
  'content_status',
  'research_status',
  'publication_status',
  'index_status',
  'evidence_source',
  'last_researched',
  'last_updated'
] as const;

const ALLOWED_STATUSES = new Set([
  '待研究',
  '已完成关键词分析',
  '待撰写',
  '已生成内容',
  '待人工审核',
  '已发布',
  '已提交搜索引擎',
  '已收录',
  '待更新'
]);

const ALLOWED_INTENTS = new Set([
  '信息型',
  '商业调查型',
  '交易型',
  '导航型',
  '比较型',
  '问题解决型'
]);

function main(): void {
  const raw = fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8');
  const data: KeywordMapFile = JSON.parse(raw);

  const errors: string[] = [];
  const warnings: string[] = [];

  const seenIds = new Set<string>();
  const seenKeywords = new Map<string, string>();
  const seenUrls = new Map<string, string>();

  for (const item of data.keywords) {
    // Required fields check
    for (const field of REQUIRED_FIELDS) {
      if (item[field] === undefined || item[field] === '') {
        errors.push(`[${item.keyword_id || 'UNKNOWN'}] Missing required field: ${field}`);
      }
    }

    // ID uniqueness
    if (seenIds.has(item.keyword_id)) {
      errors.push(`Duplicate keyword_id: ${item.keyword_id}`);
    }
    seenIds.add(item.keyword_id);

    // Status & Intent validation
    if (!ALLOWED_STATUSES.has(item.content_status)) {
      errors.push(`[${item.keyword_id}] Invalid content_status: ${item.content_status}`);
    }
    if (!ALLOWED_INTENTS.has(item.search_intent)) {
      errors.push(`[${item.keyword_id}] Invalid search_intent: ${item.search_intent}`);
    }

    // Index evidence rule
    if (item.index_status === '已收录' && (!item.evidence_source || item.evidence_source.includes('待'))) {
      errors.push(`[${item.keyword_id}] Marked as 已收录 without valid evidence_source.`);
    }

    // Duplicate keyword warning
    const normalizedKw = item.keyword.trim().toLowerCase();
    if (seenKeywords.has(normalizedKw)) {
      warnings.push(`Duplicate keyword "${item.keyword}" (${item.keyword_id} vs ${seenKeywords.get(normalizedKw)})`);
    } else {
      seenKeywords.set(normalizedKw, item.keyword_id);
    }

    // URL conflict check (BLOCKS BUILD)
    const normalizedUrl = item.target_url.trim().toLowerCase();
    if (!normalizedUrl.startsWith('/')) {
      errors.push(`[${item.keyword_id}] target_url must start with '/': ${item.target_url}`);
    }
    if (seenUrls.has(normalizedUrl)) {
      errors.push(
        `URL CONFLICT: "${item.target_url}" is claimed by both ${seenUrls.get(normalizedUrl)} and ${item.keyword_id} (${item.keyword})`
      );
    } else {
      seenUrls.set(normalizedUrl, item.keyword_id);
    }
  }

  for (const w of warnings) {
    console.warn(`⚠️  [validate-keyword-map] WARNING: ${w}`);
  }

  if (errors.length > 0) {
    for (const e of errors) {
      console.error(`❌ [validate-keyword-map] ERROR: ${e}`);
    }
    console.error(`\nValidation FAILED with ${errors.length} error(s) and ${warnings.length} warning(s). Build blocked.`);
    process.exit(1);
  }

  const l1 = data.keywords.filter((k) => k.keyword_level === '一级').length;
  const l2 = data.keywords.filter((k) => k.keyword_level === '二级').length;
  const l3 = data.keywords.filter((k) => k.keyword_level === '三级').length;

  console.log(
    `✅ [validate-keyword-map] PASSED: ${data.keywords.length} keywords (L1:${l1}, L2:${l2}, L3:${l3}), ${seenUrls.size} unique URLs, 0 URL conflicts, ${warnings.length} warnings.`
  );
}

main();
