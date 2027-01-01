import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PDFDocument, PDFName } from 'pdf-lib';
import {
  programs,
  defaults,
  quick,
  project,
  annual,
  lease,
  roi,
  check,
  warnings,
} from '../../src/lib/tools/model.mjs';
import {
  towns,
  changed,
  updated,
  density,
  encode,
  decode,
  csv,
  fresh,
} from '../../src/lib/tools/files.mjs';
import {
  visit,
  work,
  limit,
  approved,
  jurisdictions,
  sources,
} from '../../src/lib/tools/rules.mjs';
import { report } from '../../src/lib/tools/report.mjs';
import data from '../../src/data/tool-towns.json' with { type: 'json' };
import storefronts from '../../src/data/tool-storefronts.json' with { type: 'json' };
import municipal from '../../src/data/tool-municipal.json' with { type: 'json' };
const sample = (args = {}) => fresh({ ...defaults, ...args });
const pair = [
  sample({ ticket: 50, margin: 50, years: 15 }),
  sample({
    town: 'south-portland',
    rent: 4500,
    ticket: 50,
    margin: 50,
    years: 15,
  }),
];
test('two-town lease difference isolates rent', () => {
  const [a, b] = pair;
  assert.equal(lease(a, b).units, 60);
  assert.equal(lease(a, { ...b, rent: 6000 }).units, 120);
  assert.equal(lease(a, { ...b, margin: 0 }).units, null);
  assert.match(project(b).warning, /Incomplete costs/);
  assert.equal(project(a).months[0].flow - project(b).months[0].flow, 1500);
});
test('coverage reconciles unique IDs and known examples', () => {
  for (const [program, c] of Object.entries(data.coverage)) {
    const ids = Object.values(towns).flatMap((t) =>
      t[program].map(([id]) => id),
    );
    assert.equal(c.rows, c.excluded + c.duplicate + c.active);
    assert.equal(c.active, ids.length);
    assert.equal(c.active, new Set(ids).size);
  }
  if (data.date === '2026-11-30') {
    assert.deepEqual(
      Object.values(data.coverage).map((c) => c.active),
      [183, 101, 263],
    );
    assert.deepEqual(
      pair.map((s) => density(s.facts)),
      ['3.92', '4.46'],
    );
    assert.deepEqual(
      pair.map((s) => Object.keys(programs).map((k) => towns[s.town][k].length)),
      [
        [27, 5, 12],
        [12, 4, 5],
      ],
    );
    assert.deepEqual(
      Object.keys(programs).map((k) => towns.houlton[k].length),
      [0, 0, 4],
    );
  }
  assert.equal(density({ population: null, count: 3 }), 'Unavailable');
  assert.doesNotMatch(
    JSON.stringify(data),
    /RESIDENTIAL|CULTIVATION_TOWN|@|LICENSE_ADDRESS/,
  );
});
test('transition from allowance to pretax', () => {
  for (const [ticket, result, units] of [
    [65, 3252, 658],
    [50, -960, 855],
  ]) {
    const q = quick({ ...defaults, ticket });
    assert.equal(q.surplus - q.gross * 0.22, result);
    assert.equal(Math.ceil(q.fixed / (ticket * 0.45 * 0.78)), units);
  }
  assert.equal(quick(defaults).surplus, 8400);
  assert.equal(quick(defaults).units, 513);
  const old = project(sample({ tax: 'custom', federal: 5148, maine: 0 }));
  assert.equal(old.business.remaining, 204880);
  assert.equal(
    project(sample({ years: 15, tax: 'custom', federal: 5148, maine: 0 }))
      .business.payback,
    124,
  );
});
for (const program of Object.keys(programs))
  test(program + ' opening, cash and payback', () => {
    for (const years of [1, 5, 15])
      assert.equal(
        project(sample({ program, years })).months.length,
        years * 12,
      );
    const r = project(sample({ program, delay: 2 }));
    assert.equal(r.months[0].rent + r.months[1].rent, 6000);
    assert.equal(r.months[0].sales + r.months[1].sales, 0);
    assert.equal(project(sample({ program })).business.payback, 48);
    assert.equal(
      project(
        sample({ program, years: 10, tax: 'custom', federal: 2000, maine: 0 }),
      ).business.payback,
      63,
    );
  });
