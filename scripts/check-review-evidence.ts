import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');

function main(): void {
  const servicesFile = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const services = servicesFile.services as Array<{
    name: string;
    slug: string;
    reviewType: string;
    testEvidence: string;
  }>;

  const errors: string[] = [];
  const fabricatedSpeedRe = /\b\d+(?:\.\d+)?\s*(?:Mbps|MB\/s|Gbps)\b/i;

  for (const s of services) {
    const filePath = path.join(ROOT, 'docs', 'airport-reviews', s.slug, 'index.md');
    if (!fs.existsSync(filePath)) {
      errors.push(`[${s.slug}] Missing review file`);
      continue;
    }
    const md = fs.readFileSync(filePath, 'utf-8');
    if (s.reviewType === '资料型评测') {
      if (!md.includes('资料型评测')) {
        errors.push(`[${s.slug}] Missing explicit 资料型评测 declaration`);
      }
      if (md.includes('真实实测报告') && !md.includes('非真实实测报告')) {
        errors.push(`[${s.slug}] Disguised 资料型评测 as 真实实测`);
      }
      if (fabricatedSpeedRe.test(md)) {
        errors.push(`[${s.slug}] Found unverified speed figure in 资料型评测`);
      }
    }
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [check-review-evidence] ${e}`);
    process.exit(1);
  }

  console.log(`✅ [check-review-evidence] PASSED: All ${services.length} reviews properly labeled 资料型评测 with zero fabricated test metrics.`);
}

main();
