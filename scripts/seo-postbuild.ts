import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, '.vitepress', 'dist');
const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '') || '';
const indexNowKey = process.env.INDEXNOW_KEY?.trim() || '';

function walkHtmlFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function makeDistSubpagesFileFriendly(): void {
  const htmlFiles = walkHtmlFiles(DIST_DIR);
  for (const filePath of htmlFiles) {
    const relFromDist = path.relative(DIST_DIR, path.dirname(filePath));
    const depth = relFromDist === '' ? 0 : relFromDist.split(path.sep).length;
    const prefix = depth === 0 ? './' : '../'.repeat(depth);

    let html = fs.readFileSync(filePath, 'utf-8');

    // Convert CSS & logo to depth-relative paths (works on both HTTP and file://)
    html = html
      .replace(/href="\/assets\/([^"]+\.css)"/g, `href="${prefix}assets/$1"`)
      .replace(/href="\/vp-icons\.css"/g, `href="${prefix}vp-icons.css"`)
      .replace(/(href|src)="\/logo\.svg"/g, `$1="${prefix}logo.svg"`);

    // Add lightweight file:// navigation fallback (no-op on http/https)
    const fileNavScript = `<script>if(location.protocol==="file:"){document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a"):null;if(!a)return;var h=a.getAttribute("href");if(!h||!h.startsWith("/")||h.startsWith("//"))return;e.preventDefault();var clean=h.replace(/^\\//,"").replace(/#.*$/,"");var target="${prefix}"+(clean?(clean.endsWith("/")?clean+"index.html":clean):"index.html");location.href=target;});}</script>`;
    if (!html.includes('location.protocol==="file:"')) {
      html = html.replace('</body>', `${fileNavScript}\n</body>`);
    }

    fs.writeFileSync(filePath, html, 'utf-8');
  }
  console.log(`[seo-postbuild] Updated ${htmlFiles.length} dist HTML files with relative CSS/logo and file:// navigation.`);
}

function buildRootStandaloneIndex(distIndexPath: string): string {
  let html = fs.readFileSync(distIndexPath, 'utf-8');

  const assetsDir = path.join(DIST_DIR, 'assets');
  const cssParts: string[] = [];

  if (fs.existsSync(assetsDir)) {
    for (const file of fs.readdirSync(assetsDir)) {
      if (file.endsWith('.css')) {
        cssParts.push(fs.readFileSync(path.join(assetsDir, file), 'utf-8'));
      }
    }
  }
  const vpIconsPath = path.join(DIST_DIR, 'vp-icons.css');
  if (fs.existsSync(vpIconsPath)) {
    cssParts.push(fs.readFileSync(vpIconsPath, 'utf-8'));
  }

  if (cssParts.length > 0) {
    const inlineStyle = `<style>${cssParts.join('\n')}</style>`;
    html = html
      .replace(/<link[^>]+href="[^"]*assets\/[^"]+\.css"[^>]*>/g, '')
      .replace(/<link[^>]+href="[^"]*vp-icons\.css"[^>]*>/g, '')
      .replace('</head>', `${inlineStyle}\n</head>`);
  }

  const logoPath = path.join(DIST_DIR, 'logo.svg');
  if (fs.existsSync(logoPath)) {
    const logoB64 = fs.readFileSync(logoPath).toString('base64');
    const dataUri = `data:image/svg+xml;base64,${logoB64}`;
    html = html.replace(/="[^"]*logo\.svg"/g, `="${dataUri}"`);
  }

  html = html.replace(/href="\/([a-z0-9-]+(?:\/[a-z0-9-]+)*)\/"/gi, 'href="./.vitepress/dist/$1/index.html"');
  html = html.replace(/href="\/"/g, 'href="./index.html"');

  return html;
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('[seo-postbuild] .vitepress/dist not found. Run vitepress build first.');
    process.exit(1);
  }

  const robotsPath = path.join(DIST_DIR, 'robots.txt');
  const headersPath = path.join(DIST_DIR, '_headers');

  if (siteUrl) {
    fs.writeFileSync(
      robotsPath,
      `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      'utf-8'
    );
    fs.writeFileSync(
      headersPath,
      `/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`,
      'utf-8'
    );

    if (indexNowKey) {
      fs.writeFileSync(path.join(DIST_DIR, `${indexNowKey}.txt`), indexNowKey, 'utf-8');
      console.log('[seo-postbuild] Production mode: robots.txt, _headers, and IndexNow key file written.');
    } else {
      console.log('[seo-postbuild] Production mode: robots.txt and _headers written (INDEXNOW_KEY not set).');
    }
  } else {
    fs.writeFileSync(
      robotsPath,
      `# Preview environment: crawling disabled until SITE_URL is configured\nUser-agent: *\nDisallow: /\n`,
      'utf-8'
    );
    fs.writeFileSync(
      headersPath,
      `/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Robots-Tag: noindex, nofollow\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`,
      'utf-8'
    );
    console.log('[seo-postbuild] Preview mode (SITE_URL unset): noindex & Disallow enforced.');
  }

  makeDistSubpagesFileFriendly();

  const distIndex = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(distIndex)) {
    const standaloneHtml = buildRootStandaloneIndex(distIndex);
    fs.writeFileSync(path.join(ROOT, 'index.html'), standaloneHtml, 'utf-8');
  }
  fs.copyFileSync(robotsPath, path.join(ROOT, 'robots.txt'));
  console.log('[seo-postbuild] Synced styled root index.html and robots.txt to project root.');
}

main();
