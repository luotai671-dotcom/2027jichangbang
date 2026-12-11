import fs from 'node:fs';
import path from 'node:path';
import { countPureChineseBodyChars } from './lib/article-builder.js';

const ROOT = process.cwd();
const ARTICLES_JSON = path.join(ROOT, 'src', 'data', 'articles.json');
const SECTIONS_JSON = path.join(ROOT, 'src', 'data', 'homepage-sections.json');
const MIN_CHARS = 1500;

interface ArticleRecord {
  id: string;
  title: string;
  url: string;
  sectionId: string;
  wordCount: number;
}

interface SectionRecord {
  id: string;
  title: string;
  items: Array<{ articleId?: string; url: string; title: string }>;
}

function main(): void {
  const articlesFile = JSON.parse(fs.readFileSync(ARTICLES_JSON, 'utf-8'));
  const articles = articlesFile.articles as ArticleRecord[];

  const sectionsFile = JSON.parse(fs.readFileSync(SECTIONS_JSON, 'utf-8'));
  const sections = sectionsFile.sections as SectionRecord[];

  const failures: string[] = [];
  const urlSet = new Set<string>();
  let minChars = Infinity;
  let maxChars = 0;

  for (const a of articles) {
    const filePath = path.join(ROOT, 'src', 'content', 'articles', `${a.id}.md`);
    if (!fs.existsSync(filePath)) {
      failures.push(`${a.id} (${a.url}): 缺少正文文件 ${filePath}`);
      continue;
    }
    if (urlSet.has(a.url)) {
      failures.push(`${a.id} (${a.url}): URL 重复冲突`);
    }
    urlSet.add(a.url);

    const md = fs.readFileSync(filePath, 'utf-8');
    const chars = countPureChineseBodyChars(md);
    if (chars < minChars) minChars = chars;
    if (chars > maxChars) maxChars = chars;

    if (chars < MIN_CHARS) {
      failures.push(`${a.id} (${a.url}): 仅 ${chars} 字，缺少 ${MIN_CHARS - chars} 字`);
    }
  }

  for (const sec of sections) {
    if (sec.items.length < 3 || sec.items.length > 5) {
      failures.push(`板块 ${sec.id} (${sec.title}) 文章数量为 ${sec.items.length}，要求 3-5 篇`);
    }
    for (const item of sec.items) {
      if (!urlSet.has(item.url)) {
        failures.push(`板块 ${sec.id} 卡片 URL ${item.url} 未在 articles.json 中找到`);
      }
    }
  }

  if (failures.length > 0) {
    for (const f of failures) console.error(`❌ [check-article-word-count] ${f}`);
    process.exit(1);
  }

  console.log(
    `✅ [check-article-word-count] PASSED: ${articles.length} articles (${sections.length} sections), all >= ${MIN_CHARS} pure Chinese body chars (range: ${minChars}-${maxChars}).`
  );
}

main();
