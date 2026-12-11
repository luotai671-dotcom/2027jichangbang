import fs from 'node:fs';
import path from 'node:path';
import { countChineseBodyChars } from './sync-brand-keywords.js';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const MIN_CHARS = 2000;

function main(): void {
  const servicesFile = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const services = servicesFile.services as Array<{ name: string; slug: string }>;

  const failures: string[] = [];
  for (const s of services) {
    const filePath = path.join(ROOT, 'src', 'content', 'reviews', `${s.slug}.md`);
    if (!fs.existsSync(filePath)) {
      failures.push(`${s.name} (/airport-reviews/${s.slug}/): 页面不存在`);
      continue;
    }
    const chars = countChineseBodyChars(filePath);
    if (chars < MIN_CHARS) {
      failures.push(`${s.name} (/airport-reviews/${s.slug}/): 仅 ${chars} 字，缺少 ${MIN_CHARS - chars} 字`);
    }
  }

  if (failures.length > 0) {
    for (const f of failures) console.error(`❌ [check-review-word-count] ${f}`);
    process.exit(1);
  }

  console.log(`✅ [check-review-word-count] PASSED: All ${services.length} brand reviews >= ${MIN_CHARS} pure Chinese body characters.`);
}

main();
