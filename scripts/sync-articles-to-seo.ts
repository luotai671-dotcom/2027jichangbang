import fs from 'node:fs';
import path from 'node:path';
import { generateAllFromKeywordMap, type KeywordMapFile, type KeywordRecord } from './generate-dashboard.js';

const ROOT = process.cwd();
const ARTICLES_PATH = path.join(ROOT, 'src', 'data', 'articles.json');
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');
const TODAY = '2026-12-10';

interface ArticleMeta {
  id: string;
  title: string;
  url: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  tertiaryKeywords: string[];
  sectionId: string;
  category: string;
  searchIntent: string;
  wordCount: number;
}

function main(): void {
  const articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, 'utf-8')).articles as ArticleMeta[];
  const kwData: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));

  const byUrl = new Map<string, KeywordRecord>();
  const usedKeywords = new Set<string>();
  for (const k of kwData.keywords) {
    if (!byUrl.has(k.target_url)) byUrl.set(k.target_url, k);
    usedKeywords.add(k.keyword);
  }

  let updatedCount = 0;
  let addedCount = 0;
  let nextL3 = kwData.keywords.filter((k) => k.keyword_level === '三级').length + 1;

  for (const art of articles) {
    const existing = byUrl.get(art.url);
    if (existing) {
      existing.content_status = '待人工审核';
      existing.research_status = '已完成关键词分析';
      existing.evidence_source = `src/content/articles/${art.id}.md (${art.wordCount}字)`;
      existing.last_updated = TODAY;
      updatedCount++;
      continue;
    }

    let kw = art.primaryKeyword;
    if (usedKeywords.has(kw)) {
      const alt = art.tertiaryKeywords.find((t) => !usedKeywords.has(t));
      kw = alt ?? `${art.primaryKeyword}（${art.category}）`;
    }
    usedKeywords.add(kw);

    const record: KeywordRecord = {
      keyword_id: `KW-L3-${String(nextL3++).padStart(3, '0')}`,
      keyword: kw,
      keyword_level: '三级',
      parent_keyword: art.secondaryKeywords[0] ?? art.category,
      search_intent: art.searchIntent,
      target_url: art.url,
      content_type: '专题深度文章',
      priority: 'P2',
      related_entities: [art.category, ...art.secondaryKeywords],
      conversion_goal: '专题阅读与站内品牌决策转化',
      content_status: '待人工审核',
      research_status: '已完成关键词分析',
      publication_status: '待撰写',
      index_status: '待研究',
      evidence_source: `src/content/articles/${art.id}.md (${art.wordCount}字)`,
      last_researched: TODAY,
      last_updated: TODAY,
      secondary_keywords: [...art.secondaryKeywords, ...art.tertiaryKeywords],
      search_volume: '未知',
      keyword_difficulty: '未知'
    };

    kwData.keywords.push(record);
    byUrl.set(art.url, record);
    addedCount++;
  }

  fs.writeFileSync(KEYWORD_MAP_PATH, JSON.stringify(kwData, null, 2) + '\n', 'utf-8');
  generateAllFromKeywordMap();
  console.log(`[sync-articles-to-seo] Updated ${updatedCount} existing keywords, added ${addedCount} new keywords, total ${kwData.keywords.length}.`);
}

main();
