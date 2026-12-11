import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '') || 'https://2027jichangbang.top';
const indexNowKey = process.env.INDEXNOW_KEY?.trim() || '';
const TODAY = '2026-12-10';

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function buildLlmsTxt(baseUrl: string): string {
  const sections = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'homepage-sections.json'), 'utf-8')).sections as Array<{
    order: number;
    title: string;
    sectionUrl: string;
    description: string;
  }>;
  const services = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'services.json'), 'utf-8')).services as Array<{
    rank: number;
    name: string;
    slug: string;
    priceFrom: number;
    billingPeriod: string;
    lineTypes: string[];
    protocols: string[];
  }>;

  const prefix = baseUrl || '(SITE_URL unset - preview)';
  const secLines = sections
    .map((s) => `- ${String(s.order).padStart(2, '0')}. [${s.title}](${baseUrl}${s.sectionUrl}): ${s.description}`)
    .join('\n');
  const brandLines = services
    .map(
      (b) =>
        `- #${b.rank} ${b.name} (${baseUrl}/airport-reviews/${b.slug}/): ¥${b.priceFrom}/${b.billingPeriod}起, 线路 ${b.lineTypes.length ? b.lineTypes.join('/') : '待核实'}, 协议 ${b.protocols.join('/')}, 评测类型: 资料型评测`
    )
    .join('\n');

  return `# 2027机场榜

> 独立原创中文机场推荐与资料型评测门户（Site: ${prefix}）。围绕「机场推荐」提供 20 大内容板块、86 篇原创专题文章与 23 家固定商业展示品牌资料型评测，不编造实测速度、延迟或用户评价。

## 20 大核心内容板块
${secLines}

## 23 家收录品牌档案（固定商业展示序 1-23）
${brandLines}
`;
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('[astro-postbuild] dist/ not found. Run astro build first.');
    process.exit(1);
  }

  const robotsPath = path.join(DIST_DIR, 'robots.txt');
  const headersPath = path.join(DIST_DIR, '_headers');
  const redirectsPath = path.join(DIST_DIR, '_redirects');
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  const llmsPath = path.join(DIST_DIR, 'llms.txt');

  // Remove any legacy sub-sitemaps if present
  for (const oldFile of ['sitemap-index.xml', 'sitemap-0.xml']) {
    const p = path.join(DIST_DIR, oldFile);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }

  const llmsContent = buildLlmsTxt(siteUrl);
  fs.writeFileSync(llmsPath, llmsContent, 'utf-8');
  fs.copyFileSync(llmsPath, path.join(ROOT, 'llms.txt'));

  if (siteUrl) {
    // Generate single unified sitemap.xml excluding 404 and any noindex pages
    const htmlFiles = walkHtml(DIST_DIR);
    const urls = new Set<string>();
    for (const file of htmlFiles) {
      const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
      if (rel === '404.html') continue;
      const html = fs.readFileSync(file, 'utf-8');
      if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) continue;
      const route = rel === 'index.html' ? '/' : '/' + rel.replace(/\/index\.html$/, '/');
      urls.add(`${siteUrl}${route}`);
    }

    const sortedUrls = Array.from(urls).sort((a, b) => {
      if (a === `${siteUrl}/`) return -1;
      if (b === `${siteUrl}/`) return 1;
      return a.localeCompare(b);
    });

    const urlEntries = sortedUrls
      .map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`)
      .join('\n');

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
    fs.writeFileSync(sitemapPath, sitemapXml, 'utf-8');
    fs.copyFileSync(sitemapPath, path.join(ROOT, 'sitemap.xml'));

    fs.writeFileSync(
      robotsPath,
      `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      'utf-8'
    );
    fs.writeFileSync(
      headersPath,
      `/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n\n/go.html\n  X-Robots-Tag: noindex, nofollow, noarchive, nosnippet\n\n/go/*\n  X-Robots-Tag: noindex, nofollow, noarchive, nosnippet\n\n/_astro/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/pagefind/*\n  Cache-Control: public, max-age=86400\n`,
      'utf-8'
    );
    if (indexNowKey) {
      fs.writeFileSync(path.join(DIST_DIR, `${indexNowKey}.txt`), indexNowKey, 'utf-8');
    }
    console.log(`[astro-postbuild] Production mode (${siteUrl}): single sitemap.xml (${sortedUrls.length} URLs), robots.txt, llms.txt & _headers written.`);
  } else {
    fs.writeFileSync(
      robotsPath,
      `# Preview environment: crawling disabled until SITE_URL is configured\nUser-agent: *\nDisallow: /\n`,
      'utf-8'
    );
    fs.writeFileSync(
      headersPath,
      `/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Robots-Tag: noindex, nofollow\n\n/_astro/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/pagefind/*\n  Cache-Control: public, max-age=86400\n`,
      'utf-8'
    );
    console.log('[astro-postbuild] Preview mode (SITE_URL unset): noindex & Disallow enforced, llms.txt updated.');
  }

  const servicesData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'services.json'), 'utf-8')).services as Array<{
    slug: string;
    referralUrl: string;
  }>;
  const redirectLines = [
    '/airport-reviews/shenxingjiasu/ /airport-reviews/shenxing/ 301',
    ...servicesData.map((s) => `/go/${s.slug} ${s.referralUrl} 302`)
  ];
  fs.writeFileSync(redirectsPath, redirectLines.join('\n') + '\n', 'utf-8');

  fs.copyFileSync(robotsPath, path.join(ROOT, 'robots.txt'));

  // Make all dist/**/*.html work seamlessly under both HTTP(S) and local file:///
  const allDistHtml = walkHtml(DIST_DIR);
  for (const file of allDistHtml) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const segments = rel.split('/');
    const depth = segments.length - 1;
    const prefix = depth === 0 ? './' : '../'.repeat(depth);

    let html = fs.readFileSync(file, 'utf-8');
    html = html
      .replace(/href="\/_astro\//g, `href="${prefix}_astro/`)
      .replace(/src="\/_astro\//g, `src="${prefix}_astro/`)
      .replace(/href="\/logo\.svg"/g, `href="${prefix}logo.svg"`)
      .replace(/src="\/logo\.svg"/g, `src="${prefix}logo.svg"`)
      .replace(/href="\/sitemap\.xml"/g, `href="${prefix}sitemap.xml"`)
      .replace(/href="\/robots\.txt"/g, `href="${prefix}robots.txt"`)
      .replace(/href="\/go\.html\?/g, `href="${prefix}go.html?`)
      .replace(/src="\/images\//g, `src="${prefix}images/`)
      .replace(/href="\/pagefind\//g, `href="${prefix}pagefind/`)
      .replace(/src="\/pagefind\//g, `src="${prefix}pagefind/`)
      .replace(/(<a\b[^>]*\bhref=")\/"/gi, `$1${prefix}index.html"`)
      .replace(/(<a\b[^>]*\bhref=")\/([a-z0-9-]+(?:\/[a-z0-9-]+)*\/)"/gi, `$1${prefix}$2index.html"`);
    fs.writeFileSync(file, html, 'utf-8');
  }

  const distIndex = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(distIndex)) {
    let rootHtml = fs.readFileSync(distIndex, 'utf-8');
    const astroDir = path.join(DIST_DIR, '_astro');
    if (fs.existsSync(astroDir)) {
      const cssFile = fs.readdirSync(astroDir).find((f) => f.endsWith('.css'));
      if (cssFile) {
        const cssContent = fs.readFileSync(path.join(astroDir, cssFile), 'utf-8');
        rootHtml = rootHtml.replace(
          new RegExp(`<link[^>]+href="\\.\\/_astro/${cssFile.replace('.', '\\.')}"[^>]*>`, 'i'),
          `<style>${cssContent}</style>`
        );
      }
    }
    rootHtml = rootHtml
      .replace(/href="\.\/logo\.svg"/g, 'href="./public/logo.svg"')
      .replace(/src="\.\/logo\.svg"/g, 'src="./public/logo.svg"')
      .replace(/src="\.\/images\//g, 'src="./public/images/')
      .replace(/href="\.\/_astro\//g, 'href="./dist/_astro/')
      .replace(/src="\.\/_astro\//g, 'src="./dist/_astro/')
      .replace(/href="\.\/pagefind\//g, 'href="./dist/pagefind/')
      .replace(/src="\.\/pagefind\//g, 'src="./dist/pagefind/')
      .replace(/(<a\b[^>]*\bhref=")\.\/([a-z0-9-]+(?:\/[a-z0-9-]+)*\/index\.html")/gi, '$1./dist/$2');
    fs.writeFileSync(path.join(ROOT, 'index.html'), rootHtml, 'utf-8');
  }
  console.log('[astro-postbuild] Written _redirects, relativized dist HTML for file:/// & HTTP, and synced root index.html.');
}

main();
