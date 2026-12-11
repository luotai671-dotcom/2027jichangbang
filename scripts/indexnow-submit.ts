import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTICLES_PATH = path.join(ROOT, 'src', 'data', 'articles.json');
const SERVICES_PATH = path.join(ROOT, 'src', 'data', 'services.json');

async function main(): Promise<void> {
  const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '') || '';
  const indexNowKey = process.env.INDEXNOW_KEY?.trim() || '';

  if (!siteUrl || !indexNowKey) {
    console.log('[indexnow-submit] Skipped: SITE_URL or INDEXNOW_KEY is not set in environment variables.');
    console.log('[indexnow-submit] IndexNow key must remain in server-side env vars and never be exposed in frontend code.');
    return;
  }

  const host = new URL(siteUrl).host;
  const articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, 'utf-8')).articles as Array<{ url: string }>;
  const services = JSON.parse(fs.readFileSync(SERVICES_PATH, 'utf-8')).services as Array<{ slug: string }>;

  const corePaths = [
    '/',
    '/airport-recommendation/',
    '/airport-ranking/',
    '/airport-reviews/',
    '/airport-pricing/',
    '/airport-network/',
    '/airport-speed-test/',
    '/airport-tutorials/',
    '/airport-knowledge/',
    '/airport-risk-guide/',
    '/vpn-guide/'
  ];

  const urlList = Array.from(
    new Set([
      ...corePaths.map((p) => `${siteUrl}${p}`),
      ...articles.map((a) => `${siteUrl}${a.url}`),
      ...services.map((s) => `${siteUrl}/airport-reviews/${s.slug}/`)
    ])
  );

  const payload = {
    host,
    key: indexNowKey,
    keyLocation: `${siteUrl}/${indexNowKey}.txt`,
    urlList
  };

  if (process.argv.includes('--dry-run')) {
    console.log(`[indexnow-submit] Dry-run ready: ${urlList.length} URLs prepared for host ${host}.`);
    return;
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const text = await res.text();
    console.error(`[indexnow-submit] Failed (${res.status}): ${text}`);
    process.exit(1);
  }

  console.log(`[indexnow-submit] Submitted ${urlList.length} URLs to IndexNow (HTTP ${res.status}). Note: submission != indexed.`);
}

main().catch((err) => {
  console.error('[indexnow-submit] Error:', err);
  process.exit(1);
});
