import {
  defaults,
  programs,
  options,
  range,
  integer,
  project,
  check,
  money,
  percent,
  annual,
  lease,
} from './model.mjs';
import {
  csv,
  download,
  encode,
  decode,
  towns,
  localSource,
  density,
  changed,
  fresh,
  updated,
} from './files.mjs';
import { usage } from './usage.mjs';
const el = (id) => document.getElementById(id);
const compare = el('calculator').dataset.compare === 'true';
const count = usage(compare ? 'towns' : 'simulator');
const town =
  new URLSearchParams(location.search).get('town') ?? location.hash.slice(1);
const first = fresh({
  ...defaults,
  ...(compare ? { ticket: 50, margin: 50 } : {}),
  town: Object.hasOwn(towns, town) ? town : 'portland',
});
let list = compare
  ? [
      first,
      fresh({
        ...first,
        town: first.town === 'south-portland' ? 'portland' : 'south-portland',
        rent: 4500,
      }),
    ]
  : [first];
const names = Object.fromEntries(
  Object.entries(towns).map(([id, t]) => [id, t.name]),
);
const fields = {
  start: 'First month of expenses',
  years: 'Projection years',
  town: 'Town',
  program: 'Retail program',
  sales: 'Transactions / month',
  ticket: 'Average sale before sales tax ($)',
  margin: 'Gross margin (%)',
  rent: 'Monthly rent ($)',
  other: 'Other monthly costs incl. staff ($)',
  wages: 'Owner wages / month ($)',
  setup: 'Setup ($)',
  stock: 'Opening stock ($)',
  working: 'Working cash ($)',
  extra: 'Extra inventory / month ($)',
  application: 'State application ($)',
  annual: 'State annual license or registration ($)',
  renewal: 'State renewal application ($)',
  initialLocal: 'Local first year, including application ($)',
  local: 'Local annual renewal ($)',
  delay: 'Months before opening',
  ramp: 'Months to full sales',
  season: 'Seasonal swing (%)',
  growth: 'Sales growth / year (%)',
  inflation: 'Expense growth / year (%)',
  loan: 'Loan ($)',
  rate: 'Annual interest (%)',
  term: 'Term (months)',
  reserve: 'Cash reserve ($)',
  payout: 'Available cash distributed (%)',
  exit: 'Sale month (0 for none)',
  price: 'Sale price ($)',
  selling: 'Selling costs ($)',
  tax: 'Income tax assumption',
  payer: 'Taxpayer',
  interval: 'Payment interval',
  contribution: 'My cash invested ($)',
  share: 'My payout (%)',
};
function inputs(s, keys) {
  return (
    '<div class="fields">' +
    keys
      .split(' ')
      .map((k) => {
        const opts = k === 'town' ? names : options[k];
        const label =
          fields[k] ??
          (k === 'maine' ? 'Maine' : 'Federal') +
            (s.tax === 'custom' ? ' ($ / month)' : ' rate (%)');
        const [min, max] = k === 'start' ? ['2000-01', '2099-12'] : range(k, s);
        const control = opts
          ? `<select data-key="${k}">${Object.entries(opts)
              .map(
                ([v, name]) =>
                  `<option value="${v}" ${String(s[k]) === v ? 'selected' : ''}>${name}</option>`,
              )
              .join('')}</select>`
          : `<input autocomplete="off" data-key="${k}" type="${k === 'start' ? 'month' : 'number'}" min="${min}" max="${max}" step="${k === 'start' || integer.includes(k) ? 1 : 0.01}" value="${s[k] ?? ''}" ${defaults[k] === null ? 'placeholder="Unknown"' : 'required'}>`;
        const hint = k === 'margin'
          ? 'Share of sales left after inventory cost. Keeping $25 of a $50 sale means 50%.'
          : k === 'setup' ? 'Exclude opening stock, working cash and fees entered separately.' : '';
        return `<label>${label}${hint ? `<small>${hint}</small>` : ''}${control}</label>`;
      })
      .join('') +
    '</div>'
  );
}
const group = (label, content) =>
  `<details><summary>${label}</summary>${content}</details>`;
