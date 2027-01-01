import storefronts from '../../data/tool-storefronts.json' with { type: 'json' };
import data from '../../data/tool-towns.json' with { type: 'json' };
import outline from '../../data/maine-outline.json' with { type: 'json' };
import { programs } from './model.mjs';
import { usage } from './usage.mjs';
const count = usage('finder');
const records = [];
const labels = new Map();
const reasons = {
  street: 'Street names differ between the license and address records.',
  multiple: 'Sources disagree on the building number.',
  divergent: 'Published map points disagree on the location.',
  unit: 'The unit numbers disagree.',
  conflict: 'The operator lists a different address.',
  unconfirmed: 'The business at this address needs confirmation.',
  unlocated: 'No unique building location was confirmed.',
};
for (const [town, t] of Object.entries(data.towns)) {
  const aliases = Object.keys(data.aliases).filter(
    (a) => data.aliases[a] === t.name,
  );
  labels.set(town, t.name);
  for (const program of Object.keys(programs))
    for (const [id, name] of t[program]) {
      const candidate = storefronts.licenses[id];
      const site =
        program === 'au' && candidate?.town === town ? candidate : null;
      const pending = program === 'au' ? storefronts.townOnly[id] : null;
      const label =
        (site ? site.operator + ' · ' : '') +
        (name || programs[program]) +
        ' · ' +
        id;
      labels.set(id, label);
      records.push({
        town,
        t,
        id,
        label,
        program,
        pin: site ? id : town,
        point: site?.point ?? t.point,
        site,
        pending,
        search: [label, site?.address ?? pending?.address, site?.alternateAddress, t.name, ...aliases]
          .join(' ')
          .toLowerCase(),
      });
    }
}
const el = (id) => document.getElementById(id);
const msg = el('geo-status');
const storage = 'mdg:places';
let saved = [],
  pin = '',
  distances = new Map();
