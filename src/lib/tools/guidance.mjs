import { work, limit, visit, sources, reviewed } from './rules.mjs';
import { usage } from './usage.mjs';
const root = document.querySelector('[data-guidance]');
const kind = root.dataset.guidance;
const count = usage(kind);
const get = (id) => root.querySelector('#' + id);
function choices(id, values) {
  get(id).replaceChildren(
    ...Object.entries(values).map(([k, v]) => new Option(v, k)),
  );
}
function update(event) {
  const program = get('program')?.value,
    au = program === 'au';
  if (!event || event.target.id === 'program') {
    if (kind === 'work') {
      choices(
        'role',
        au
          ? {
              handle: 'Handle, sell or move cannabis',
              principal: 'Principal or manager',
              other: 'Other duties',
              unsure: 'Unsure',
            }
          : {
              assistant: 'Caregiver or dispensary assistant',
              unsure: 'Other or unsure',
            },
      );
      get('stage').value = 'new';
      get('stage').lastElementChild.hidden = au;
      get('access').value = 'unknown';
    }
    if (kind === 'limit')
      choices('topic', {
        cart:
          program === 'visitor' ? 'Dispensing over 15 days' : 'One transaction',
        ...(au
          ? {
              day: 'Earlier purchases today',
              samples: 'Samples and purchases over 24 hours',
            }
          : {}),
        possession: 'Possession',
      });
  }
  let result;
  if (kind === 'work') {
    if (event?.target.id === 'role') {
      get('access').value = 'unknown';
      get('stage').value = 'new';
    }
    const role = get('role').value,
      stage = get('stage').value,
      access = get('access').value;
    get('access').parentElement.hidden = role !== 'other';
    const unsure = role === 'unsure' || (role === 'other' && access !== 'yes');
    get('stage').parentElement.hidden = unsure;
    get('expiry').parentElement.hidden = stage !== 'active' || unsure;
    if (stage !== 'active' || unsure) get('expiry').value = '';
    const today = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'America/New_York',
    }).format(new Date());
    result = work(
      { program, role, stage, access, expiry: get('expiry').value },
      today,
    );
  } else
    result =
      kind === 'visit'
        ? visit(get('state').value)
        : limit(program, get('topic').value);
  const { title, condition, steps, refs } = result;
  // Insert a complete answer once. Source links remain available for browsing.
  const status = root.querySelector('[data-result]');
  if (status.textContent !== title + ' ' + condition) {
    const answer = document.createElement('div');
    const heading = document.createElement('strong');
    heading.dataset.title = '';
    heading.textContent = title;
    const detail = document.createElement('span');
    detail.dataset.condition = '';
    detail.textContent = condition;
    answer.append(heading, ' ', detail);
    status.replaceChildren(answer);
  }
  const links = root.querySelector('[data-source]');
  links.replaceChildren('Reviewed ' + reviewed);
  for (const key of refs) {
    const a = document.createElement('a');
    [a.textContent, a.href] = sources[key];
    links.append(' · ', a);
  }
  const checks = root.querySelector('[data-checks]');
  checks.replaceChildren();
  for (const step of steps) {
    const item = document.createElement(kind === 'limit' ? 'p' : 'label');
    if (kind !== 'limit') {
      const box = document.createElement('input');
      box.type = 'checkbox';
      item.append(box);
    }
    item.append(' ' + step);
    checks.append(item);
  }
  if (kind === 'work')
    get('check-download').onclick = () => {
      count('download');
      const body = [
        title,
        condition,
        ...steps.map(
          (s, i) =>
            (checks.children[i].firstChild.checked ? '[x] ' : '[ ] ') + s,
        ),
        links.textContent,
        ...refs.map((k) => sources[k][1]),
      ].join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([body], { type: 'text/plain' }));
      a.download = 'maine-checklist.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    };
}
root.addEventListener('change', (e) => {
  if (e.target.type !== 'checkbox') {
    count('start');
    update(e);
    count('complete');
  }
});
const restart = root.querySelector('[data-reset]');
if (restart) {
  restart.hidden = false;
  restart.onclick = () => {
    const first = get(kind === 'visit' ? 'state' : 'program');
    first.selectedIndex = 0;
    update();
    first.focus();
  };
}
update();
