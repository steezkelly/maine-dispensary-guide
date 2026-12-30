import {
  version,
  defaults,
  check,
  project,
  programs,
  schedule,
} from './model.mjs';
import data from '../../data/tool-towns.json' with { type: 'json' };
import municipal from '../../data/tool-municipal.json' with { type: 'json' };
export function localSource(s) {
  const source = municipal.towns[s.town];
  if (
    source &&
    (source.rates[s.program] ||
      (s.program === 'au' && !Object.keys(source.rates).length))
  )
    return source;
}
export const towns = data.towns;
export function facts(s) {
  const t = towns[s.town];
  const rates = localSource(s)?.rates[s.program];
  return {
    date: data.date,
    reviewed: data.reviewed,
    initialLocal: rates?.[0] ?? null,
    local: rates?.[1] ?? null,
    localDate: rates ? municipal.reviewed : null,
    feeDate: '2026-12-30',
    populationYear: 2024,
    population: t.population,
    count: t[s.program].length,
    optIn: s.program === 'au' ? t.optIn : null,
    application: schedule[s.program][0],
    renewal: schedule[s.program][2],
    annual: schedule[s.program][1],
  };
}
export const fresh = (s) => ({ ...s, facts: facts(s) });
export const changed = (s) =>
  Object.entries(facts(s)).some(([k, v]) => s.facts[k] !== v);
export function updated(s) {
  const next = fresh(s);
  for (const k of ['application', 'annual', 'renewal', 'initialLocal', 'local'])
    if (s[k] !== null && s[k] === s.facts[k]) next[k] = next.facts[k];
  // Only add the newly identified renewal to an explicitly refreshed OCP preset.
  if (
    s.facts.renewal === null &&
    s.renewal === null &&
    s.application !== null &&
    s.application === s.facts.application &&
    s.annual === s.facts.annual
  )
    next.renewal = next.facts.renewal;
  return next;
}
export const encode = (stores) => JSON.stringify({ version, stores }, null, 2);
export function decode(raw) {
  if (raw.length > 30000) throw Error('File too large');
  const file = JSON.parse(raw);
  if (file.version !== version) throw Error('Unsupported model version');
  const list = file.stores;
  if (!Array.isArray(list) || ![1, 2].includes(list.length))
    throw Error('Expected one or two scenarios');
  return list.map((s) => {
    if (
      s?.facts &&
      !Object.hasOwn(s, 'renewal') &&
      !Object.hasOwn(s.facts, 'renewal')
    ) {
      s = { ...s, renewal: null, facts: { ...s.facts, renewal: null } };
    }
    // Earlier v1 files applied the same local estimate every year.
    if (
      s?.facts &&
      !Object.hasOwn(s, 'initialLocal') &&
      !Object.hasOwn(s.facts, 'localDate')
    ) {
      s = {
        ...s,
        initialLocal: s.local,
        facts: { ...s.facts, initialLocal: null, local: null, localDate: null },
      };
    }
    if (
      !s ||
      typeof s.town !== 'string' ||
      !Object.hasOwn(towns, s.town) ||
      check(s) ||
      s.years !== list[0].years ||
      s.start !== list[0].start
    )
      throw Error('Invalid scenario');
    const f = {};
    for (const k of Object.keys(facts(s))) {
      const v = s.facts[k];
      if (['date', 'reviewed', 'feeDate', 'optIn', 'localDate'].includes(k)) {
        if (
          !(['optIn', 'localDate'].includes(k) && v === null) &&
          (typeof v !== 'string' ||
            !/^\d{4}-\d\d-\d\d$/.test(v) ||
            !Number.isFinite(Date.parse(v)))
        )
          throw Error('Invalid date');
      } else if (
        !(
          v === null &&
          [
            'population',
            'annual',
            'renewal',
            'application',
            'initialLocal',
            'local',
          ].includes(k)
        ) &&
        (!Number.isFinite(v) || v < 0 || v > 1e8)
      )
        throw Error('Invalid town figure');
      f[k] = v;
    }
    return {
      ...Object.fromEntries(Object.keys(defaults).map((k) => [k, s[k]])),
      facts: f,
    };
  });
}
export const density = (f) =>
  f.population ? ((f.count * 10000) / f.population).toFixed(2) : 'Unavailable';
export function csv(stores, personal = false) {
  const lines = [];
  for (const [i, s] of stores.entries()) {
    const r = project(s);
    for (const row of r.months) {
      const fields = {
        scenario: i + 1,
        setup: s.setup,
        openingStock: s.stock,
        workingCapital: s.working,
        initialLoan: s.loan,
        town: towns[s.town].name,
        program: programs[s.program],
        source: s.facts.date,
        stateApplication: s.application ?? '',
        stateLicense: s.annual ?? '',
        stateRenewalApplication: s.renewal ?? '',
        localFirstYear: s.initialLocal ?? '',
        localRenewal: s.local ?? '',
        localReviewed: s.facts.localDate ?? '',
        feesReviewed: s.facts.feeDate,
        model: version,
        warning: (changed(s) ? 'Outdated data. ' : '') + r.warning,
        taxMode: s.tax,
        payer: s.payer,
        ...row,
      };
      if (!personal) delete fields.personalPayout;
      else if (!s.personal) fields.personalPayout = '';
      if (!lines.length) lines.push(Object.keys(fields).join(','));
      lines.push(
        Object.values(fields)
          .map((v) =>
            typeof v === 'number' ? v : '"' + v.replaceAll('"', '""') + '"',
          )
          .join(','),
      );
    }
  }
  return lines.join('\r\n');
}
export function download(name, content, type = 'text/plain') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
