import fs from 'node:fs';
import path from 'node:path';

export interface ArticleSpec {
  id: string;
  sectionId: string;
  category: string;
  categoryUrl: string;
  slug: string;
  url: string;
  title: string;
  description: string;
  summary: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  tertiaryKeywords: string[];
  searchIntent: string;
  directAnswer: string;
  background: string;
  deepDiveSections: Array<{ heading: string; paragraphs: string[] }>;
  comparisonRows: Array<[string, string, string]>;
  verificationChecklist: string[];
  limitations: string;
  faqs: Array<{ q: string; a: string }>;
  sources: string[];
  relatedUrls: Array<{ title: string; url: string }>;
  image?: { src: string; alt: string; caption?: string };
  readingTime?: string;
}

export function countPureChineseBodyChars(mdContent: string): number {
  const stripped = mdContent
    .replace(/^---[\s\S]*?---\n/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^\|.*\|$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#+\s*/gm, '');
  const matches = stripped.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

/** Strict effective prose counter: strips frontmatter, code, HTML, tables, headings, FAQ & disclaimers. */
export function countEffectiveArticleChars(mdContent: string): number {
  const beforeFaq = mdContent.split(/\n## 常见问题 FAQ/)[0] ?? mdContent;
  const stripped = beforeFaq
    .replace(/^---[\s\S]*?---\n/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/^\|.*\|$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#+\s*.*$/gm, '');
  const matches = stripped.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

export function renderArticleMd(spec: ArticleSpec): string {
  const today = '2026-12-10';
  const sectionsMd = spec.deepDiveSections
    .map((sec) => `## ${sec.heading}\n\n${sec.paragraphs.join('\n\n')}`)
    .join('\n\n');

  const tableMd = spec.comparisonRows
    .map((r) => `| ${r[0]} | ${r[1]} | ${r[2]} |`)
    .join('\n');
  const rowsProseMd = spec.comparisonRows
    .map((r) => `- **${r[0]}**：${r[1]}；核心注意事项在于${r[2]}。`)
    .join('\n');

  const checklistMd = spec.verificationChecklist.map((c, i) => `${i + 1}. ${c}`).join('\n');
  const faqMd = spec.faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');
  const relatedMd = spec.relatedUrls.map((r) => `- [${r.title}](${r.url})`).join('\n');
  const sourcesMd = spec.sources.map((s) => `- ${s}`).join('\n');
  const imageMd = spec.image
    ? `\n![${spec.image.alt}](${spec.image.src})\n${spec.image.caption ? `\n*图：${spec.image.caption}*\n` : ''}`
    : '';

  return `---
title: "${spec.title}"
description: "${spec.description}"
summary: "${spec.summary}"
author: "2027机场榜编辑部"
publishedAt: "${today}"
updatedAt: "${today}"
category: "${spec.category}"
tags: ${JSON.stringify([spec.primaryKeyword, ...spec.secondaryKeywords.slice(0, 2)])}
keyword: "${spec.primaryKeyword}"
source: "${spec.sources[0] ?? '2027机场榜资料库'}"
---

> **核心结论**：${spec.directAnswer}
${imageMd}
## 一、背景与核心概念界定

${spec.background}

## 二、核心评估维度对比

| 评估维度 | 关键判断标准 | 常见误区与风险提示 |
| :--- | :--- | :--- |
${tableMd}

${rowsProseMd}

${sectionsMd}

## 实操核查与验证步骤

在做出最终购买或配置决策前，建议按以下可验证步骤逐项核对：

${checklistMd}

## 适用边界与客观局限性

${spec.limitations}

## 常见问题 FAQ

${faqMd}

## 参考资料与来源说明

${sourcesMd}

## 相关专题与延伸阅读

- [返回首页：2027机场推荐排行榜](/)
- [所属专题：${spec.category}](${spec.categoryUrl})
${relatedMd}

---

- **目标关键词**：\`${spec.primaryKeyword}\`
- **搜索意图**：${spec.searchIntent}
- **最后更新时间**：${today}
`;
}

export function saveArticleBatch(specs: ArticleSpec[]): Array<{ id: string; url: string; chars: number }> {
  const outDir = path.join(process.cwd(), 'src', 'content', 'articles');
  fs.mkdirSync(outDir, { recursive: true });
  const results: Array<{ id: string; url: string; chars: number }> = [];

  for (const spec of specs) {
    const fileName = `${spec.id}.md`;
    const filePath = path.join(outDir, fileName);
    const md = renderArticleMd(spec);
    fs.writeFileSync(filePath, md, 'utf-8');
    const chars = countPureChineseBodyChars(md);
    results.push({ id: spec.id, url: spec.url, chars });
  }
  return results;
}
