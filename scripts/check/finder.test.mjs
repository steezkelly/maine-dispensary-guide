import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import data from '../../src/data/tool-towns.json' with { type: 'json' };
import { usage } from '../../src/lib/tools/usage.mjs';

test('public IDs and linked town slugs resolve to unique records', () => {
  const ids = new Set();
  for (const [key, town] of Object.entries(data.towns)) {
    if (town.guide) {
      assert.equal(town.guide, '/guides/' + key + '-dispensary-guide');
      assert.ok(existsSync('src/pages' + town.guide + '.astro'));
    }
    for (const [id] of [...town.au, ...town.med, ...town.cg]) {
      assert.match(id, /^[a-z0-9._-]+$/i);
      assert.ok(!ids.has(id), id);
      ids.add(id);
    }
  }
});

test('finder counts each action once, keeping search deduplication and fixed fields', () => {
  const calls = [];
  globalThis.window = { gtag: (...args) => calls.push(args) };
  try {
    const count = usage('finder');
    for (const action of ['start', 'complete', 'directions', 'copy_link', 'correction']) {
      count(action);
      count(action);
    }
    assert.deepEqual(calls, ['start', 'complete', 'directions', 'directions', 'copy_link',
      'copy_link', 'correction', 'correction'].map(action => ['event', 'mdg_tool', {tool: 'finder', action}]));
  } finally {
    delete globalThis.window;
  }
});
