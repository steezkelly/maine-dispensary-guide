"""Compare Maine OCP exports. Only --apply with the reviewed digest writes data."""
import argparse
import csv
import hashlib
import io
import json
import re
from collections import Counter
from copy import deepcopy
from datetime import date, datetime
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'src/data'
TOWNS = DATA / 'tool-towns.json'
SITES = DATA / 'tool-storefronts.json'
OCP = 'https://www1.maine.gov/dafs/ocp/open-data/'
ADULT = OCP + 'adult-use/licensee-search'
MEDICAL = OCP + 'medical-use/registrant-search'
FILES = {
    'au': (ADULT, 'Adult_Use_Establishments_And_Contacts', 'Store'),
    'med': (MEDICAL, 'Maine_Medical_Use_Establishments', 'Dispensary'),
    'cg': (MEDICAL, 'Maine_Medical_Use_Caregivers', None),
}
STATUSES = {'active', 'inactive', 'expired', 'suspended', 'revoked', 'surrendered',
            'pending', 'pending conditional', 'conditional', 'conditional, jurisdiction approved'}


def fetch(url):
    with urlopen(url, timeout=30) as response:
        return response.read()


def download(url):
    # Maine sometimes serves a file on only one of its two public hosts.
    for host in ('www1.maine.gov', 'www.maine.gov'):
        try:
            return fetch(urlsplit(url)._replace(netloc=host).geturl())
        except OSError:
            if host == 'www.maine.gov':
                raise


def sources(folder=None):
    pages, files, dates = {}, {}, set()
    for key, (page, prefix, _) in FILES.items():
        if folder:
            paths = list(folder.glob(prefix + '_as_of_*.csv'))
        else:
            if page not in pages:
                html = fetch(page).decode()
                pages[page] = {urljoin(page, u) for u in re.findall(
                    r'''href=["']([^"']+\.csv)["']''', html, re.I)}
            paths = [u for u in pages[page] if urlsplit(u).path.split('/')[-1].startswith(prefix)]
        if len(paths) != 1:
            raise ValueError(f'Expected one current {key} file, found {len(paths)}')
        path = paths[0]
        match = re.fullmatch(prefix + r'_as_of_(\d\d?_[A-Za-z]{3}_\d{4})(?:_\d+)?\.csv',
                             (path.name if folder else path).split('/')[-1])
        if not match:
            raise ValueError(f'Unexpected {key} filename')
        dates.add(datetime.strptime(match[1], '%d_%b_%Y').date())
        files[key] = path.read_bytes() if folder else download(path)
    if len(dates) != 1:
        raise ValueError('State files cover different dates. Wait for matching releases.')
    stamp = dates.pop()
    if stamp > date.today():
        raise ValueError('Future snapshot')
    return stamp.isoformat(), files


def active_rows(key, raw):
    try:
        text = raw.decode('utf-8-sig')
    except UnicodeDecodeError:
        text = raw.decode('cp1252')
    reader = csv.DictReader(io.StringIO(text, newline=''), strict=True)
    fields = (['REGISTRATION_NUMBER', 'REGISTRATION_STATUS', 'RETAIL_TOWN', 'RETAIL_COUNTY',
               'REGISTRANT_DBA'] if key == 'cg' else
              ['LICENSE', 'LICENSE_STATUS', 'LICENSE_CITY', 'LICENSE_COUNTY',
               'DBA', 'LICENSE_NAME', 'LICENSE_TYPE'])
    if key == 'au':
        fields.append('LICENSE_ADDRESS')
    if not reader.fieldnames or (set(fields) - set(reader.fieldnames) - ({'LICENSE_COUNTY'} if key == 'med' else set())) or len(set(reader.fieldnames)) != len(reader.fieldnames):
        raise ValueError(f'Review {key} columns')
    counts = Counter(rows=0, excluded=0, duplicate=0, active=0)
    seen, states = {}, {}
    for row in reader:
        counts['rows'] += 1
        if None in row or None in row.values():
            raise ValueError(f'Malformed {key} row {reader.line_num}')
        ident, status, town, county, name = [row.get(f, '').strip() for f in fields[:5]]
        status = status.lower()
        if status not in STATUSES:
            raise ValueError(f'Unknown {key} status at row {reader.line_num}')
        if row.get('LICENSE_TYPE') != FILES[key][2]:
            counts['excluded'] += 1
            continue
        if not re.fullmatch(r'[A-Za-z0-9._-]+', ident) or states.setdefault(ident, status) != status:
            raise ValueError(f'Invalid ID or inconsistent status in {key} row {reader.line_num}')
        if status != 'active' or (key == 'cg' and not town):
            counts['excluded'] += 1
            continue
        town = town.title()
        if not town or (town == 'Lincoln' and county.lower() != 'penobscot'):
            raise ValueError(f'Review town for {key} row {reader.line_num}')
        if key != 'cg' and not name:
            name = row['LICENSE_NAME'].strip()
        address = row.get('LICENSE_ADDRESS', '').strip() if key == 'au' else ''
        if (key == 'au' and not address) or '@' in name:
            raise ValueError(f'Review public fields in {key} row {reader.line_num}')
        entry = (town, name, address)
        if ident in seen:
            if seen[ident] != entry:
                raise ValueError(f'Conflicting {key} duplicate at row {reader.line_num}')
            counts['duplicate'] += 1
        else:
            seen[ident] = entry
            counts['active'] += 1
    if not seen or counts['rows'] != counts['active'] + counts['excluded'] + counts['duplicate']:
        raise ValueError(f'Invalid {key} coverage')
    return seen, states, counts


