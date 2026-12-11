import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const SUMMARIES_PATH = path.join(ROOT, 'src', 'data', 'brand-summaries.json');
const ARTICLES_PATH = path.join(ROOT, 'src', 'data', 'articles.json');

function getSentences(md: string): Set<string> {
  const stripped = md
    .replace(/^---[\s\S]*?---\n/, '')
    .replace(/^\|.*\|$/gm, '')
    .replace(/<[^>]+>/g, '');
  const parts = stripped
    .split(/[。！？\n]+/)
    .map((x) => x.trim())
    .filter((x) => x.length >= 12);
  return new Set(parts);
}

function checkPairwiseOverlap(
  docs: Array<{ name: string; sentences: Set<string> }>,
  threshold: number,
  label: string,
  errors: string[]
): { maxOverlap: number; maxPair: string } {
  let maxOverlap = 0;
  let maxPair = '';

  for (let i = 0; i < docs.length; i++) {
    for (let j = i + 1; j < docs.length; j++) {
      const a = docs[i].sentences;
      const b = docs[j].sentences;
      let shared = 0;
      for (const s of a) {
        if (b.has(s)) shared++;
      }
      const union = a.size + b.size - shared;
      const ratio = union === 0 ? 0 : shared / union;
      if (ratio > maxOverlap) {
        maxOverlap = ratio;
        maxPair = `${docs[i].name} vs ${docs[j].name}`;
      }
      if (ratio >= threshold) {
        errors.push(`[${label}] High content overlap (${(ratio * 100).toFixed(1)}%) between ${docs[i].name} and ${docs[j].name}`);
      }
    }
  }
  return { maxOverlap, maxPair };
}

function main(): void {
  const services = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8')).services as Array<{ slug: string; name: string }>;
  const summaries = JSON.parse(fs.readFileSync(SUMMARIES_PATH, 'utf-8')).summaries as Record<string, string>;
  const articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, 'utf-8')).articles as Array<{ id: string; title: string }>;

  const errors: string[] = [];

  // 1. Check 23 homepage summaries are all unique
  const seenSummaries = new Map<string, string>();
  for (const s of services) {
    const sum = (summaries[s.slug] ?? '').trim();
    if (!sum) {
      errors.push(`Missing summary for ${s.name}`);
      continue;
    }
    if (seenSummaries.has(sum)) {
      errors.push(`Duplicate summary between ${seenSummaries.get(sum)} and ${s.name}`);
    } else {
      seenSummaries.set(sum, s.name);
    }
  }

  // 2. Check 23 brand reviews overlap (< 75%)
  const reviewDocs = services.map((s) => ({
    name: s.name,
    sentences: getSentences(fs.readFileSync(path.join(ROOT, 'src', 'content', 'reviews', `${s.slug}.md`), 'utf-8'))
  }));
  const revStats = checkPairwiseOverlap(reviewDocs, 0.75, 'reviews', errors);

  // 3. Check 60 topic articles overlap (< 45%)
  const articleDocs = articles.map((a) => ({
    name: a.id,
    sentences: getSentences(fs.readFileSync(path.join(ROOT, 'src', 'content', 'articles', `${a.id}.md`), 'utf-8'))
  }));
  const artStats = checkPairwiseOverlap(articleDocs, 0.45, 'articles', errors);

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [check-duplicate-content] ${e}`);
    process.exit(1);
  }

  console.log(
    `✅ [check-duplicate-content] PASSED: 23 unique summaries, 0 cloned reviews (max Jaccard: ${(revStats.maxOverlap * 100).toFixed(1)}% on ${revStats.maxPair}), 0 cloned articles (max Jaccard: ${(artStats.maxOverlap * 100).toFixed(1)}% on ${artStats.maxPair}).`
  );
}

main();
