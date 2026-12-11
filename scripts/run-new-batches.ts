import fs from 'node:fs';
import path from 'node:path';
import { saveArticleBatch, type ArticleSpec } from './lib/article-builder.js';
import { BATCH_NEW_A } from './batches/batch_new_a.js';
import { BATCH_NEW_B } from './batches/batch_new_b.js';
import { BATCH_NEW_C } from './batches/batch_new_c.js';

function runBatch(name: string, specs: ArticleSpec[]): Map<string, number> {
  const res = saveArticleBatch(specs);
  const min = Math.min(...res.map((r) => r.chars));
  const max = Math.max(...res.map((r) => r.chars));
  console.log(`[${name}] Saved ${res.length} articles (min: ${min}, max: ${max} Chinese chars)`);
  const short = res.filter((r) => r.chars < 1500);
  if (short.length > 0) {
    for (const s of short) {
      console.error(`❌ [${name}] ${s.id} (${s.url}) only has ${s.chars} chars (missing ${1500 - s.chars})`);
    }
    process.exit(1);
  }
  return new Map(res.map((r) => [r.id, r.chars]));
}

const mapA = runBatch('Batch A (9 articles)', BATCH_NEW_A);
const mapB = runBatch('Batch B (9 articles)', BATCH_NEW_B);
const mapC = runBatch('Batch C (8 articles)', BATCH_NEW_C);
const allCounts = new Map([...mapA, ...mapB, ...mapC]);

const ROOT = process.cwd();
const ARTICLES_PATH = path.join(ROOT, 'src', 'data', 'articles.json');
const existingFile = JSON.parse(fs.readFileSync(ARTICLES_PATH, 'utf-8'));
const existingArticles = (existingFile.articles as Array<{ id: string }>).filter(
  (a) => !allCounts.has(a.id)
);

const newRecords = [...BATCH_NEW_A, ...BATCH_NEW_B, ...BATCH_NEW_C].map((spec) => ({
  id: spec.id,
  title: spec.title,
  slug: spec.slug,
  url: spec.url,
  primaryKeyword: spec.primaryKeyword,
  secondaryKeywords: spec.secondaryKeywords,
  tertiaryKeywords: spec.tertiaryKeywords,
  sectionId: spec.sectionId,
  category: spec.category,
  searchIntent: spec.searchIntent,
  description: spec.description,
  summary: spec.summary,
  readingTime: spec.readingTime ?? '5 分钟',
  publishDate: '2026-12-10',
  updatedDate: '2026-12-10',
  author: '2027机场榜编辑部',
  wordCount: allCounts.get(spec.id) ?? 1500,
  status: '待人工审核',
  sources: spec.sources,
  relatedArticles: spec.relatedUrls.map((r) => r.url)
}));

const merged = [...existingArticles, ...newRecords];
fs.writeFileSync(
  ARTICLES_PATH,
  JSON.stringify(
    {
      schema_version: '1.0.0',
      total_articles: merged.length,
      last_updated: '2026-12-10',
      articles: merged
    },
    null,
    2
  ) + '\n',
  'utf-8'
);
console.log(`[run-new-batches] Merged ${existingArticles.length} existing + ${newRecords.length} new = ${merged.length} total articles in src/data/articles.json.`);
