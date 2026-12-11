import fs from 'node:fs';
import path from 'node:path';
import { saveArticleBatch, type ArticleSpec } from './lib/article-builder.js';
import { BATCH_1_ARTICLES } from './batches/batch1.js';
import { BATCH_2_ARTICLES } from './batches/batch2.js';
import { BATCH_3_ARTICLES } from './batches/batch3.js';
import { BATCH_4_ARTICLES } from './batches/batch4.js';
import { BATCH_5_ARTICLES } from './batches/batch5.js';

const ROOT = process.cwd();
const ARTICLES_JSON_PATH = path.join(ROOT, 'src', 'data', 'articles.json');
const SECTIONS_JSON_PATH = path.join(ROOT, 'src', 'data', 'homepage-sections.json');
const MIN_CHARS = 1500;

function runBatch(name: string, specs: ArticleSpec[]): void {
  const res = saveArticleBatch(specs);
  const short = res.filter((r) => r.chars < MIN_CHARS);
  const minC = Math.min(...res.map((r) => r.chars));
  const maxC = Math.max(...res.map((r) => r.chars));
  console.log(`[${name}] Saved ${res.length} articles (min: ${minC}, max: ${maxC} Chinese chars)`);
  if (short.length > 0) {
    for (const s of short) {
      console.error(`❌ [${name}] ${s.id} (${s.url}) only has ${s.chars} chars (missing ${MIN_CHARS - s.chars})`);
    }
    process.exit(1);
  }
}

function main(): void {
  runBatch('Batch 1 (Sections 01-04)', BATCH_1_ARTICLES);
  runBatch('Batch 2 (Sections 05-08)', BATCH_2_ARTICLES);
  runBatch('Batch 3 (Sections 09-12)', BATCH_3_ARTICLES);
  runBatch('Batch 4 (Sections 13-16)', BATCH_4_ARTICLES);
  runBatch('Batch 5 (Sections 17-20)', BATCH_5_ARTICLES);

  const allSpecs = [
    ...BATCH_1_ARTICLES,
    ...BATCH_2_ARTICLES,
    ...BATCH_3_ARTICLES,
    ...BATCH_4_ARTICLES,
    ...BATCH_5_ARTICLES
  ];

  // Re-read generated counts for articles.json
  const articlesMeta = allSpecs.map((spec) => {
    const res = saveArticleBatch([spec])[0];
    return {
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
      publishDate: '2026-12-10',
      updatedDate: '2026-12-10',
      author: '2027机场榜编辑部',
      wordCount: res.chars,
      status: '待人工审核',
      sources: spec.sources,
      relatedArticles: spec.relatedUrls.map((u) => u.url)
    };
  });

  fs.writeFileSync(
    ARTICLES_JSON_PATH,
    JSON.stringify(
      {
        schema_version: '1.0.0',
        total_articles: articlesMeta.length,
        last_updated: '2026-12-10',
        articles: articlesMeta
      },
      null,
      2
    ) + '\n',
    'utf-8'
  );

  // Sync homepage-sections.json by articleIds & items
  const sectionsFile = JSON.parse(fs.readFileSync(SECTIONS_JSON_PATH, 'utf-8'));
  for (const sec of sectionsFile.sections) {
    const secArticles = articlesMeta.filter((a) => a.sectionId === sec.id);
    sec.articleIds = secArticles.map((a) => a.id);
    sec.items = secArticles.map((a) => ({
      articleId: a.id,
      title: a.title,
      summary: a.summary,
      url: a.url,
      tag: a.primaryKeyword,
      status: a.status,
      publishDate: a.publishDate,
      updatedDate: a.updatedDate
    }));
  }
  fs.writeFileSync(SECTIONS_JSON_PATH, JSON.stringify(sectionsFile, null, 2) + '\n', 'utf-8');
  console.log(`[generate-60-articles] Synced ${articlesMeta.length} articles to src/data/articles.json and src/data/homepage-sections.json.`);
}

main();
