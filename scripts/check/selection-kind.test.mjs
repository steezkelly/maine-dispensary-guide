import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(path, 'utf8');
const layout = read('src/layouts/Layout.astro');
const start = layout.indexOf('function selectionKind(');
const end = layout.indexOf('function sendAction(', start);
assert.ok(start >= 0 && end > start);
const classify = runInNewContext(layout.slice(start, end) + '\nselectionKind');
const target = attrs => ({ getAttribute: key => attrs[key] ?? null });

test('only explicitly classified external links can qualify', () => {
  for (const kind of ['map_search', 'organizer', 'directions', 'ticket']) {
    const link = target({ 'data-action-kind': kind });
    assert.equal(classify(link, 'external_url'), kind);
    for (const family of ['internal_route', 'form_submit', 'mailto_open', 'tel_open', 'other']) {
      assert.equal(classify(link, family), family);
    }
  }
  assert.equal(classify(target({}), 'external_url'), 'external_url');
  assert.equal(classify(target({ 'data-action-kind': 'purchase' }), 'external_url'), 'external_url');
});

test('referrals take precedence and incomplete partner tags cannot qualify', () => {
  const attrs = { 'data-referral-kind': 'dispensary', 'data-action-kind': 'ticket',
    'data-partner-id': 'example', 'data-referral-surface': 'city_guide' };
  assert.equal(classify(target(attrs), 'external_url'), 'partner_referral');
  assert.equal(classify(target(attrs), 'internal_route'), 'internal_route');
  for (const key of ['data-partner-id', 'data-referral-surface']) {
    assert.equal(classify(target({ ...attrs, [key]: '' }), 'external_url'), 'external_url');
  }
});

test('maps, organizer pages and calendar navigation stay separate', () => {
  const directory = read('src/pages/find-a-dispensary.astro');
  assert.equal(directory.match(/data-action-kind="map_search"/g)?.length, 2);
  const current = read('src/pages/learn/cannabis-events-2027.astro');
  const archive = read('src/pages/learn/cannabis-events-2026.astro');
  assert.equal(current.match(/data-action-kind="organizer"/g)?.length, 4);
  assert.doesNotMatch(directory + current + archive, /data-action-kind="(ticket|directions)"/);
  assert.doesNotMatch(archive, /data-action-kind="organizer"/);
});

test('each regional map search is classified separately from directions and referrals', () => {
  const registry = JSON.parse(read('src/data/cluster-regions.json'));
  let count = 0;
  for (const region of registry.clusters) {
    const html = read('dist' + region.hub_href + '/index.html');
    const maps = [...html.matchAll(/<a\b[^>]*\bclass="hub-btn-map"[^>]*>/g)];
    assert.equal(maps.length, region.guides.length, region.name);
    for (const [tag] of maps) {
      const attrs = Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
      assert.match(attrs.href, /^https:\/\/www\.google\.com\/maps\/search\//);
      assert.ok(attrs['data-cta-id']);
      assert.equal(classify(target(attrs), 'external_url'), 'map_search');
      count++;
    }
  }
  assert.equal(count, registry.meta.total_entries);
});
