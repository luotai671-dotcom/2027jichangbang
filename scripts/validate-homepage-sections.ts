import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SECTIONS_PATH = path.join(ROOT, 'src', 'data', 'homepage-sections.json');
const DIST_INDEX = path.join(ROOT, 'dist', 'index.html');

interface SectionItem {
  title: string;
  url: string;
}

interface Section {
  id: string;
  order: number;
  title: string;
  description: string;
  targetKeyword: string;
  sectionUrl: string;
  items: SectionItem[];
}

function main(): void {
  const data = JSON.parse(fs.readFileSync(SECTIONS_PATH, 'utf-8'));
  const sections = data.sections as Section[];
  const errors: string[] = [];

  if (!Array.isArray(sections) || sections.length !== 20) {
    errors.push(`Expected 20 homepage sections, found ${sections?.length ?? 0}`);
  }

  for (let i = 0; i < 20; i++) {
    const s = sections[i];
    if (!s) continue;
    if (s.order !== i + 1) errors.push(`Section ${s.id}: expected order ${i + 1}, got ${s.order}`);
    if (!s.title || !s.description || !s.targetKeyword || !s.sectionUrl) {
      errors.push(`Section ${s.id}: missing required metadata`);
    }
    if (!Array.isArray(s.items) || s.items.length < 3) {
      errors.push(`Section ${s.id} (${s.title}): expected >= 3 items, found ${s.items?.length ?? 0}`);
    }
  }

  if (fs.existsSync(DIST_INDEX)) {
    const html = fs.readFileSync(DIST_INDEX, 'utf-8');
    for (const s of sections) {
      if (!html.includes(s.title)) {
        errors.push(`Built dist/index.html missing section title: ${s.title}`);
      }
    }
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [validate-homepage-sections] ${e}`);
    process.exit(1);
  }

  console.log('✅ [validate-homepage-sections] PASSED: All 20 homepage sections valid with >= 3 entries each.');
}

main();
