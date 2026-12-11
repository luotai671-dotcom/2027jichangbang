import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile } from './generate-dashboard.js';
import { urlToDocPath } from './keyword-validator.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');

export function checkInternalLinks(): { totalPages: number; orphanUrls: string[] } {
  const data: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));
  const existingUrls = new Set<string>();
  const inboundCount = new Map<string, number>();

  for (const item of data.keywords) {
    if (fs.existsSync(urlToDocPath(item.target_url))) {
      existingUrls.add(item.target_url);
      inboundCount.set(item.target_url, 0);
    }
  }

  // Scan homepage + all existing pages for outbound links
  const filesToScan = [path.join(ROOT, 'docs', 'index.md'), ...[...existingUrls].map(urlToDocPath)];

  for (const filePath of filesToScan) {
    if (!fs.existsSync(filePath)) continue;
    const text = fs.readFileSync(filePath, 'utf-8');
    const matches = text.matchAll(/\]\((\/[^)#\s]+)\)/g);
    for (const m of matches) {
      let target = m[1];
      if (!target.endsWith('/')) target += '/';
      if (inboundCount.has(target)) {
        inboundCount.set(target, (inboundCount.get(target) ?? 0) + 1);
      }
    }
  }

  const orphanUrls = [...inboundCount.entries()]
    .filter(([, count]) => count === 0)
    .map(([url]) => url);

  console.log(`[internal-link-generator] Existing mapped pages: ${existingUrls.size} | Orphan pages (0 inbound links): ${orphanUrls.length}`);
  if (orphanUrls.length > 0) {
    console.warn(`⚠️  Orphan URLs: ${orphanUrls.slice(0, 10).join(', ')}${orphanUrls.length > 10 ? ' ...' : ''}`);
  }
  return { totalPages: existingUrls.size, orphanUrls };
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename ?? '');
if (isDirect) {
  checkInternalLinks();
}
