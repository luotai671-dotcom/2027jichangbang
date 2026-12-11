import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');
const DIST_INDEX_PATH = path.join(ROOT, '.vitepress', 'dist', 'index.html');

function walkMd(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.')) {
      out.push(...walkMd(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

function main(): void {
  const servicesFile = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8'));
  const services = servicesFile.services as Array<{ name: string; slug: string; referralUrl: string }>;
  const errors: string[] = [];

  // Ensure no Markdown file under docs/ hardcodes any referralUrl
  const mdFiles = walkMd(path.join(ROOT, 'docs'));
  for (const mdPath of mdFiles) {
    const content = fs.readFileSync(mdPath, 'utf-8');
    for (const s of services) {
      if (content.includes(s.referralUrl)) {
        errors.push(`Hardcoded referralUrl found in ${path.relative(ROOT, mdPath)} for ${s.name}`);
      }
    }
  }

  // Ensure built homepage has sponsored rel and disclosure
  if (fs.existsSync(DIST_INDEX_PATH)) {
    const html = fs.readFileSync(DIST_INDEX_PATH, 'utf-8');
    if (!html.includes('本站部分链接含商业推广，通过链接注册可能为本站带来佣金')) {
      errors.push('Homepage missing commercial affiliate disclosure text');
    }
    if (!html.includes('rel="nofollow sponsored noopener"')) {
      errors.push('Homepage referral links missing rel="nofollow sponsored noopener"');
    }
  }

  if (errors.length > 0) {
    for (const e of errors) console.error(`❌ [check-brand-links] ${e}`);
    process.exit(1);
  }

  console.log('✅ [check-brand-links] PASSED: Zero hardcoded referral links in Markdown; sponsored attributes & disclosure verified.');
}

main();
