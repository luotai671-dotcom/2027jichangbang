import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '') || 'https://2027jichangbang.top';

function walkHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function filePathToRoute(filePath: string): string {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  return '/' + rel.replace(/\/index\.html$/, '/');
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('❌ [audit-site-seo] dist/ not found. Run npm run build first.');
    process.exit(1);
  }

  const htmlFiles = walkHtmlFiles(DIST_DIR);
  const routes = new Set(htmlFiles.map(filePathToRoute));
  const inboundLinks = new Map<string, number>();
  for (const r of routes) inboundLinks.set(r, 0);

  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  const errors: string[] = [];

  for (const file of htmlFiles) {
    const route = filePathToRoute(file);
    if (route === '/go.html') continue;
    const html = fs.readFileSync(file, 'utf-8');

    // 1. Title uniqueness
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch?.[1]?.trim() ?? '';
    if (!title) {
      errors.push(`${route}: 缺少 <title>`);
    } else if (titles.has(title) && route !== '/404.html') {
      errors.push(`${route}: <title> 与 ${titles.get(title)} 重复`);
    } else {
      titles.set(title, route);
    }

    // 2. Meta Description uniqueness
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const desc = descMatch?.[1]?.trim() ?? '';
    if (!desc) {
      errors.push(`${route}: 缺少 Meta Description`);
    } else if (descriptions.has(desc) && route !== '/404.html') {
      errors.push(`${route}: Meta Description 与 ${descriptions.get(desc)} 重复`);
    } else {
      descriptions.set(desc, route);
    }

    // 3. Single H1
    const h1Matches = html.match(/<h1[\s>]/gi) ?? [];
    if (h1Matches.length !== 1) {
      errors.push(`${route}: H1 数量为 ${h1Matches.length}（要求严格为 1 个）`);
    }

    // 4. Robots / Canonical consistency
    if (siteUrl) {
      const expectedCanonical = `${siteUrl}${route}`;
      if (route !== '/404.html' && !html.includes(`<link rel="canonical" href="${expectedCanonical}">`) && !html.includes(`<link rel="canonical" href="${expectedCanonical}"`)) {
        errors.push(`${route}: 生产模式缺少或错误 canonical (期望 ${expectedCanonical})`);
      }
    } else {
      if (!html.includes('<meta name="robots" content="noindex, nofollow"')) {
        errors.push(`${route}: 预览模式未输出 noindex, nofollow`);
      }
      if (html.includes('<link rel="canonical"')) {
        errors.push(`${route}: 预览模式不应输出正式 canonical`);
      }
    }

    // 4b. Image Alt check
    const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
    for (const img of imgTags) {
      const altMatch = img.match(/\balt="([^"]*)"/i);
      if (!altMatch || !altMatch[1].trim()) {
        errors.push(`${route}: 存在缺少有效 alt 属性的图片 ${img.slice(0, 60)}`);
      }
    }

    // 5. JSON-LD presence
    const ldCount = (html.match(/<script type="application\/ld\+json">/gi) ?? []).length;
    if (ldCount < 3) {
      errors.push(`${route}: JSON-LD 结构化数据不足 (${ldCount} < 3)`);
    }

    // 6. Static body readability (strip tags inside <main>)
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const mainText = (mainMatch?.[1] ?? '').replace(/<[^>]+>/g, '').trim();
    if (mainText.length < 80 && route !== '/404.html') {
      errors.push(`${route}: <main> 静态正文过短 (${mainText.length} 字符)`);
    }

    // 7. Internal links check (supports both root-relative /... and relative ./ / ../)
    const htmlNoScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    const hrefRegex = /<a\b[^>]*\bhref="([^"#?]+)"/gi;
    let m: RegExpExecArray | null;
    while ((m = hrefRegex.exec(htmlNoScripts)) !== null) {
      const target = m[1];
      if (/^(https?:|mailto:|tel:|javascript:)/i.test(target) || target.includes('${')) continue;
      if (
        target.includes('_astro/') ||
        target.includes('pagefind/') ||
        target.endsWith('logo.svg') ||
        (!siteUrl && target.endsWith('sitemap.xml'))
      ) {
        continue;
      }
      let resolvedFile: string;
      if (target.startsWith('/')) {
        resolvedFile = target === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, target, 'index.html');
      } else {
        resolvedFile = path.resolve(path.dirname(file), target);
      }
      if (!fs.existsSync(resolvedFile)) {
        errors.push(`${route}: 存在失效内部链接 ${target}`);
      } else {
        const normRoute = filePathToRoute(resolvedFile);
        if (routes.has(normRoute) && normRoute !== route) {
          inboundLinks.set(normRoute, (inboundLinks.get(normRoute) ?? 0) + 1);
        }
      }
    }
  }

  // 8. Orphan page check (exclude / and /404.html)
  const orphans: string[] = [];
  for (const [r, count] of inboundLinks.entries()) {
    if (r === '/' || r === '/404.html' || r === '/go.html') continue;
    if (count === 0) orphans.push(r);
  }
  if (orphans.length > 0) {
    errors.push(`发现 ${orphans.length} 个孤立页面（无站内入链）: ${orphans.slice(0, 5).join(', ')}`);
  }

  // 9. Sitemap, robots.txt & llms.txt checks
  if (!fs.existsSync(path.join(DIST_DIR, 'llms.txt'))) {
    errors.push('缺少 dist/llms.txt');
  }
  if (!fs.existsSync(path.join(DIST_DIR, 'robots.txt'))) {
    errors.push('缺少 dist/robots.txt');
  }
  if (siteUrl) {
    if (fs.existsSync(path.join(DIST_DIR, 'sitemap-index.xml')) || fs.existsSync(path.join(DIST_DIR, 'sitemap-0.xml'))) {
      errors.push('存在不允许的子地图文件 (sitemap-index.xml 或 sitemap-0.xml)');
    }
    const smPath = path.join(DIST_DIR, 'sitemap.xml');
    if (!fs.existsSync(smPath)) {
      errors.push('生产模式缺少单一 dist/sitemap.xml');
    } else {
      const sm = fs.readFileSync(smPath, 'utf-8');
      const locs = Array.from(sm.matchAll(/<loc>([^<]+)<\/loc>/g)).map((x) => x[1]);
      if (new Set(locs).size !== locs.length) {
        errors.push('dist/sitemap.xml 存在重复 URL');
      }
      if (locs.some((u) => u.includes('404') || u.includes('/go.html') || /\/go\/?$/.test(u))) {
        errors.push('dist/sitemap.xml 不应包含 404 或 /go 跳转页面');
      }
      const indexableCount = htmlFiles.filter((f) => {
        const r = filePathToRoute(f);
        return r !== '/404.html' && r !== '/go.html';
      }).length;
      if (locs.length !== indexableCount) {
        errors.push(`dist/sitemap.xml URL 数量 (${locs.length}) 与可收录页面数 (${indexableCount}) 不匹配`);
      }
    }
  }

  if (errors.length > 0) {
    for (const e of errors.slice(0, 120)) console.error(`❌ [audit-site-seo] ${e}`);
    if (errors.length > 120) console.error(`... 共 ${errors.length} 项错误`);
    process.exit(1);
  }

  console.log(
    `✅ [audit-site-seo] PASSED: ${htmlFiles.length} static HTML pages audited (unique Title & Description, single H1, JSON-LD, ${siteUrl ? 'canonical' : 'preview noindex'}, 0 broken internal links, 0 orphan pages).`
  );
}

main();
