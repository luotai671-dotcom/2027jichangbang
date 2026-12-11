import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.join(process.cwd(), '.vitepress', 'dist');

function dirSizeBytes(dir: string, extFilter?: string): { bytes: number; count: number } {
  if (!fs.existsSync(dir)) return { bytes: 0, count: 0 };
  let bytes = 0;
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = dirSizeBytes(full, extFilter);
      bytes += sub.bytes;
      count += sub.count;
    } else if (entry.isFile() && (!extFilter || entry.name.endsWith(extFilter))) {
      bytes += fs.statSync(full).size;
      count++;
    }
  }
  return { bytes, count };
}

function kb(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('[check-performance] .vitepress/dist not found.');
    process.exit(1);
  }

  const assetsDir = path.join(DIST_DIR, 'assets');
  const css = dirSizeBytes(assetsDir, '.css');
  const js = dirSizeBytes(assetsDir, '.js');
  const pagefind = dirSizeBytes(path.join(DIST_DIR, 'pagefind'));
  const homeHtmlSize = fs.existsSync(path.join(DIST_DIR, 'index.html'))
    ? fs.statSync(path.join(DIST_DIR, 'index.html')).size
    : 0;
  const recHtmlSize = fs.existsSync(path.join(DIST_DIR, 'airport-recommendation', 'index.html'))
    ? fs.statSync(path.join(DIST_DIR, 'airport-recommendation', 'index.html')).size
    : 0;
  const logoSize = fs.existsSync(path.join(DIST_DIR, 'logo.svg'))
    ? fs.statSync(path.join(DIST_DIR, 'logo.svg')).size
    : 0;

  console.log('📊 [check-performance] Static Build Asset Metrics:');
  console.log(`   - Home HTML (/): ${kb(homeHtmlSize)}`);
  console.log(`   - Core Pillar HTML (/airport-recommendation/): ${kb(recHtmlSize)}`);
  console.log(`   - Logo SVG: ${kb(logoSize)}`);
  console.log(`   - Total CSS (${css.count} files): ${kb(css.bytes)}`);
  console.log(`   - Total JS chunks (${js.count} files): ${kb(js.bytes)}`);
  console.log(`   - Pagefind index (${pagefind.count} files): ${kb(pagefind.bytes)}`);
}

main();
