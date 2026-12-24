// Run after npm run build with node scripts/check/crawl-output.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = file => readFileSync(file, 'utf8');
const html = path => read(join('dist', path, 'index.html'));
const urls = [...read('dist/sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.ok(urls.length, 'Expected sitemap URLs');
for (const url of urls) {
  const page = html(new URL(url).pathname);
  const canonicals = [...page.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(canonicals, [url], url);
  assert.ok((page.match(/<meta name="description"/g) ?? []).length <= 1, url);
  for (const [, json] of page.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    const data = JSON.parse(json);
    for (const node of data['@graph'] ?? [data]) {
      if (['Article', 'BlogPosting', 'NewsArticle'].includes(node['@type'])) {
        assert.ok(!node.reviewedBy, url);
        if (node.mainEntityOfPage?.reviewedBy) assert.equal(node.mainEntityOfPage['@type'], 'WebPage', url);
      }
    }
  }
}
const config = JSON.parse(read('vercel.json'));
assert.equal(config.trailingSlash, false);
for (const rule of config.redirects) {
  if (rule.has || !rule.destination.startsWith('/') || rule.destination.includes(':')) continue;
  const [path, anchor] = rule.destination.split('#');
  const page = html(path);
  if (anchor) assert.ok(page.includes('id="' + anchor + '"'), rule.destination);
}
console.log('Checked', urls.length, 'sitemap URLs and local redirect targets');
