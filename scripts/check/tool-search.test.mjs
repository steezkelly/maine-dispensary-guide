import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { usage } from '../../src/lib/tools/usage.mjs';
import { limit, visit, work, reviewed } from '../../src/lib/tools/rules.mjs';

const base = 'https://mainedispensaryguide.com';
const answers = new Map([
  ['/tools/purchase-limits', limit('au', 'cart')],
  ['/tools/visiting-patients', visit('')],
  ['/tools/worker-credentials', work({ program: 'au', role: 'handle', stage: 'new' }, reviewed)],
]);
const routes = ['/tools', ...answers.keys(), '/tools/compare-towns', '/find-a-dispensary', '/roi-calculator'];
const attr = (el, name) => el.attrs?.find(a => a.name === name)?.value;
const text = el => el.value ?? el.childNodes?.map(text).join('') ?? '';
function* walk(el) {
  if (el.tagName) yield el;
  for (const child of el.childNodes ?? []) yield* walk(child);
}

test('tool pages expose distinct titles, canonical URLs and useful initial HTML', () => {
  const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
  const titles = new Set(), descriptions = new Set();
  for (const route of routes) {
    const nodes = [...walk(parse(readFileSync('dist' + route + '/index.html', 'utf8')))];
    const tags = name => nodes.filter(n => n.tagName === name);
    const title = text(tags('title')[0]);
    const description = attr(tags('meta').find(n => attr(n, 'name') === 'description'), 'content');
    assert.ok(title && description, route);
    titles.add(title);
    descriptions.add(description);
    assert.equal(tags('h1').length, 1, route);
    assert.ok(tags('h2').length, route);
    assert.deepEqual(tags('link').filter(n => attr(n, 'rel') === 'canonical').map(n => attr(n, 'href')), [base + route]);
    assert.ok(sitemap.includes('<loc>' + base + route + '</loc>'), route);
    const schemas = tags('script').filter(n => attr(n, 'type') === 'application/ld+json').map(n => JSON.parse(text(n)));
    if (route === '/tools') {
      const list = schemas.find(obj => obj['@type'] === 'ItemList');
      assert.deepEqual(list.itemListElement.map(i => i.url).sort(), routes.slice(1).map(p => base + p).sort());
    } else {
      const guides = tags('details').filter(n => attr(n, 'data-tutorial'));
      assert.equal(guides.length, 1, route);
      const guide = [...walk(guides[0])];
      assert.ok(guide.filter(n => n.tagName === 'li').length >= 3, route);
      assert.equal(guide.some(n => attr(n, 'data-example') !== undefined),
        ['/tools/compare-towns', '/roi-calculator'].includes(route), route);
    }
    const answer = answers.get(route);
    if (answer) {
      const result = nodes.find(n => attr(n, 'data-result') !== undefined);
      assert.equal(text(result).trim(), answer.title + ' ' + answer.condition, route);
      const source = nodes.find(n => attr(n, 'data-source') !== undefined);
      assert.ok(text(source).includes(reviewed));
      assert.ok([...walk(source)].some(n => n.tagName === 'a'));
    }
  }
  assert.equal(titles.size, routes.length);
  assert.equal(descriptions.size, routes.length);
});

test('tutorial and calculator actions are distinct and counted once per page', () => {
  const calls = [];
  globalThis.window = { gtag: (...args) => calls.push(args) };
  try {
    const count = usage('simulator');
    for (const action of ['tutorial_open', 'example_open', 'complete']) {
      count(action);
      count(action);
    }
    usage('finder')('complete');
    assert.deepEqual(calls.filter(([, name]) => name !== 'mdg_tool'), [
      ['event', 'mdg_tutorial_open'],
      ['event', 'mdg_example_open'],
      ['event', 'mdg_calculator_complete'],
    ]);
    assert.equal(calls.filter(([, name]) => name === 'mdg_tool').length, 4);
  } finally {
    delete globalThis.window;
  }
});
