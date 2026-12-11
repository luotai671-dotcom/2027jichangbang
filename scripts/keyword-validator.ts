import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile } from './generate-dashboard.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');

export function urlToDocPath(targetUrl: string): string {
  const clean = targetUrl.replace(/^\/+/, '').replace(/\/+$/, '');
  return clean ? path.join(ROOT, 'docs', clean, 'index.md') : path.join(ROOT, 'docs', 'index.md');
}

export function runKeywordAudit(): { ok: boolean; total: number; missingPages: number } {
  const data: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));
  const urlMap = new Map<string, string[]>();
  const kwMap = new Map<string, string[]>();

  let unresearched = 0;
  let missingUrl = 0;
  let missingPages = 0;

  for (const item of data.keywords) {
    if (item.research_status.includes('待')) unresearched++;
    if (!item.target_url || !item.target_url.startsWith('/')) missingUrl++;

    const uKey = item.target_url.trim().toLowerCase();
    urlMap.set(uKey, [...(urlMap.get(uKey) ?? []), item.keyword_id]);

    const kKey = item.keyword.trim().toLowerCase();
    kwMap.set(kKey, [...(kwMap.get(kKey) ?? []), item.keyword_id]);

    if (!fs.existsSync(urlToDocPath(item.target_url))) {
      missingPages++;
    }
  }

  const urlConflicts = [...urlMap.entries()].filter(([, ids]) => ids.length > 1);
  const dupKeywords = [...kwMap.entries()].filter(([, ids]) => ids.length > 1);

  console.log(`[keyword-validator] Total: ${data.keywords.length} | Unresearched: ${unresearched} | Missing URL: ${missingUrl} | Unwritten pages: ${missingPages}`);
  console.log(`[keyword-validator] URL conflicts: ${urlConflicts.length} | Duplicate keywords: ${dupKeywords.length}`);

  if (urlConflicts.length > 0 || missingUrl > 0) {
    for (const [u, ids] of urlConflicts) {
      console.error(`❌ URL Conflict on ${u}: ${ids.join(', ')}`);
    }
    return { ok: false, total: data.keywords.length, missingPages };
  }

  return { ok: true, total: data.keywords.length, missingPages };
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename ?? '');
if (isDirect) {
  const res = runKeywordAudit();
  if (!res.ok) process.exit(1);
}
