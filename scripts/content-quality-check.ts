import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile } from './generate-dashboard.js';
import { urlToDocPath } from './keyword-validator.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');

export interface QualityReportItem {
  url: string;
  keyword: string;
  score: number;
  wordCount: number;
  issues: string[];
}

export function auditSinglePage(filePath: string, keyword: string): { score: number; wordCount: number; issues: string[] } {
  const content = fs.readFileSync(filePath, 'utf-8');
  const issues: string[] = [];
  let score = 100;

  const hasFrontmatterTitle = /^title:\s*.+/m.test(content);
  const hasFrontmatterDesc = /^description:\s*.+/m.test(content);
  if (!hasFrontmatterTitle) {
    issues.push('缺少 frontmatter title');
    score -= 15;
  }
  if (!hasFrontmatterDesc) {
    issues.push('缺少 frontmatter description');
    score -= 10;
  }

  if (!/^#\s+.+/m.test(content)) {
    issues.push('缺少 H1 标题');
    score -= 15;
  }
  const h2Count = (content.match(/^##\s+.+/gm) ?? []).length;
  if (h2Count < 2) {
    issues.push('H2 结构少于 2 节');
    score -= 15;
  }

  const stripped = content.replace(/^---[\s\S]*?---\n/, '').replace(/[#*`>\-|]/g, '');
  const wordCount = stripped.replace(/\s+/g, '').length;
  if (wordCount < 300) {
    issues.push(`正文内容过短（${wordCount} 字符，建议 >= 300）`);
    score -= 20;
  }

  const internalLinks = (content.match(/\]\(\/[^)]+\)/g) ?? []).length;
  if (internalLinks < 2) {
    issues.push('内部链接少于 2 个');
    score -= 10;
  }

  if (!/FAQ|常见问题/i.test(content)) {
    issues.push('缺少 FAQ 章节');
    score -= 10;
  }

  if (!/更新日期|最后更新|资料来源/.test(content)) {
    issues.push('缺少更新日期或资料来源声明');
    score -= 5;
  }

  // Keyword stuffing guard
  const kwMatches = content.split(keyword.replace(/[？?]/g, '')).length - 1;
  if (kwMatches > 25) {
    issues.push(`疑似关键词堆砌（出现 ${kwMatches} 次）`);
    score -= 15;
  }

  return { score: Math.max(0, score), wordCount, issues };
}

export function runQualityAudit(): { passed: number; failed: number; reports: QualityReportItem[] } {
  const data: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));
  const reports: QualityReportItem[] = [];
  let passed = 0;
  let failed = 0;

  for (const item of data.keywords) {
    const filePath = urlToDocPath(item.target_url);
    if (!fs.existsSync(filePath)) continue;

    const res = auditSinglePage(filePath, item.keyword);
    reports.push({
      url: item.target_url,
      keyword: item.keyword,
      score: res.score,
      wordCount: res.wordCount,
      issues: res.issues
    });

    if (res.score >= 70) {
      passed++;
    } else {
      failed++;
    }
  }

  console.log(`[content-quality-check] Audited ${reports.length} existing pages -> Passed (>=70): ${passed}, Low Quality (<70): ${failed}`);
  for (const r of reports.filter((x) => x.score < 70)) {
    console.warn(`⚠️  [${r.score}/100] ${r.url} (${r.keyword}): ${r.issues.join('; ')}`);
  }
  return { passed, failed, reports };
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename ?? '');
if (isDirect) {
  const res = runQualityAudit();
  if (res.failed > 0) process.exit(1);
}