test('business and investor returns are independent', () => {
  assert.equal(roi(150000, 170000).toFixed(1), '13.3');
  assert.equal(roi(90000, 100000).toFixed(1), '11.1');
  const s = sample({
    working: 0,
    stock: 0,
    setup: 90000,
    rent: 0,
    other: 0,
    sales: 0,
    exit: 36,
    price: 100000,
    personal: true,
    share: 30,
    contribution: 25000,
  });
  const r = project(s);
  assert.equal(r.mine.roi, 20);
  assert.equal(r.owners.roi.toFixed(1), '11.1');
  assert.deepEqual(project({ ...s, share: 100 }).owners, r.owners);
  assert.deepEqual(
    project({ ...s, share: 100, contribution: 90000 }).mine,
    r.owners,
  );
  assert.equal(project({ ...s, contribution: 0 }).mine.roi, null);
  assert.equal(project({ ...s, contribution: 0 }).mine.received, 30000);
  assert.ok(check({ ...s, share: 101 }));
  assert.ok(check({ ...s, contribution: 91000 }));
});
test('reconcile cash, principal, sale costs, payroll and stock movement', () => {
  for (const rate of [0, 7.25]) {
    const s = sample({
      loan: 60000,
      rate,
      term: 60,
      exit: 36,
      price: 200000,
      selling: 5000,
      extra: 3000,
      wages: 6000,
    });
    const { months } = project(s);
    assert.equal(months.length, 36);
    assert.equal(months[0].surplus, 2400);
    if (!rate) assert.equal(months[0].net, -1600);
    let balance = s.loan;
    for (const row of months) {
      balance -= row.principal + row.payoff;
      assert.equal(Math.round(balance * 100) || 0, Math.round(row.debt * 100));
      assert.equal(
        Math.round((row.opening + row.net) * 100),
        Math.round(row.closing * 100),
      );
    }
    const sale = months.at(-1);
    assert.equal(sale.debt, 0);
    assert.equal(
      sale.distribution,
      Math.round(
        (sale.opening +
          sale.flow +
          195000 -
          sale.payoff -
          sale.principal -
          sale.interest) *
          100,
      ) / 100,
    );
  }
});
test('tax bases, alternatives and payment timing', () => {
  const s = sample({ tax: 'adjusted', federal: 20, maine: 5 });
  const row = project(s).months[0];
  assert.equal(row.federal, 4680);
  assert.equal(row.maine, 420);
  assert.equal(project({ ...s, tax: 'limited' }).months[0].maine, 1170);
  const custom = project({
    ...s,
    tax: 'custom',
    interval: 3,
    federal: 100,
    maine: 0,
    payer: 'owners',
  });
  assert.equal(custom.months[0].ownerTax, 0);
  assert.equal(custom.months[2].ownerTax, 300);
  assert.equal(custom.months[2].storeTax, 0);
  assert.match(warnings({ ...s, maine: null }), /Incomplete taxes/);
  assert.doesNotMatch(warnings({ ...s, maine: 0 }), /Incomplete taxes/);
});
test('each storefront resolves to one active adult-use license in its town', () => {
  const entries = Object.entries(storefronts.licenses);
  assert.equal(entries.length + Object.keys(storefronts.townOnly).length, data.coverage.au.active);
  if (data.date === '2026-11-30') {
    assert.equal(entries.length, 175);
    assert.equal(new Set(entries.map(([, v]) => v.town)).size, 62);
  }
  for (const [id, site] of entries) {
    assert.equal(
      towns[site.town].au.filter(([key]) => key === id).length,
      1,
      id,
    );
    assert.ok(
      site.address && site.operator && site.source.startsWith('https://'),
    );
    assert.ok(['operator', 'e911'].includes(site.geocoder));
    if (site.sourceType === 'filing') {
      assert.equal(new URL(site.source).hostname,
        id === 'AMS1530' ? 'content.civicplus.com' : 'www.lewistonmaine.gov');
    }
    if (site.sourceType === 'supplier') {
      assert.ok(['www.kalikori.me', 'www.greentrapcannabis.com'].includes(new URL(site.source).hostname));
      assert.equal(site.geocoder, 'e911');
    }
    const [lat, lon] = site.point;
    assert.ok(lat > 42.9 && lat < 47.6 && lon > -71.2 && lon < -66.8);
    const [y, x] = towns[site.town].point;
    assert.ok(Math.hypot(lat - y, lon - x) < 0.35, id);
  }
});
test('each adult-use license has exactly one precision and town-only records cannot supply street coordinates', () => {
  const { licenses, townOnly } = storefronts;
  const ids = Object.values(towns).flatMap(t => t.au.map(([id]) => id));
  assert.deepEqual([...Object.keys(licenses), ...Object.keys(townOnly)].sort(), ids.sort());
  for (const [id, entry] of Object.entries(townOnly)) {
    assert.deepEqual(Object.keys(entry).sort(), ['address', 'note', 'reason', 'source', 'town']);
    assert.ok(entry.note.trim());
    assert.equal(new URL(entry.source).protocol, 'https:');
    assert.ok(towns[entry.town].au.some(([key]) => key === id));
    assert.ok(entry.address && towns[entry.town].point);
    assert.ok(['street','multiple','unit','conflict','unconfirmed','unlocated','divergent'].includes(entry.reason));
  }
});
test('Eliot adult-use pins retain their program-specific address evidence', () => {
  if (data.date !== '2026-11-30') return;
  const { AMS1439: og, AMS1742: auraz } = storefronts.licenses;
  assert.deepEqual([og.geocoder, og.address, og.point], ['operator', '18 American Way', [43.13529, -70.7758756]]);
  assert.match(og.source, /eliot-me-rec-menu/);
  assert.deepEqual([auraz.geocoder, auraz.address, auraz.point], ['e911', '32 Brook Rd Bldg 1 Unit B', [43.133552, -70.779732]]);
});
test('the two Old Port address discrepancies have different evidence', () => {
  if (data.date !== '2026-11-30') return;
  assert.equal(storefronts.licenses.AMS236.alternateAddress, '3 Market Street');
  assert.equal(storefronts.licenses.AMS236.address, '145 Commercial St');
  assert.equal(storefronts.townOnly.AMS1774.reason, 'conflict');
});
test('municipal references are scoped to the matching town and program', () => {
  assert.equal(Object.keys(municipal.towns).length, 21);
  for (const [town, item] of Object.entries(municipal.towns)) {
    assert.ok(towns[town] && item.source.startsWith('https://') && item.note);
    for (const program of Object.keys(programs)) {
      const s = sample({ town, program });
      assert.equal(s.initialLocal, null);
      assert.equal(s.local, null);
      assert.deepEqual(
        [s.facts.initialLocal, s.facts.local],
        item.rates[program] ?? [null, null],
      );
    }
  }
  assert.equal(sample({ town: 'south-portland' }).facts.local, 1400);
  assert.equal(
    sample({ town: 'south-portland', program: 'cg' }).facts.local,
    null,
  );
  assert.equal(sample({ town: 'auburn' }).facts.initialLocal, 5775);
  assert.equal(sample({ town: 'rockland' }).facts.local, null);
});
test('one-time municipal costs do not repeat or stack with renewals', () => {
  const s = sample({ town: 'brewer', application: 250, annual: 2500 });
  s.initialLocal = s.facts.initialLocal;
  s.local = s.facts.local;
  const { months } = project(s);
  assert.equal(months[0].fees, 5750);
  assert.equal(months[1].fees, 0);
  assert.equal(months[12].fees, 3500);
  assert.match(csv([s]), /localFirstYear,localRenewal,localReviewed/);
  assert.deepEqual(decode(encode([s]))[0], s);
  s.local = 1500;
  s.facts.initialLocal = s.initialLocal = 3500;
  assert.ok(changed(s));
  assert.equal(updated(s).initialLocal, 3000);
  assert.equal(updated(s).local, 1500);
  assert.equal(s.initialLocal, 3500);
});
test('prior v1 files retain the old annual payment in month one', () => {
  const old = sample({ local: 321 });
  delete old.initialLocal;
  for (const k of ['initialLocal', 'local', 'localDate']) delete old.facts[k];
  const [s] = decode(encode([old]));
  assert.ok(changed(s));
  assert.equal(project(s).months[0].fees, 321);
  assert.equal(project(s).months[12].fees, 321);
  assert.equal(updated(s).initialLocal, 321);
});
test('adult-use renewal includes the annual application with no monthly duplication', () => {
  const s = sample({ town: 'waterville', years: 3 });
  for (const k of ['annual', 'application', 'renewal', 'initialLocal', 'local'])
    s[k] = s.facts[k];
  assert.deepEqual(
    project(s)
      .months.filter((row) => row.fees)
      .map((row) => [row.month, row.fees]),
    [
      [1, 8250],
      [13, 7750],
      [25, 7750],
    ],
  );
  assert.doesNotMatch(warnings(s), /Incomplete/);
  assert.match(warnings({ ...s, renewal: null }), /Incomplete costs/);
  assert.doesNotMatch(
    warnings({ ...s, renewal: null, exit: 12 }),
    /Incomplete costs/,
  );
  assert.equal(sample({ program: 'med' }).facts.renewal, null);
  assert.match(csv([s]), /stateRenewalApplication/);
});
test('existing v1 state fees change only when a saved schedule is refreshed', () => {
  const s = sample({ annual: 2500, application: 250 });
  delete s.renewal;
  delete s.facts.renewal;
  const [old] = decode(encode([s]));
  assert.ok(changed(old));
  assert.equal(project(old).months[12].fees, 2500);
  assert.equal(project(updated(old)).months[12].fees, 2750);
  assert.equal(updated({ ...old, application: 325 }).renewal, null);
  assert.equal(updated({ ...old, renewal: 125 }).renewal, 125);
  assert.throws(() => decode(encode([{ ...old, renewal: -1 }])));
});
test('municipal opening references keep disputed renewals blank', () => {
  for (const [town, first, later] of [
    ['auburn', 5775, null],
    ['waterville', 5500, 5000],
    ['ellsworth', 10100, 10100],
    ['wiscasset', 5500, 5500],
    ['sanford', 22500, 22500],
    ['rockland', 2650, null],
    ['old-orchard-beach', 8000, null],
    ['presque-isle', null, null],
    ['bath', null, null],
    ['biddeford', null, null],
  ]) {
    const { facts } = sample({ town });
    assert.deepEqual([facts.initialLocal, facts.local], [first, later], town);
  }
  assert.equal(
    sample({ town: 'auburn', program: 'med' }).facts.initialLocal,
    6025,
  );
  assert.equal(
    sample({ town: 'ellsworth', program: 'med' }).facts.initialLocal,
    1100,
  );
});
test('tax scenarios disclose limits, shortfalls and final partial settlements', () => {
  const s = sample({
    tax: 'custom',
    interval: 3,
    payer: 'owners',
    federal: 100,
    maine: 20,
    exit: 5,
    payout: 0,
  });
  const r = project(s);
  assert.deepEqual(
    r.months.map((row) => row.ownerTax),
    [0, 0, 360, 0, 240],
  );
  assert.match(r.warning, /taxes exceed/);
  assert.match(project(sample({ sales: 0 })).warning, /Funding gap/);
  assert.match(warnings(sample({ tax: 'ordinary' })), /Hypothetical/);
  assert.equal(
    project(sample({ sales: 0, tax: 'ordinary', federal: 21, maine: 5 }))
      .months[0].federal,
    0,
  );
});
test('worker checks and sample periods reference their separate rules', () => {
  assert.match(limit('au', 'samples').condition, /any 24 hours/);
  assert.match(limit('au', 'samples').condition, /two samples/);
  assert.ok(limit('au', 'day').refs.includes('cart'));
  assert.match(
    work({ program: 'au', role: 'principal', stage: 'active' }).steps.join(' '),
    /criminal history/,
  );
  assert.match(
    work({ program: 'medical', role: 'assistant', stage: 'legacy' }).steps.join(
      ' ',
    ),
    /\$20/,
  );
  assert.ok(limit('medical', 'possession').refs.includes('restrictions'));
});
test('portable files recalculate and isolate outdated fees', () => {
  const raw = encode(pair);
  assert.deepEqual(decode(raw).map(project), pair.map(project));
  for (const bad of [
    '{',
    raw.replace('"version": 1', '"version": 2'),
    raw.replace('portland', '__proto__'),
    raw.replace('2027-01', 'bad'),
    raw.replace('"sales": 800', '"sales": null'),
  ])
    assert.throws(() => decode(bad));
  const old = decode(raw.replace('2026-12-30', '2024-01-01'))[0];
  assert.ok(changed(old));
  assert.ok(!changed(updated(old)));
  assert.ok(changed(old));
});
test('CSV and annual totals agree, personal column opt-in, early sale truncates', () => {
  const text = csv(pair);
  assert.equal(text.split('\n').length, 361);
  assert.match(text, /Incomplete costs/);
  assert.doesNotMatch(text, /personalPayout/);
  assert.match(csv(pair, true), /personalPayout/);
  assert.equal(
    csv([pair[0], { ...pair[1], exit: 36 }]).split('\n').length,
    217,
  );
  const r = project(pair[0]);
  assert.equal(annual(r.months)[0].closing, r.months[11].closing);
  assert.equal(annual(r.months)[0].sales, 480000);
});
test('Text projections label each year and keep personal returns opt-in', async () => {
  const store = { ...pair[0], personal: true, contribution: 0 };
  const text = await report([store], false, 'text');
  assert.equal(text.match(/^Year: /gm).length, store.years);
  assert.equal(text.match(/^Closing cash: /gm).length, store.years);
  assert.doesNotMatch(text, /My share|Personal cash contribution/);
  assert.match(
    await report([store], true, 'text'),
    /Personal cash contribution/,
  );
});
test('PDF supports both full projections and negative cash', async () => {
  const doc = await PDFDocument.load(
    await report([
      pair[0],
      { ...pair[1], town: 'carrabassett-valley', sales: 0 },
    ]),
  );
  assert.equal(doc.getPageCount(), 3);
  const read = (dict, key) => dict.lookup(PDFName.of(key));
  const array = (value) =>
    value.asArray().map((ref) => doc.context.lookup(ref));
  const children = (element) => array(read(element, 'K'));
  const role = (element) => read(element, 'S').toString();
  assert.equal(read(read(doc.catalog, 'MarkInfo'), 'Marked').asBoolean(), true);
  assert.equal(read(doc.catalog, 'Lang').decodeText(), 'en-US');
  const metadata = read(doc.catalog, 'Metadata');
  assert.match(metadata.getContentsString(), /<pdfuaid:part>1<\/pdfuaid:part>/);
  assert.match(
    metadata.getContentsString(),
    /Maine Dispensary Guide financial projection/,
  );
  const fonts = read(read(doc.getPage(0).node, 'Resources'), 'Font');
  assert.ok(fonts.keys().length >= 2);
  for (const key of fonts.keys()) {
    const font = fonts.lookup(key);
    const [cid] = array(read(font, 'DescendantFonts'));
    assert.ok(
      read(read(cid, 'FontDescriptor'), 'FontFile2').getContentsSize() > 0,
    );
    assert.ok(read(font, 'ToUnicode').getContentsSize() > 0);
  }
  const root = read(doc.catalog, 'StructTreeRoot');
  const [document] = children(root);
  assert.equal(role(document), '/Document');
  const parts = children(document);
  assert.equal(role(parts[0]), '/H1');
  const tables = parts.filter((part) => role(part) === '/Table');
  assert.equal(tables.length, 2);
  for (const table of tables) {
    const rows = children(table);
    assert.equal(rows.length, 16);
    rows.forEach((row, index) => {
      assert.equal(role(row), '/TR');
      const cells = children(row);
      assert.equal(cells.length, 7);
      cells.forEach((cell, column) => {
        if (index && column) return assert.equal(role(cell), '/TD');
        assert.equal(role(cell), '/TH');
        assert.equal(
          read(read(cell, 'A'), 'Scope').toString(),
          index ? '/Row' : '/Column',
        );
      });
    });
  }
  const figures = parts.filter((part) => role(part) === '/Figure');
  assert.equal(figures.length, 2);
  assert.match(read(figures[1], 'Alt').decodeText(), /Year 15, -\$/);
  const mapping = array(read(read(root, 'ParentTree'), 'Nums'));
  doc.getPages().forEach(({ node }, index) => {
    assert.equal(read(node, 'StructParents').asNumber(), index);
    assert.equal(mapping[index * 2].asNumber(), index);
    const parents = array(mapping[index * 2 + 1]);
    assert.ok(parents.length > 0);
    parents.forEach((parent, id) =>
      assert.ok(
        children(parent).some(
          (item) =>
            read(item, 'Pg') === node && read(item, 'MCID').asNumber() === id,
        ),
      ),
    );
  });
});
test('changing to principal changes the live answer even when the IIC route is unchanged', () => {
  const plan = { program: 'au', stage: 'new' };
  const employee = work({ ...plan, role: 'handle' });
  const principal = work({ ...plan, role: 'principal' });
  assert.equal(employee.title, principal.title);
  assert.match(principal.condition, /principal background check/);
  assert.doesNotMatch(employee.condition, /principal background check/);
});
test('worker renewal, uncertainty, visiting and purchase branches', () => {
  const plan = { program: 'medical', role: 'assistant', stage: 'active' };
  assert.match(work(plan).title, /Renew/);
  assert.match(work({ ...plan, stage: 'expired' }).title, /Apply/);
  assert.match(
    work({ ...plan, expiry: '2025-01-01' }, '2026-01-01').title,
    /Apply/,
  );
  assert.match(
    work({ program: 'au', role: 'handle', stage: 'new' }).title,
    /IIC/,
  );
  assert.match(
    work({ program: 'au', role: 'other', access: 'no' }).title,
    /Confirm/,
  );
  assert.equal(jurisdictions.length, 51);
  assert.equal(approved.length, 29);
  assert.match(visit('Alaska').condition, /cannot establish/);
  assert.match(visit('Ohio').title, /absent/);
  assert.match(visit('').title, /Verify/);
  assert.match(limit('au', 'day').condition, /samples/);
  assert.match(limit('medical', 'cart').title, /transaction/);
  assert.match(limit('visitor', 'cart').title, /15 days/);
  for (const [, url] of Object.values(sources))
    assert.match(url, /^https:.*maine.gov\//);
});
test('route policy and legacy embed privacy', () => {
  const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  assert.deepEqual(
    config.redirects.find((r) => r.source === '/maine-cannabis-tools'),
    { source: '/maine-cannabis-tools', destination: '/tools', permanent: true },
  );
  const permission = config.headers.filter((h) =>
    h.headers.some((i) => i.value.includes('geolocation=(self)')),
  );
  assert.deepEqual(
    permission.map((h) => h.source),
    ['/find-a-dispensary'],
  );
  assert.match(
    JSON.stringify(config.headers.find((h) => h.source.startsWith('/embed'))),
    /frame-ancestors 'self'/,
  );
  const embed = fs.readFileSync('src/pages/embed/roi-calculator.astro', 'utf8');
  assert.doesNotMatch(embed, /postMessage|pushState|gtag\(/);
  assert.match(embed, /noindex/);
});