el('calculator').addEventListener('click', event => {
  const target = event.target.closest('[data-jump]')?.dataset.jump;
  if (!target) return;
  const section = target === 'files' ? el('files').querySelector('summary') : el(target);
  if (target === 'files') el('files').open = true;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ block: 'start', behavior: 'instant' });
});
function render() {
  el('period').innerHTML = inputs(list[0], 'start years');
  el('budgets').innerHTML = list
    .map(
      (s, i) => `<section data-index="${i}" aria-label="Budget ${i + 1}">
 <h2 id="budget-${i}" tabindex="-1">Budget ${i + 1}</h2>
 <div class="tool-links">
   <button type="button" data-jump="brief-${i}">Break-even</button>
   <button type="button" data-jump="projection-${i}">ROI &amp; payback</button>
   ${list.length === 2 ? '<button type="button" data-jump="difference">Rent comparison</button>' : ''}
 </div>
 ${inputs(s, 'town program')}<div class="town-stats"></div>
 <details><summary>Local authorization and fees</summary><div class="facts"></div></details>
 <h3>Your monthly estimates</h3>${inputs(s, 'rent sales ticket margin other wages')}
 <div id="brief-${i}" class="brief" role="status" tabindex="-1"></div>
 ${group('Startup, inventory and fees', inputs(s, 'setup stock working extra application annual renewal initialLocal local') + '<p>Blank fees are excluded. Enter zero only if confirmed. Month 1 includes the initial application, annual license and local first year. Every 12 months after that, we charge the renewal application, annual license and local renewal.</p><button data-fee>Use available OCP fees</button> <button data-municipal>Use local fees</button>')}
 ${group('Opening, seasonality and growth', inputs(s, 'delay ramp season growth inflation'))}
 ${group('Financing, distributions and sale', inputs(s, 'loan rate term reserve payout exit price selling'))}
 ${group('Income tax scenarios', inputs(s, 'tax') + '<div class="tax">' + taxFields(s) + '</div><p>These scenarios use your assumptions. Check the tax rules and timing below before using the results.</p>')}
 ${group('My share', `<label><input data-key="personal" type="checkbox" ${s.personal ? 'checked' : ''}> Calculate my return</label><div class="share" ${s.personal ? '' : 'hidden'}>${inputs(s, 'contribution share')}</div>`)}
 <div class="projection" id="projection-${i}" tabindex="-1" role="region" aria-label="Budget ${i + 1} returns"></div>
 <div class="tool-links"><button type="button" data-jump="budget-${i}">Edit budget ${i + 1}</button>
 ${list.length === 2 ? `<button type="button" data-jump="budget-${1-i}">Go to budget ${2-i}</button>` : ''}
 <button type="button" data-jump="budget-actions">Budget actions</button></div></section>`,
    )
    .join('');
  el('copy-budget').hidden = list.length === 2;
  el('budget-links').hidden = false;
  el('budget-links').querySelectorAll('[data-jump^="budget-"]:not([data-jump="budget-actions"])')
    .forEach(button => { button.hidden = list.length !== 2; });
  el('remove-budget').hidden = list.length === 1;
  calculate();
}
function taxFields(s) {
  return s.tax === 'none' ? '' : inputs(s, 'payer interval federal maine');
}
function localSummary(s) {
  const f = s.facts;
  const source = localSource(s);
  const current = !changed(s);
  const link =
    source && current
      ? `<a href="${source.source}">${source.label}</a>${source.terms ? ' · <a href="' + source.terms + '">Terms</a>' : ''}. ${source.note}`
      : '';
  if (!f.localDate)
    return (
      '<p>Local fees unknown. ' + (link || 'Check with the clerk.') + '</p>'
    );
  return `<p><strong>${current ? 'Local' : 'Saved local'} fees</strong> · first year ${money(f.initialLocal)} · renewal ${money(f.local)} · checked ${f.localDate}. ${link}</p>`;
}
function facts(s) {
  const t = towns[s.town],
    f = s.facts;
  return `<p>${f.optIn ? 'Retail authorization recorded ' + f.optIn + '. Verify site approval.' : 'Verify local authorization with the clerk.'} ${s.town === 'warren' && s.program === 'au' ? '<a href="/guides/maine-cannabis-opt-in-tracker#warren-local-ordinance">Check conflicting records</a>' : ''} ${t.guide ? `<a href="${t.guide}">${t.name} guide</a>` : ''}</p>
 <small>State application ${money(f.application)} · annual license ${money(f.annual)} · renewal application ${money(f.renewal)} · reviewed ${f.feeDate}.</small>${localSummary(s)}`;
}
function table(rows, label) {
  const keys = Object.keys(rows[0]);
  return `<p>Focus the table and use arrow keys to scroll, or swipe to see more columns.</p><div tabindex="0" class="scroll" role="region" aria-label="${label}"><table><caption>${label}</caption><thead><tr>${keys.map((k) => '<th scope="col">' + k.replace(/[A-Z]/g, (x) => ' ' + x.toLowerCase()) + '</th>').join('')}</tr></thead><tbody>${rows.map((row) => '<tr>' + keys.map((k) => '<td>' + (['year', 'month', 'date', 'transactions'].includes(k) ? row[k] : money(row[k])) + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`;
}
function projection(s, r) {
  const returns = [
    ['Business before financing', r.business],
    ['Owners combined', r.owners],
  ];
  if (s.personal) returns.push(['My share', r.mine]);
  const pretax =
    s.tax === 'none'
      ? null
      : project({ ...s, tax: 'none', federal: null, maine: null });
  return `<h3>${r.months.length} months · ${s.start} to ${r.months.at(-1).date}</h3>
 <p>Fees included · month 1 <b>${money(r.months[0].fees)}</b>${r.months.length > 12 ? ` · month 13 <b>${money(r.months[12].fees)}</b>` : ''} · excludes blanks</p>
 <p>Lowest cash <b>${money(r.low)}</b> · Funding gap <b>${money(r.gap)}</b> · Ending cash ${money(r.months.at(-1).closing)}</p>
 ${returns.map(([name, v]) => `<div class="return"><strong>${name} · ${percent(v.roi)} ROI</strong><br>Invested ${money(v.invested)} · Returned ${money(v.received)}<br>${!v.invested ? 'No investment to recover' : v.payback ? 'First payback in month ' + v.payback : 'No payback in period'} · Unrecovered ${money(v.remaining)}</div>`).join('')}
 ${pretax ? `<p>Before income tax · business ${percent(pretax.business.roi)} · owners ${percent(pretax.owners.roi)} · business payback ${pretax.business.payback ?? 'outside period'} (months) · first month cash flow ${money(pretax.months[0].flow)}</p>` : ''}
 <p>Full-period simple returns. Wages excluded from payouts. Other personal taxes excluded. ${r.gap ? 'Resolve missing funding before relying on returns.' : ''}</p>
 ${group('Annual totals', table(annual(r.months), 'Projection years in dollars'))}
 ${group(
   'Monthly cash and loan schedule',
   table(
     r.months.map(({ personalPayout, ...row }) =>
       s.personal ? { ...row, personalPayout } : row,
     ),
     'Monthly ledger in dollars',
   ),
 )}`;
}
function calculate() {
  const valid = list.every((s) => !check(s));
  const stale = list.some(changed);
  el('file-preview').textContent = valid
    ? encode(list)
    : 'Correct the highlighted values first.';
  el('update').hidden = !stale;
  el('extend').hidden = list[0].years >= 15;
  const diff = el('difference');
  diff.className = list.length === 2 || stale ? 'answer' : '';
  let comparison = stale
    ? 'Source dates or fees have changed. Review the saved version or make an updated copy. '
    : '';
  if (list.length === 2 && !valid)
    comparison += 'Correct the highlighted entries to compare both budgets.';
  if (list.length === 2 && valid) {
    const l = lease(...list);
    comparison += l.gap
      ? `${l.units === null ? 'Extra sales cannot cover higher rent at zero margin.' : l.units + ' extra sales per month'} · ${money(l.gap)} rent difference at ${money(l.unit)} left per sale in the higher-rent budget. All other costs held equal.`
      : 'Both budgets have the same rent.';
  }
  if (diff.textContent !== comparison) diff.textContent = comparison;
  el('preview').textContent = '';
  document.querySelectorAll('[data-index]').forEach((panel, i) => {
    const s = list[i],
      invalidFields = new Set(),
      error = check(s, invalidFields);
    const f = s.facts;
    panel.querySelector('.town-stats').textContent =
      `${f.count} records · ${f.date} · ${density(f)} per 10,000 · Residents (${f.populationYear}) ${f.population?.toLocaleString() ?? 'Unavailable'}`;
    const factsPanel = panel.querySelector('.facts');
    const markup = facts(s);
    if (factsPanel.innerHTML !== markup) factsPanel.innerHTML = markup;
    const localButton = panel.querySelector('[data-municipal]');
    localButton.hidden = s.facts.initialLocal === null || changed(s);
    localButton.textContent =
      s.facts.local === null
        ? 'Use first-year local fee only'
        : 'Use local fees';
    const feeButton = panel.querySelector('[data-fee]');
    feeButton.hidden = s.facts.application === null && s.facts.annual === null;
    feeButton.textContent = changed(s)
      ? 'Use saved schedule'
      : 'Use available OCP fees';
    const brief = panel.querySelector('.brief'),
      out = panel.querySelector('.projection');
    panel.querySelector('[data-jump^="projection-"]').disabled = Boolean(error);
    const fields = [...panel.querySelectorAll('[data-key]')];
    if (i === 0) fields.push(...el('period').querySelectorAll('[data-key]'));
    for (const field of fields) {
      const key = field.dataset.key;
      if (error && (!field.validity.valid || invalidFields.has(key))) {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', brief.id);
      } else {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      }
    }
    // A focused invalid field already announces its changed description.
    const described =
      document.activeElement?.getAttribute('aria-describedby') === brief.id;
    brief.setAttribute('aria-live', error && described ? 'off' : 'polite');
    if (error) {
      if (brief.textContent !== error) brief.textContent = error;
      out.replaceChildren();
      return;
    }
    const r = project(s);
    const summary = `<div class="answer">Base monthly ${r.surplus < 0 ? 'shortfall' : r.surplus === 0 ? 'break-even' : 'surplus'} <strong>${money(r.surplus)}</strong> ${money(r.revenue)} sales · ${money(r.gross)} gross profit<br>Break-even · ${r.units ?? 'unreachable'} transactions before separate fees and income tax</div><p>Month 1 cash flow before financing · ${money(r.months[0].flow)}</p><p class="warn">${r.warning}</p>`;
    if (brief.innerHTML !== summary) brief.innerHTML = summary;
    const opened = Array.from(out.querySelectorAll('details'), (d) => d.open);
    out.innerHTML = projection(s, r);
    out.querySelectorAll('details').forEach((d, j) => (d.open = !!opened[j]));
    el('preview').textContent +=
      `${towns[s.town].name} · ${programs[s.program]} · ${s.years} years · rent ${money(s.rent)} · ${s.sales} sales · ${r.warning}. `;
  });
  el('switch-mode').setAttribute('aria-disabled', String(!valid));
  for (const id of [
    'text-report',
    'pdf',
    'csv',
    'json',
    'save',
    'copy-budget',
    'switch-mode',
  ])
    el(id).toggleAttribute('disabled', !valid);
}
el('calculator').addEventListener('input', (e) => {
  const field = e.target,
    k = field.dataset.key;
  if (!k) return;
  count('start');
  const panel = field.closest('[data-index]'),
    s = list[Number(panel?.dataset.index ?? 0)];
  const v =
    field.type === 'checkbox'
      ? field.checked
      : field.type === 'number'
        ? field.value === '' && !field.validity.badInput && defaults[k] === null
          ? null
          : field.valueAsNumber
        : k === 'interval'
          ? Number(field.value)
          : field.value;
  if (!panel) list.forEach((item) => (item[k] = v));
  else {
    const previousTax = s.tax;
    s[k] = v;
    if (['town', 'program'].includes(k)) {
      s.initialLocal = s.local = null;
      if (k === 'program') s.annual = s.renewal = s.application = null;
      s.facts = fresh(s).facts;
      for (const key of [
        'initialLocal',
        'local',
        'application',
        'annual',
        'renewal',
      ])
        panel.querySelector(`[data-key="${key}"]`).value = s[key] ?? '';
    }
    if (k === 'tax') {
      // Keep the same rates while comparing deduction assumptions.
      if (['none', 'custom'].includes(v) || previousTax === 'custom')
        s.federal = s.maine = null;
      panel.querySelector('.tax').innerHTML = taxFields(s);
    }
    if (k === 'personal') {
      panel.querySelector('.share').hidden = !v;
      if (!v) {
        s.contribution = s.share = 0;
        panel.querySelector('.share').innerHTML = inputs(
          s,
          'contribution share',
        );
      }
    }
  }
  calculate();
});
el('calculator').addEventListener('change', (e) => {
  if (e.target.dataset.key && !list.some(check)) count('complete');
});
el('budgets').onclick = (e) => {
  const municipal = e.target.matches('[data-municipal]');
  if (!municipal && !e.target.matches('[data-fee]')) return;
  const panel = e.target.closest('[data-index]'),
    s = list[panel.dataset.index];
  for (const k of municipal
    ? ['initialLocal', 'local']
    : ['annual', 'application', 'renewal'])
    if (s.facts[k] != null)
      panel.querySelector(`[data-key="${k}"]`).value = s[k] = s.facts[k];
  calculate();
};
el('extend').onclick = () => {
  list.forEach((s) => (s.years = 15));
  render();
  el('period').querySelector('[data-key="years"]').focus();
};
el('remove-budget').onclick = () => {
  list.pop();
  render();
  (el('copy-budget').disabled
    ? el('budgets').querySelector('[data-key="town"]')
    : el('copy-budget')
  ).focus();
};
el('copy-budget').onclick = () => {
  list.push(structuredClone(list[0]));
  render();
  el('budgets').querySelector('[data-index="1"] [data-key="town"]').focus();
};
const transfer = 'mdg:transfer';
el('switch-mode').onclick = (e) => {
  e.preventDefault();
  if (list.some(check)) return;
  try {
    sessionStorage.setItem(transfer, encode(list));
    location.assign(e.currentTarget.href);
  } catch {
    el('files').open = true;
    status(
      'Session storage blocked. Use the private file to move your budget.',
    );
  }
};
const prefix = 'mdg:budget:';
function status(msg) {
  el('file-status').textContent = msg;
}
function refresh() {
  const select = el('saved');
  select.replaceChildren();
  try {
    for (const k of Object.keys(localStorage).filter((k) =>
      k.startsWith(prefix),
    ))
      select.add(new Option(k.slice(prefix.length), k));
  } catch {
    status('Storage unavailable. Use an editable file instead.');
  }
}
function openCopy(raw) {
  try {
    const copy = decode(raw);
    list = copy;
    render();
    status(
      list.some(changed)
        ? 'Older source data. The original is unchanged.'
        : 'Opened a working copy.',
    );
    el('file-status').focus();
  } catch {
    status('Invalid or unsupported file. Your current work is unchanged.');
  }
}
el('save').onclick = () => {
  const name = el('save-name').value.trim();
  if (!name) return status('Name this comparison first.');
  try {
    if (localStorage.getItem(prefix + name) !== null)
      return status('That name already exists. Choose another name.');
    localStorage.setItem(prefix + name, encode(list));
    refresh();
    el('saved').value = prefix + name;
    status('Saved locally.');
  } catch {
    status('Cannot save here. Download the editable file.');
  }
};
el('open-save').onclick = () => {
  try {
    openCopy(localStorage.getItem(el('saved').value));
  } catch {
    status('Cannot read storage.');
  }
};
el('delete-save').onclick = () => {
  const k = el('saved').value;
  if (k && confirm('Delete this saved comparison?')) {
    try {
      localStorage.removeItem(k);
      refresh();
      status('Deleted.');
    } catch {
      status('Cannot delete save.');
    }
  }
};
el('update').onclick = () => {
  list = list.map(updated);
  render();
  status('Updated working copy. Review overrides and save with a new name.');
  el('file-status').focus();
};
el('import').onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    openCopy(file.size > 30000 ? '' : await file.text());
  } catch {
    status('Cannot read file.');
  } finally {
    e.target.value = '';
  }
};
el('json').onclick = () => {
  count('download');
  download('mdg-private.json', encode(list), 'application/json');
};
el('csv').onclick = () => {
  count('download');
  download(
    'mdg-monthly.csv',
    csv(list, el('include-share').checked),
    'text/csv',
  );
};
el('pdf').onclick = () => exportReport('pdf');
el('text-report').onclick = () => exportReport('text');
async function exportReport(format) {
  const plain = format === 'text';
  const label = plain ? 'Text report' : 'PDF';
  const copy = structuredClone(list),
    personal = el('include-share').checked;
  status(`Preparing ${label}…`);
  try {
    const { report } = await import('./report.mjs');
    download(
      plain ? 'mdg-projection.txt' : 'mdg-projection.pdf',
      await report(copy, personal, format),
      plain ? 'text/plain;charset=utf-8' : 'application/pdf',
    );
    count('download');
    status(label + ' ready.');
  } catch {
    status(label + ' unavailable. Try the CSV or reload after saving.');
  }
}
try {
  const raw = sessionStorage.getItem(transfer);
  if (raw) {
    sessionStorage.removeItem(transfer);
    list = decode(raw);
    if (compare && list.length === 1) list.push(structuredClone(list[0]));
  }
} catch {}
render();
refresh();
