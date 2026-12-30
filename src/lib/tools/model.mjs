// Monetary movements settle in cents. Rates and the amortization factor stay unrounded.
const cents = (n) => Math.round(n * 100) / 100;
export const money = (n) =>
  n == null
    ? 'Unknown'
    : n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
export const percent = (n) =>
  n == null ? 'Undefined (no investment)' : n.toFixed(1) + '%';
export const programs = {
  au: 'Adult-use store',
  med: 'Medical dispensary',
  cg: 'Caregiver retail store',
};
export const schedule = {
  au: [250, 2500, 250],
  med: [null, 5000, null],
  cg: [null, null, null],
};
export const version = 1;
export const defaults = {
  town: 'portland',
  program: 'au',
  start: '2027-01',
  years: 5,
  delay: 0,
  ramp: 1,
  growth: 0,
  season: 0,
  inflation: 0,
  sales: 800,
  ticket: 65,
  margin: 45,
  rent: 3000,
  other: 12000,
  wages: 0,
  extra: 0,
  setup: 300000,
  stock: 50000,
  working: 50000,
  application: null,
  renewal: null,
  annual: null,
  initialLocal: null,
  local: null,
  loan: 0,
  rate: 0,
  term: 60,
  reserve: 50000,
  payout: 100,
  exit: 0,
  price: 0,
  selling: 0,
  personal: false,
  contribution: 0,
  share: 0,
  tax: 'none',
  payer: 'store',
  federal: null,
  maine: null,
  interval: 1,
};
export const options = {
  program: programs,
  tax: {
    none: 'Before income tax',
    ordinary: 'Hypothetical deductions in both bases',
    limited: 'Gross profit in both bases',
    adjusted: 'Federal gross profit, Maine operating surplus',
    custom: 'Custom monthly amounts',
  },
  payer: { store: 'Store pays', owners: 'Owners pay' },
  interval: { 1: 'Monthly', 3: 'Quarterly', 12: 'Annually' },
};
export const limits = {
  years: [1, 15],
  delay: [0, 179],
  ramp: [1, 180],
  sales: [0, 1000000],
  term: [1, 360],
  exit: [0, 180],
  margin: [0, 100],
  rate: [0, 100],
  share: [0, 100],
  payout: [0, 100],
  growth: [-100, 30],
  inflation: [0, 30],
  season: [0, 100],
};
export const integer = ['years', 'delay', 'ramp', 'sales', 'term', 'exit'];
export function range(key, s) {
  if (['federal', 'maine'].includes(key) && s.tax !== 'custom') return [0, 100];
  return limits[key] ?? [0, 100000000];
}
export function check(s, invalidFields) {
  function issue(message, ...keys) {
    if (invalidFields instanceof Set)
      keys.forEach((key) => invalidFields.add(key));
    return message;
  }
  for (const [key, value] of Object.entries(defaults)) {
    let v = s[key];
    if (options[key]) {
      if (typeof v !== typeof value || !Object.hasOwn(options[key], v))
        return 'Invalid ' + key;
      continue;
    }
    if (key === 'start') {
      if (typeof v !== 'string' || !/^20\d\d-(0[1-9]|1[0-2])$/.test(v))
        return 'Choose a start month in 2000–2099.';
      continue;
    }
    if (key === 'town' || key === 'personal') {
      if (typeof v !== typeof value) return 'Invalid ' + key;
      continue;
    }
    const [min, max] = range(key, s);
    if (v === null && value === null) continue;
    if (
      !Number.isFinite(v) ||
      v < min ||
      v > max ||
      (integer.includes(key) ? !Number.isInteger(v) : cents(v) !== v)
    )
      return issue(
        'Check ' +
          key +
          ' (' +
          min +
          ' to ' +
          max +
          ', ' +
          (integer.includes(key) ? 'whole numbers' : 'up to two decimals') +
          ').',
        key,
      );
  }
  if (
    s.sales *
      s.ticket *
      Math.max(1, 1 + s.growth / 100) ** (s.years - 1) *
      (1 + s.season / 100) >
    1e11
  )
    return issue('Reduce sales or growth for this period.', 'sales', 'growth');
  if (s.loan > capital(s))
    return issue('Borrowing exceeds startup capital.', 'loan');
  if (s.personal && s.contribution > cents(capital(s) - s.loan))
    return issue(
      'Your contribution exceeds total owner funding.',
      'contribution',
    );
  if (s.exit > s.years * 12)
    return issue('Sale must fall inside the forecast.', 'exit');
  if (s.delay >= (s.exit || s.years * 12))
    return issue('Allow at least one open month.', 'delay');
  return '';
}
export const capital = (s) => cents(s.setup + s.stock + s.working);
export const roi = (invested, received) =>
  invested ? (100 * (received - invested)) / invested : null;
