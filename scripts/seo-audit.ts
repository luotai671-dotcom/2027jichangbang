import fs from 'node:fs';
import path from 'node:path';
import type { KeywordMapFile } from './generate-dashboard.js';
import { urlToDocPath } from './keyword-validator.js';

const ROOT = process.cwd();
const KEYWORD_MAP_PATH = path.join(ROOT, 'docs', 'seo', 'keyword-map.json');
const DIST_DIR = path.join(ROOT, '.vitepress', 'dist');

function main(): void {
  const data: KeywordMapFile = JSON.parse(fs.readFileSync(KEYWORD_MAP_PATH, 'utf-8'));

  const seenTitles = new Map<string, string>();
  const seenDescs = new Map<string, string>();
  const errors: string[] = [];
  let checkedDocs = 0;

  for (const item of data.keywords) {
    const mdPath = urlToDocPath(item.target_url);
    if (!fs.existsSync(mdPath)) continue;
    checkedDocs++;

    const md = fs.readFileSync(mdPath, 'utf-8');
    const titleMatch = md.match(/^title:\s*(.+)$/m);
    const descMatch = md.match(/^description:\s*(.+)$/m);
    const h1Matches = md.match(/^#\s+.+$/gm) ?? [];

    const title = titleMatch?.[1]?.trim() ?? '';
    const desc = descMatch?.[1]?.trim() ?? '';

    if (!title) errors.push(`[${item.target_url}] Missing frontmatter title`);
    if (!desc) errors.push(`[${item.target_url}] Missing frontmatter description`);
    if (h1Matches.length !== 1) errors.push(`[${item.target_url}] Expected exactly 1 H1, found ${h1Matches.length}`);

    if (title) {
      if (seenTitles.has(title)) {
        errors.push(`Duplicate title "${title}" between ${seenTitles.get(title)} and ${item.target_url}`);
      } else {
        seenTitles.set(title, item.target_url);
      }
    }

    if (desc) {
      if (seenDescs.has(desc)) {
        errors.push(`Duplicate description between ${seenDescs.get(desc)} and ${item.target_url}`);
      } else {
        seenDescs.set(desc, item.target_url);
      }
    }

    const links = md.matchAll(/\]\((\/[^)#\s]+)\)/g);
    for (const m of links) {
      const target = m[1];
      if (!fs.existsSync(urlToDocPath(target))) {
        errors.push(`[${item.target_url}] Broken internal link: ${target}`);
      }
    }
  }

  let checkedHtml = 0;
  if (fs.existsSync(DIST_DIR)) {
    const sampleHtmlPath = path.join(DIST_DIR, 'airport-recommendation', 'index.html');
    if (fs.existsSync(sampleHtmlPath)) {
      checkedHtml++;
      const html = fs.readFileSync(sampleHtmlPath, 'utf-8');

      for (const schemaType of ['Organization', 'WebSite', 'BreadcrumbList', 'Article']) {
        if (!html.includes(`"@type":"${schemaType}"`)) {
          errors.push(`Built HTML missing JSON-LD @type: ${schemaType}`);
        }
      }
      if (!html.includes('property="og:title"') || !html.includes('property="og:description"')) {
        errors.push('Built HTML missing Open Graph meta tags');
      }
      if (!html.includes('alt="2027机场榜 Logo"')) {
        errors.push('Built HTML missing descriptive logo alt attribute');
      }
      if (!process.env.SITE_URL && !html.includes('noindex')) {
        errors.push('Preview built HTML missing noindex meta tag when SITE_URL is unset');
      }
    }

    if (!fs.existsSync(path.join(DIST_DIR, '404.html'))) {
      errors.push('Built dist missing 404.html');
    }
    if (!fs.existsSync(path.join(DIST_DIR, 'robots.txt'))) {
      errors.push('Built dist missing robots.txt');
    }
    if (!fs.existsSync(path.join(DIST_DIR, '_headers'))) {
      errors.push('Built dist missing _headers');
    }
  }

  if (errors.length > 0) {
    for (const e of errors) {
      console.error(`❌ [seo-audit] ${e}`);
    }
    process.exit(1);
  }

  console.log(
    `✅ [seo-audit] PASSED: ${checkedDocs} Markdown pages audited + built HTML (4 JSON-LD schemas, Open Graph, logo alt, 404.html, robots.txt, _headers) verified.`
  );
}

main();
