import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const registry = JSON.parse(read('src/data/cluster-regions.json'));
const guides = registry.clusters.flatMap(region => region.guides);

test('one registry entry per guide, with stable slots inside each region', () => {
  assert.equal(guides.length, registry.meta.total_entries);
  assert.equal(new Set(guides.map(g => g.href)).size, guides.length);
  for (const region of registry.clusters) {
    assert.equal(region.guides.length, region.guide_count);
    const slots = region.guides.map(g => g.directorySlot);
    assert.ok(slots.every(Number.isInteger));
    assert.equal(new Set(slots).size, slots.length);
  }
});

test('directory summaries agree with the linked pages and map towns', () => {
  for (const guide of guides) {
    const article = read('src/pages' + guide.href + '.astro');
    assert.ok(article.includes('description="' + guide.summary + '"'), guide.href);
    const town = guide.name.match(/\(([^)]+)\)$/)?.[1];
    if (town) {
      const query = new URL(guide.mapUrl).searchParams.get('query');
      assert.ok(query?.includes(town), guide.name);
    }
  }
});

test('built directory and regional hub agree about Northport', () => {
  for (const path of ['find-a-dispensary', 'guides/midcoast-waldo-northern-maine-cannabis-guide']) {
    const html = read('dist/' + path + '/index.html');
    assert.match(html, /Bayside Bud Shack \(Northport\)/);
    assert.doesNotMatch(html, /Bayside Bud Shack \(Belfast\)/);
  }
});
