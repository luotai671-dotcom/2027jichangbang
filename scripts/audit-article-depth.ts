import fs from 'node:fs';
import path from 'node:path';
import { countEffectiveArticleChars } from './lib/article-builder.js';

const ROOT = process.cwd();
const articles = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'articles.json'), 'utf-8')).articles as Array<{
  id: string;
  url: string;
  sectionId: string;
  category: string;
}>;

const targetIds = new Set(process.argv.slice(2));
const list = targetIds.size > 0 ? articles.filter((a) => targetIds.has(a.id)) : articles;

let min = Infinity;
let max = 0;
let below1800 = 0;

for (const a of list) {
  const md = fs.readFileSync(path.join(ROOT, 'src', 'content', 'articles', `${a.id}.md`), 'utf-8');
  const eff = countEffectiveArticleChars(md);
  if (eff < min) min = eff;
  if (eff > max) max = eff;
  if (eff < 1800) {
    below1800++;
    if (targetIds.size > 0 || below1800 <= 15) {
      console.log(`UNDER 1800: ${a.id} (${a.url}) -> ${eff} effective chars (need +${1800 - eff})`);
    }
  }
}

console.log(`[audit-article-depth] Checked ${list.length} articles: min=${min}, max=${max}, below1800=${below1800}`);
if (below1800 > 0) process.exit(1);
