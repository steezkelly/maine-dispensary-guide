import { check, defaults, project } from '../../src/lib/tools/model.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { parse } from 'parse5';

const read = path => readFileSync('dist/' + path + '/index.html', 'utf8');

// Run only the calculator from the local static build, with the IDs and defaults it shipped.
function calculator(path, signature) {
  const fields = {};
  let script;
  function visit(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name, attr.value]));
    if (attrs.id) {
      fields[attrs.id] = {
        valueAsNumber: Number(attrs.value), dataset: { label: attrs['data-label'] },
        validity: { stepMismatch: false },
        setAttribute(key, value) { this[key] = value; },
        addEventListener(event, handler) { this[event] = handler; },
      };
    }
    if (node.tagName === 'script' && node.childNodes[0]?.value.includes(signature)) {
      script = node.childNodes[0].value;
    }
    node.childNodes?.forEach(visit);
  }
  visit(parse(read(path)));
  assert.ok(script);
  const document = { getElementById: id => fields[id], addEventListener(event, handler) {
    if (event === 'DOMContentLoaded') handler();
  }};
  runInNewContext(script, { document });
  return { fields, result: id => fields[id].textContent, change(id, value) {
    fields[id].valueAsNumber = value;
    fields[id].input();
  }};
}

test('ROI distinguishes surplus, shortfall, break-even and zero investment', () => {
  // Reproduce the legacy example with the simulator's effective gross margin.
  const s = { ...defaults, setup: 400000, stock: 0, working: 0, reserve: 0,
    margin: 35.1, rent: 0, other: 15000 };
  assert.match(read('roi-calculator'), /\$3,252/);
  const initial = project(s);
  assert.equal(initial.surplus, 3252);
  assert.equal(initial.revenue * 12, 624000);
  assert.equal(initial.business.payback, null);
  assert.equal(project({ ...s, setup: 100000 }).business.payback, 31);
  assert.equal(project({ ...s, setup: 100000, margin: 45 }).business.payback, 12);
  assert.match(read('roi-calculator'), /31 months/);
  s.setup = 3000;
  assert.equal(project(s).business.payback, 1);
  s.ticket = 50;
  assert.equal(project(s).surplus, -960);
  assert.equal(project(s).business.payback, null);
  s.other = 14040;
  assert.equal(project(s).surplus, 0);
  s.setup = 0;
  assert.equal(project(s).business.invested, 0);
  assert.equal(project(s).business.payback, null);
  for (const [id, value] of [['setup', -1], ['ticket', NaN], ['other', Infinity]]) {
    const fields = new Set();
    const invalid = { ...s, [id]: value };
    assert.ok(check(invalid, fields));
    assert.ok(fields.has(id));
    assert.throws(() => project(invalid));
    assert.equal(check({ ...s, [id]: 100 }), '');
  }
});

test('startup budget and business plan link to one working payback model', () => {
  const costs = read('guides/maine-dispensary-costs');
  assert.ok(costs.includes('href="#startup-budget"') && costs.includes('id="startup-budget"'));
  assert.match(costs, /id="startup-budget".*?<table.*?>Upfront<.*?>Monthly<.*?<\/table>/s);
  assert.ok(costs.includes('id="print-budget"'));
  for (const page of [costs, read('guides/maine-dispensary-business-plan')]) {
    assert.ok(page.includes('href="/roi-calculator#calculator"'));
  }
  assert.ok(read('roi-calculator').includes('id="calculator"'));
});

test('operator costs cannot change the receipt and invalid prices clear both results', () => {
  const { result, change, fields } = calculator('maine-cannabis-tax-calculator', 'function recalc()');
  assert.equal(result('consumerTotal'), '$114.00');
  assert.equal(result('federalTax'), '$7,560');
  assert.equal(result('afterTax'), '$13,940');
  change('retailPrice', 50);
  assert.equal(result('salesTax'), '$7.00');
  assert.equal(result('consumerTotal'), '$57.00');
  assert.equal(result('federalTax'), '$0');
  change('wholesaleCost', -1);
  assert.equal(result('consumerTotal'), '$57.00');
  assert.equal(result('afterTax'), '—');
  change('wholesaleCost', 20);
  change('retailPrice', NaN);
  assert.equal(result('consumerTotal'), '—');
  assert.equal(result('afterTax'), '—');
  assert.equal(fields.retailPrice['aria-invalid'], 'true');
  change('retailPrice', 0);
  assert.equal(result('consumerTotal'), '$0.00');
  assert.equal(result('effectiveRate'), '—');
  assert.equal(result('operator-error'), '');
});

test('guide routes shoppers and operators to distinct sections and statistics identify periods', () => {
  const guide = read('guides/maine-cannabis-taxes-2026');
  const tax = read('maine-cannabis-tax-calculator');
  for (const id of ['retail', 'operator']) {
    assert.ok(guide.includes('href="/maine-cannabis-tax-calculator#' + id + '"'));
    assert.ok(tax.includes('id="' + id + '"'));
  }
  assert.ok(tax.indexOf('id="consumerTotal"') < tax.indexOf('id="operator"'));
  assert.ok(tax.indexOf('id="operator"') < tax.indexOf('id="wholesaleCost"'));
  const stats = read('market-stats');
  for (const id of ['headline-numbers', 'multi-year', 'november-licenses']) {
    assert.ok(stats.includes('href="#' + id + '"') && stats.includes('id="' + id + '"'));
  }
  assert.match(stats, /2025 sales[\s\S]*January–June 2026 sales[\s\S]*preliminary[\s\S]*November 30, 2026 licenses/);
});

test('search titles render without truncation', () => {
  for (const [path, ending] of [
    ['market-stats', 'Sales and Licenses'],
    ['roi-calculator', 'Break-Even and Payback'],
    ['maine-cannabis-tax-calculator', 'Retail Tax and §280E'],
    ['guides/maine-cannabis-taxes-2026', 'Retail, Medical and Business'],
  ]) assert.ok(read(path).includes(ending + '</title>'), path);
});
