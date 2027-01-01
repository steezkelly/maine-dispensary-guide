import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { parse } from 'parse5';

const referral = 'https://ilgm.com?aff=8112';
const pages = [
  '/resources/buy-cannabis-seeds-maine',
  '/blog/autoflower-vs-feminized-maine-2026',
  '/blog/cannabis-clones-vs-seeds-maine-2026',
  '/blog/best-cannabis-strains-maine-outdoor-2026',
];
const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;
const text = node => node.value ?? node.childNodes?.map(text).join('') ?? '';
function* walk(node) {
  yield node;
  for (const child of node.childNodes ?? []) yield* walk(child);
}

for (const path of pages) {
  test(`Disclosed ILGM referral and consent-aware click on ${path}`, () => {
    const html = readFileSync(`dist${path}/index.html`, 'utf8');
    const nodes = [...walk(parse(html))];
    const links = nodes.filter(n => n.tagName === 'a' && /ilgm\.com/i.test(attr(n, 'href')));
    assert.equal(links.length, 1);
    const [link] = links;
    assert.equal(attr(link, 'href'), referral);
    assert.match(attr(link, 'rel'), /\bsponsored\b/);
    assert.match(attr(link, 'rel'), /\bnoopener\b/);
    assert.equal(attr(link, 'referrerpolicy'), 'strict-origin');
    const box = link.parentNode;
    assert.equal(box.tagName, 'aside');
    const before = [...walk(box)].filter(n => nodes.indexOf(n) < nodes.indexOf(link));
    assert.ok(before.some(n => n.nodeName === '#text' && /may earn a commission/.test(text(n))));
    assert.ok(before.some(n => attr(n, 'href') === '/affiliate-disclosure'));

    // Exercise the inline scripts from the built article without contacting either service.
    const scripts = nodes.filter(n => n.tagName === 'script').map(text)
      .filter(s => s.includes('window.__mdgAnalytics =') || s.includes("'affiliate_click'"));
    assert.equal(scripts.length, 2);
    const listeners = [];
    const document = {
      readyState: 'complete', createElement: () => ({}), head: { appendChild() {} },
      addEventListener(name, fn) { if (name === 'click') listeners.push(fn); },
    };
    const window = {
      location: new URL(path, 'https://preview.example'),
      navigator: {}, localStorage: { getItem: () => null },
    };
    for (const code of scripts) runInNewContext(code, { window, document, URL });
    const target = {
      tagName: 'A', getAttribute: name => attr(link, name),
      classList: { contains: name => attr(link, 'class').split(/\s+/).includes(name) },
    };
    const click = el => listeners.forEach(fn => fn({ target: el }));
    click(target);
    assert.equal(window.dataLayer, undefined);
    window.navigator.globalPrivacyControl = true;
    assert.equal(window.__mdgAnalytics.setConsent('granted'), false);
    click(target);
    assert.equal(window.dataLayer, undefined);
    window.navigator.globalPrivacyControl = false;
    assert.equal(window.__mdgAnalytics.setConsent('granted'), true);
    const events = () => window.dataLayer.filter(args => args[1] === 'affiliate_click');
    click({ tagName: 'A', getAttribute: () => null });
    assert.equal(events().length, 0);
    click({ tagName: 'SPAN', parentNode: target });
    assert.equal(events().length, 1);
    assert.deepEqual({ ...events()[0][2] }, {
      partner: 'ilgm', href: referral, is_sponsored: true, page_path: path,
    });
  });
}