function node(tag, text) {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
}
function action(text, fn) {
  const b = node('button', text);
  b.onclick = fn;
  return b;
}
function toggle(id) {
  const next = saved.includes(id)
    ? saved.filter((v) => v !== id)
    : [...saved, id];
  try {
    localStorage.setItem(storage, JSON.stringify(next));
    saved = next;
    const list = el('favorites');
    const index = [...list.querySelectorAll('button')].indexOf(
      document.activeElement,
    );
    favorites();
    for (const b of document.querySelectorAll('[data-save]'))
      if (b.dataset.save === id) labelSave(b, id);
    if (index >= 0) {
      const buttons = list.querySelectorAll('button');
      (
        buttons[index] ??
        buttons[buttons.length - 1] ??
        list.parentElement.querySelector('summary')
      ).focus();
    }
  } catch {
    msg.textContent = 'Storage unavailable. You can still search.';
  }
}
function favorites() {
  el('favorites').replaceChildren(
    ...saved.map((id) => {
      const p = node(
        'p',
        labels.get(id) ?? 'Record no longer listed. Review this save.',
      );
      if (labels.has(id))
        p.append(
          ' ',
          action('View', () => {
            el('lookup').value = data.towns[id]?.name ?? id;
            el('filter').value = '';
            reset();
            el('results').focus();
          }),
        );
      p.append(
        ' ',
        action('Remove', () => toggle(id)),
      );
      for (const b of p.querySelectorAll('button'))
        b.setAttribute(
          'aria-label',
          b.textContent + ' ' + (labels.get(id) ?? id),
        );
      return p;
    }),
  );
}
function labelSave(b, id) {
  b.textContent = saved.includes(id) ? 'Unsave' : 'Save';
  b.setAttribute('aria-label', b.textContent + ' ' + labels.get(id));
}
function save(id) {
  const b = action('', () => {
    if (
      saved.includes(id) ||
      confirm(
        'Save public ID ' +
          id +
          ' on this device? Others using this browser can see it.',
      )
    )
      toggle(id);
  });
  b.dataset.save = id;
  labelSave(b, id);
  return b;
}
function miles([lat, lon], [toLat, toLon]) {
  const r = Math.PI / 180;
  const a =
    Math.sin(((toLat - lat) * r) / 2) ** 2 +
    Math.cos(lat * r) *
      Math.cos(toLat * r) *
      Math.sin(((toLon - lon) * r) / 2) ** 2;
  return 7918 * Math.asin(Math.sqrt(Math.min(1, a)));
}
function map(groups) {
  const svg = el('maine');
  const shape = (tag, attrs) => {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    svg.append(n);
    return n;
  };
  svg.replaceChildren();
  shape('path', {
    d: outline,
    fill: '#fffcf2',
    stroke: '#739787',
    'stroke-width': 0.7,
  });
  for (const [id, [row]] of groups) {
    if (!row.point) continue;
    const [lat, lon] = row.point;
    const x = (lon + 71.2) * 70,
      y = (47.6 - lat) * 100;
    const target = row.site
      ? shape('path', { d: `M${x} ${y - 5}l5 5 -5 5 -5 -5Z`, fill: '#a8491c' })
      : shape('circle', {
          cx: x,
          cy: y,
          r: 3.6,
          fill: '#14503c',
          stroke: 'white',
          'stroke-width': 0.75,
        });
    const title = document.createElementNS(svg.namespaceURI, 'title');
    title.textContent = row.site ? row.label + ' · ' + row.site.address : row.t.name + ' · town reference';
    target.append(title);
    target.style.cursor = 'pointer';
    target.onclick = () => {
      pin = id;
      render();
      el('results').focus();
    };
  }
}
function render() {
  const search = el('lookup').value.trim().toLowerCase(),
    program = el('filter').value;
  const selected = (r) => {
    if (program === 'sites') return Boolean(r.site);
    if (program === 'town-only') return Boolean(r.pending);
    return !program || program === r.program;
  };
  const rows = records.filter(
    (r) => (!pin || pin === r.pin) && selected(r) && r.search.includes(search),
  );
  rows.sort(
    (a, b) =>
      (distances.get(a.pin) ?? Infinity) - (distances.get(b.pin) ?? Infinity),
  );
  const groups = new Map();
  for (const row of rows) {
    if (!groups.has(row.pin)) groups.set(row.pin, []);
    groups.get(row.pin).push(row);
  }
  el('reset-pin').hidden = !pin;
  const quantity = (n, noun) => n + ' ' + noun + (n === 1 ? '' : 's');
  const resultCount = [
    quantity(rows.length, 'record'),
    quantity(rows.filter((r) => r.site).length, 'storefront'),
    quantity([...groups.values()].filter(([r]) => r.point).length, 'marker'),
    rows.filter((r) => !r.point).length + ' list only',
  ].join(' · ');
  if (el('matches').textContent !== resultCount)
    el('matches').textContent = resultCount;
  const out = el('results');
  out.replaceChildren();
  if (!rows.length) {
    out.append(
      node(
        'p',
        program === 'sites'
          ? 'No verified address matches. Try all adult-use records or a nearby town.'
          : 'No matches in this program. Choose a nearby town or change the search.',
      ),
    );
    const t = Object.values(data.towns).find(
      (t) => t.name.toLowerCase() === search,
    );
    if (t?.point) {
      const nearby = [
        ...new Set(
          records.filter((r) => r.t.point && selected(r)).map((r) => r.t),
        ),
      ].sort((a, b) => miles(t.point, a.point) - miles(t.point, b.point));
      for (const town of nearby.slice(0, 3))
        out.append(
          action(town.name, () => {
            el('lookup').value = town.name;
            reset();
          }),
          ' ',
        );
    }
  }
  for (const [id, items] of groups) {
    const r = items[0],
      distance = distances.get(id);
    const box = document.createElement('details');
    const label = r.site
      ? 'Building · ' + r.site.address
      : r.point
        ? 'Town only'
        : 'List only';
    box.append(
      node(
        'summary',
        r.t.name +
          ' · ' +
          items.length +
          ' · ' +
          label +
          (distance == null ? '' : ' · ~' + distance.toFixed(1) + ' mi'),
      ),
    );
    box.open = groups.size < 4;
    const a = node('a', 'Compare ' + r.t.name);
    a.href = '/tools/compare-towns?town=' + r.town;
    box.append(a, ' ', save(r.town));
    if (!pin && r.point) {
      box.append(
        ' ',
        action('Show on map', () => {
          pin = id;
          render();
          el('reset-pin').focus();
        }),
      );
      box.lastElementChild.setAttribute(
        'aria-label',
        'Show on map ' + labels.get(id),
      );
    }
    for (const item of items) {
      const p = node('p', item.label + ' · ' + programs[item.program] + ' ');
      if (item.site) {
        const label = {
          filing: 'Check municipal filing',
          supplier: 'Check supplier directory',
          directory: 'Check business directory',
          report: 'Check store opening report',
        }[item.site.sourceType] ?? 'Check operator address';
        if (item.site.note) p.append(item.site.note + ' ');
        const source = node('a', label);
        source.href = item.site.source;
        source.setAttribute(
          'aria-label',
          label + ' for ' + item.label,
        );
        p.append(source, ' ');
      }
      if (item.pending) {
        p.append('OCP address on file (Nov 2026) · ' + item.pending.address +
          '. ' + reasons[item.pending.reason] + ' The marker and distance refer to the town. ');
        const source = node('a', 'Check the state license');
        source.href = 'https://www1.maine.gov/dafs/ocp/open-data/adult-use/licensee-search';
        p.append(source, ' ');
      }
      p.append(save(item.id));
      box.append(p);
    }
    out.append(box);
  }
  try {
    map(groups);
  } catch {
    el('maine').hidden = true;
    msg.textContent = 'Map unavailable. All matches remain listed.';
  }
}
function reset() {
  count('start');
  pin = '';
  el('results').scrollTop = 0;
  render();
  if (el('results').querySelector('details')) count('complete');
}
el('lookup').oninput = el('filter').onchange = reset;
el('reset-pin').onclick = () => {
  reset();
  el('lookup').focus();
};
el('locate').onclick = () => {
  count('start');
  const fail = () =>
    (msg.textContent =
      'Location unavailable. Search by town or business instead.');
  if (!navigator.geolocation) return fail();
  msg.textContent = 'Waiting for location…';
  try {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const next = new Map();
        for (const r of records)
          if (r.point)
            next.set(
              r.pin,
              miles([coords.latitude, coords.longitude], r.point),
            );
        distances = next;
        msg.textContent = 'Sorted by approximate distance.';
        reset();
      },
      fail,
      { timeout: 10000, maximumAge: 0, enableHighAccuracy: false },
    );
  } catch {
    fail();
  }
};
try {
  saved = JSON.parse(localStorage.getItem(storage) || '[]').filter(
    (v) => typeof v === 'string',
  );
  favorites();
} catch {}
render();
