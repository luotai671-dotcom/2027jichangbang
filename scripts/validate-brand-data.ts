import fs from 'node:fs';
import path from 'node:path';

const SERVICES_PATH = path.join(process.cwd(), 'src', 'data', 'services.json');

const REQUIRED_FIELDS = [
  'id',
  'name',
  'slug',
  'rank',
  'displayOrder',
  'referralUrl',
  'priceFrom',
  'billingPeriod',
  'lineTypes',
  'protocols',
  'sponsored',
  'source',
  'lastVerified',
  'reviewType',
  'reviewStatus',
  'testEvidence',
  'riskStatus'
] as const;

function main(): void {
  const data = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const services = data.services as Record<string, unknown>[];

  const errors: string[] = [];
  if (!Array.isArray(services) || services.length !== 23) {
    errors.push(`Expected 23 brands in src/data/services.json, found ${services?.length ?? 0}`);
  }

  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const s of services ?? []) {
    for (const field of REQUIRED_FIELDS) {
      if (s[field] === undefined || s[field] === '') {
        errors.push(`[${s.id ?? 'UNKNOWN'}] Missing required field: ${field}`);
      }
    }
    if (!('discountCode' in s)) {
      errors.push(`[${s.id ?? 'UNKNOWN'}] Missing discountCode property (may be null)`);
    }
    if (typeof s.priceFrom !== 'number' || s.priceFrom <= 0) {
      errors.push(`[${s.id}] Invalid priceFrom: ${s.priceFrom}`);
    }
    if (seenIds.has(String(s.id))) errors.push(`Duplicate id: ${s.id}`);
    seenIds.add(String(s.id));

    if (seenSlugs.has(String(s.slug))) errors.push(`Duplicate slug: ${s.slug}`);
    seenSlugs.add(String(s.slug));
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [validate-brand-data] ${e}`);
    process.exit(1);
  }

  console.log(`✅ [validate-brand-data] PASSED: ${services.length} brands, all required metadata and pricing fields valid.`);
}

main();
