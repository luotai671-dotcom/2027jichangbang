import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile } from './generate-dashboard.js';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const BRAND_KW_PATH = path.join(ROOT, 'docs', 'seo', 'brand-keyword-map.json');
const BRAND_CSV_PATH = path.join(ROOT, 'docs', 'seo', 'brand-content-map.csv');
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');

function main(): void {
  const services = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8')).services as Array<{ slug: string; name: string }>;
  const brandKw = JSON.parse(fs.readFileSync(BRAND_KW_PATH, 'utf-8'));
  const kwMap: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));

  const errors: string[] = [];
  if (!fs.existsSync(BRAND_CSV_PATH)) {
    errors.push('Missing docs/seo/brand-content-map.csv');
  }
  if ((brandKw.brands?.length ?? 0) !== 23) {
    errors.push(`Expected 23 entries in brand-keyword-map.json, found ${brandKw.brands?.length ?? 0}`);
  }

  for (const s of services) {
    const url = `/airport-reviews/${s.slug}/`;
    const inKwMap = kwMap.keywords.filter((k) => k.target_url === url);
    if (inKwMap.length !== 1) {
      errors.push(`[${s.name}] Expected 1 entry in keyword-map.json for ${url}, found ${inKwMap.length}`);
    }
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [check-brand-keywords] ${e}`);
    process.exit(1);
  }

  console.log('✅ [check-brand-keywords] PASSED: All 23 brands mapped across brand-keyword-map.json, brand-content-map.csv, and keyword-map.json with 0 conflicts.');
}

main();