export const breakEven = (cost, unit) =>
  !cost ? 0 : unit > 0 ? Math.ceil(cost / unit - 1e-10) : null;
export function quick(s) {
  const revenue = cents(s.sales * s.ticket),
    gross = cents((revenue * s.margin) / 100),
    fixed = cents(s.rent + s.other + s.wages);
  return {
    revenue,
    gross,
    fixed,
    surplus: cents(gross - fixed),
    units: breakEven(fixed, (s.ticket * s.margin) / 100),
  };
}
export function lease(a, b) {
  const higher = b.rent >= a.rent ? b : a;
  const gap = cents(Math.abs(b.rent - a.rent)),
    unit = (higher.ticket * higher.margin) / 100;
  return { gap, unit, units: breakEven(gap, unit) };
}
export function warnings(s) {
  const issues = [];
  const renews = (s.exit || s.years * 12) > 12;
  if (s.initialLocal === null || (renews && s.local === null))
    issues.push('Incomplete costs: municipal fees omitted where blank');
  else if (
    s.initialLocal === s.facts?.initialLocal &&
    s.local === s.facts?.local
  )
    issues.push('Municipal schedule estimate. Check dates and extras');
  else if (s.facts?.initialLocal == null || (renews && s.facts?.local == null))
    issues.push('Incomplete verification. Municipal costs use your estimate');
  else issues.push('Custom municipal estimate. Confirm with the clerk');
  if (
    s.annual === null ||
    s.application === null ||
    (renews && s.renewal === null)
  )
    issues.push('Incomplete costs: state charges omitted where blank');
  if (s.tax !== 'none' && (s.federal === null || s.maine === null))
    issues.push('Incomplete taxes: missing estimates excluded');
  if (s.tax === 'ordinary' && s.program === 'au')
    issues.push(
      'Hypothetical only. Adult use alone does not qualify for federal medical relief',
    );
  if (['ordinary', 'limited', 'adjusted'].includes(s.tax))
    issues.push('Tax sensitivity only. Positive months taxed separately');
  return issues.join('. ');
}
function returns(invested) {
  return {
    invested,
    received: 0,
    payback: null,
    roi: invested ? -100 : null,
    remaining: invested,
  };
}
function record(result, amount, m) {
  result.received = cents(result.received + amount);
  result.remaining = Math.max(0, cents(result.invested - result.received));
  if (result.invested && !result.remaining && !result.payback)
    result.payback = m;
  result.roi = roi(result.invested, result.received);
}
export function project(s) {
  const error = check(s);
  if (error) throw Error(error);
  const months = [],
    business = returns(capital(s)),
    owners = returns(cents(capital(s) - s.loan)),
    mine = returns(s.contribution);
  const rate = s.rate / 1200,
    payment = cents(
      rate ? (s.loan * rate) / (1 - (1 + rate) ** -s.term) : s.loan / s.term,
    );
  let debt = s.loan,
    cash = s.working,
    low = cash;
  const [year, start] = s.start.split('-').map(Number);
  let fedDue = 0,
    meDue = 0;
  const end = s.exit || s.years * 12;
  for (let month = 1; month <= end; month++) {
    const active = month - s.delay,
      offset = start + month - 2,
      calendar = offset % 12;
    const date =
      year +
      Math.floor(offset / 12) +
      '-' +
      String(calendar + 1).padStart(2, '0');
    const factor = (1 + s.inflation / 100) ** Math.floor((month - 1) / 12);
    const season =
      1 + (s.season / 100) * Math.cos(((calendar - 6) * Math.PI) / 6);
    const transactions =
      active <= 0
        ? 0
        : Math.round(
            s.sales *
              Math.min(1, active / s.ramp) *
              (1 + s.growth / 100) ** Math.floor((active - 1) / 12) *
              season,
          );
    const sales = cents(transactions * s.ticket),
      gross = cents((sales * s.margin) / 100),
      cogs = cents(sales - gross);
    const replenishment = cents(cogs + (active > 0 ? s.extra : 0));
    const rent = cents(s.rent * factor),
      payroll = cents(s.wages * factor),
      other = cents(s.other * factor);
    const stateFees =
      (month - 1) % 12 === 0
        ? cents(
            (s.annual ?? 0) + ((month === 1 ? s.application : s.renewal) ?? 0),
          )
        : 0;
    const fees = cents(
      stateFees +
        ((month - 1) % 12 === 0
          ? ((month === 1 ? s.initialLocal : s.local) ?? 0)
          : 0),
    );
    const surplus = cents(gross - rent - payroll - other - fees);
    const tax = (value, base) =>
      s.tax === 'none' || value === null
        ? 0
        : s.tax === 'custom'
          ? value
          : cents((Math.max(0, base) * value) / 100);
    fedDue = cents(
      fedDue +
        tax(
          s.federal,
          ['limited', 'adjusted'].includes(s.tax) ? gross : surplus,
        ),
    );
    meDue = cents(meDue + tax(s.maine, s.tax === 'limited' ? gross : surplus));
    const due = month % s.interval === 0 || month === end;
    const federal = due ? fedDue : 0,
      maine = due ? meDue : 0;
    if (due) fedDue = meDue = 0;
    const storeTax = s.payer === 'store' ? cents(federal + maine) : 0,
      ownerTax = s.payer === 'owners' ? cents(federal + maine) : 0;
    const interest = cents(debt * rate),
      principal =
        month >= s.term
          ? debt
          : Math.min(debt, Math.max(0, cents(payment - interest)));
    debt = cents(debt - principal);
    const sold = month === s.exit,
      sale = sold ? s.price : 0,
      selling = sold ? s.selling : 0,
      payoff = sold ? debt : 0;
    debt = cents(debt - payoff);
    const opening = cash;
    const flow = cents(surplus + cogs - replenishment - storeTax);
    const available = cents(
      opening + flow - interest - principal + sale - selling - payoff,
    );
    const distribution = sold
      ? Math.max(0, available)
      : cents(
          (Math.max(
            0,
            Math.min(available - s.reserve, flow - interest - principal),
          ) *
            s.payout) /
            100,
        );
    cash = cents(available - distribution);
    low = Math.min(low, cash);
    const personalPayout = cents(((distribution - ownerTax) * s.share) / 100);
    // Unlevered operating flows include deficits. On sale release initial working cash once.
    const unlevered = cents(flow + sale - selling + (sold ? s.working : 0));
    record(business, unlevered, month);
    record(owners, distribution - ownerTax, month);
    record(mine, personalPayout, month);
    months.push({
      month,
      date,
      opening,
      transactions,
      sales,
      cogs,
      gross,
      rent,
      payroll,
      other,
      fees,
      surplus,
      replenishment,
      federal,
      maine,
      storeTax,
      ownerTax,
      flow,
      interest,
      principal,
      sale,
      selling,
      payoff,
      debt,
      distribution,
      net: cents(cash - opening),
      closing: cash,
      unlevered,
      personalPayout,
    });
  }
  return {
    months,
    business,
    owners,
    mine,
    low,
    gap: Math.max(0, -low),
    warning: [
      warnings(s),
      low < 0 && 'Funding gap. Owner returns exclude extra contributions',
      months.some((row) => row.ownerTax > row.distribution) &&
        'Owner taxes exceed payouts in some months',
    ]
      .filter(Boolean)
      .join('. '),
    ...quick(s),
  };
}
export function annual(months) {
  return Array.from({ length: Math.ceil(months.length / 12) }, (_, i) => {
    const rows = months.slice(i * 12, i * 12 + 12);
    const total = (key) => cents(rows.reduce((sum, r) => sum + r[key], 0));
    return {
      year: i + 1,
      sales: total('sales'),
      surplus: total('surplus'),
      flow: total('flow'),
      tax: cents(total('storeTax') + total('ownerTax')),
      distribution: total('distribution'),
      closing: rows.at(-1).closing,
    };
  });
}
