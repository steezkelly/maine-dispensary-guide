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
const calendar = read('dist/maine-events-2027.ics');
const ranges = [['2027-03-20', '2027-03-21'], ['2027-06-17', '2027-06-20']];
assert.equal(calendar.match(/BEGIN:VEVENT/g)?.length, ranges.length);
for (const route of ['/learn/cannabis-events-', '/guides/maine-cannabis-events-']) {
  const current = html(route + '2027');
  assert.ok(urls.some(url => new URL(url).pathname === route + '2027'));
  assert.ok(html(route + '2026').includes('href="' + route + '2027"'));
  assert.ok(current.includes('href="' + route + '2026"'));
  assert.ok(current.includes('href="/maine-events-2027.ics"'));
  const list = [...current.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map(match => JSON.parse(match[1])).find(data => data['@type'] === 'ItemList');
  assert.deepEqual(list.itemListElement.map(({ item }) => [item.startDate, item.endDate]), ranges);
  for (const { item } of list.itemListElement) {
    assert.ok(current.includes('datetime="' + item.startDate + '"'));
    assert.ok(current.includes('datetime="' + item.endDate + '"'));
    const end = new Date(item.endDate);
    end.setUTCDate(end.getUTCDate() + 1);
    assert.ok(calendar.includes('DTSTART;VALUE=DATE:' + item.startDate.replaceAll('-', '')));
    assert.ok(calendar.includes('DTEND;VALUE=DATE:' + end.toISOString().slice(0, 10).replaceAll('-', '')));
  }
}
assert.equal(config.trailingSlash, false);
const cacheRules = config.headers.flatMap(({ source, headers }) =>
  headers.filter(h => h.key.toLowerCase() === 'cache-control').map(h => [source, h.value])
);
assert.deepEqual(cacheRules.filter(([, value]) => /immutable/i.test(value)), [
  ['/_astro/(.*)', 'public, max-age=31536000, immutable'],
], 'Only fingerprinted Astro assets may use immutable caching');
for (const iconPath of ['/favicon.ico', '/favicon.svg']) {
  const policies = cacheRules.filter(([source]) => new RegExp('^' + source + '$').test(iconPath));
  assert.deepEqual(policies.map(([, value]) => value), ['public, max-age=0, must-revalidate'], iconPath);
}
for (const [source, destination] of [
  ['/sitemap.xml', '/sitemap-index.xml'],
  ['/sitemap_index.xml', '/sitemap-index.xml'],
  ['/blog/index', '/blog'],
]) {
  const rule = config.redirects.find(r => r.source === source);
  assert.equal(rule?.destination, destination, source);
  assert.equal(rule.permanent, true, source);
}
assert.match(read('dist/sitemap-index.xml'), /<sitemapindex\b/);
const icon = readFileSync('dist/favicon.ico');
assert.equal(icon.readUInt32LE(0), 0x00010000, 'Expected an ICO header');
assert.ok(icon.readUInt16LE(4) > 0, 'Missing icon images');
for (const rule of config.redirects) {
  if (rule.has || !rule.destination.startsWith('/') || rule.destination.includes(':')) continue;
  const [path, anchor] = rule.destination.split('#');
  if (path.endsWith('.xml')) {
    assert.ok(read(join('dist', path)).length, rule.destination);
    continue;
  }
  const page = html(path);
  if (anchor) assert.ok(page.includes('id="' + anchor + '"'), rule.destination);
}
console.log('Checked', urls.length, 'sitemap URLs and local redirect targets');
