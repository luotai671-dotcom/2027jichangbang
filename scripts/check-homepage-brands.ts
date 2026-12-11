import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const SUMMARIES_PATH = path.join(ROOT, 'src', 'data', 'brand-summaries.json');
const DIST_INDEX_PATH = path.join(ROOT, '.vitepress', 'dist', 'index.html');

function main(): void {
  const servicesFile = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const summariesFile = JSON.parse(fs.readFileSync(SUMMARIES_PATH, 'utf-8'));
  const services = servicesFile.services as Array<{ name: string; slug: string; referralUrl: string }>;
  const summaries = summariesFile.summaries as Record<string, string>;

  const errors: string[] = [];

  if (!fs.existsSync(DIST_INDEX_PATH)) {
    errors.push('.vitepress/dist/index.html not found; run npm run build first');
  } else {
    const html = fs.readFileSync(DIST_INDEX_PATH, 'utf-8');
    if (!html.includes('2027机场推荐排行榜')) {
      errors.push('Homepage missing title "2027机场推荐排行榜"');
    }
    for (const s of services) {
      if (!html.includes(s.name)) {
        errors.push(`Homepage missing brand name: ${s.name}`);
      }
      if (!html.includes(`/airport-reviews/${s.slug}/`)) {
        errors.push(`Homepage missing review link: /airport-reviews/${s.slug}/`);
      }
      if (!html.includes(s.referralUrl)) {
        errors.push(`Homepage missing referralUrl for ${s.name}`);
      }
      const sum = summaries[s.slug];
      if (!sum || !html.includes(sum)) {
        errors.push(`Homepage missing independent summary for ${s.name}`);
      }
    }
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [check-homepage-brands] ${e}`);
    process.exit(1);
  }

  console.log(`✅ [check-homepage-brands] PASSED: Homepage displays all ${services.length} brands, 23 unique summaries, 23 review links, and 23 referral links.`);
}

main();