def compare(previous, sites, stamp, files):
    if stamp < previous['date']:
        raise ValueError('Older than published data')
    result, pins = deepcopy(previous), deepcopy(sites)
    result['date'] = stamp
    towns = result['towns']
    changes = []
    for key in FILES:
        rows, states, counts = active_rows(key, files[key])
        old = {i: (slug, name) for slug, t in towns.items() for i, name in t[key]}
        if len(old.keys() - rows.keys()) > max(1, len(old) * .10):
            raise ValueError(f'Review unexpected loss of active {key} IDs before publishing')
        result['coverage'][key] = counts
        for t in towns.values():
            t[key] = []
        for ident in sorted(old.keys() - rows.keys()):
            changes.append((key, ident, states.get(ident, 'missing, verify status'), old[ident][0]))
            if key == 'au':
                pins['licenses'].pop(ident, None)
                pins['townOnly'].pop(ident, None)
        for ident, (town, name, address) in rows.items():
            label = previous['aliases'].get(town, town)
            slug = re.sub('[^a-z0-9]+', '-', label.lower())
            if slug not in towns:
                towns[slug] = dict(name=label, geoid=None, population=None, point=None,
                                   guide=None, optIn=None, au=[], med=[], cg=[])
                result['review'].append(label)
            t = towns[slug]
            if t['name'] != label:
                raise ValueError(f'Review ambiguous {key} town')
            t[key].append([ident, name])
            prior = old.get(ident)
            change = 'new' if not prior else 'moved' if prior[0] != slug else 'renamed' if prior[1] != name else ''
            if key == 'au':
                pin = pins['licenses'].get(ident) or pins['townOnly'].get(ident)
                if not pin or (pin['town'], pin['address']) != (slug, address):
                    change = 'moved' if prior else 'new'
                    pins['licenses'].pop(ident, None)
                    pins['townOnly'][ident] = dict(town=slug, address=address, reason='unconfirmed',
                        source=ADULT, note='The building has not been verified. Confirm directions with the store.')
            if change:
                changes.append((key, ident, change, prior[0] if prior else '-', slug))
        if sum(len(t[key]) for t in towns.values()) != counts['active']:
            raise ValueError(f'{key} output mismatch')
    building, pending = pins['licenses'], pins['townOnly']
    active = {i for t in towns.values() for i, _ in t['au']}
    if building.keys() & pending.keys() or building.keys() | pending.keys() != active:
        raise ValueError('Conflicting or missing precision')
    return result, pins, changes


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', nargs='?', type=Path, help='Use a local snapshot instead of Maine downloads')
    parser.add_argument('--apply', metavar='APPROVED_DIGEST')
    args = parser.parse_args()
    stamp, files = sources(args.folder)
    previous, sites = [json.loads(p.read_bytes()) for p in (TOWNS, SITES)]
    result, pins, changes = compare(previous, sites, stamp, files)
    digest = hashlib.sha256(json.dumps([previous, sites, result, pins], sort_keys=True).encode()).hexdigest()
    print(previous['date'], '->', stamp, {k: v['active'] for k, v in result['coverage'].items()})
    print('Building', len(pins['licenses']), 'Town only', len(pins['townOnly']))
    for change in changes:
        print(*change)
    if stamp == previous['date']:
        if changes or result['coverage'] != previous['coverage']:
            raise ValueError('State revised a published snapshot. Review manually.')
        print('Already published. No changes.')
        return
    print('Review digest', digest)
    if args.apply is None:
        return
    if args.apply != digest:
        raise ValueError('Source or baseline changed. Review again.')
    result['reviewed'] = date.today().isoformat()
    for path, obj in [(TOWNS, result), (SITES, pins)]:
        path.write_text(json.dumps(obj, indent=2, ensure_ascii=path == SITES) + '\n', encoding='utf8')


if __name__ == '__main__':
    main()
