"""Run from project root with a folder containing the three Nov 30 OCP files and tools-census.txt."""
import csv, json, re, sys
from collections import Counter, defaultdict
from pathlib import Path

folder = Path(sys.argv[1])
products = Path('src/data/generated/mdg-data/current/products')
population = {r['geoid']: int(r['population']) for r in csv.DictReader(
    (products/'retail-licenses-per-10k.csv').open()) if r['population']}
gaz = defaultdict(list)
for row in csv.DictReader((folder/'tools-census.txt').open(), delimiter='|'):
    name = re.sub(r' (city|town|plantation|unorganized territory)$', '', row['NAME'])
    gaz[name.lower()].append(row)
aliases = {'Baring Plt':'Baring', 'Baring Plantation':'Baring','Hollis Center':'Hollis',
           'Greenville Junction':'Greenville','Stratton':'Eustis','Lisbon Falls':'Lisbon',
           'North Anson':'Anson','South Paris':'Paris','South China':'China','Bryant Pond':'Woodstock'}
towns = {}
review = []
def town(raw, county):
    # The Gazetteer also has Lincoln plantation in Oxford County.
    if raw == 'Lincoln' and county.strip().lower() != 'penobscot':
        raise ValueError('Review Lincoln county before matching')
    name = aliases.get(raw, raw)
    slug = re.sub(r'[^a-z0-9]+','-',name.lower())
    if slug not in towns:
        match = gaz[name.lower()]
        if name == 'Lincoln':
            match = [row for row in match if row['GEOID'] == '2301939475']
        geo = match[0] if len(match)==1 else {}
        if not geo:
            review.append(name)
        guide = 'guides/'+slug+'-dispensary-guide'
        towns[slug] = dict(name=name, geoid=geo.get('GEOID'), population=population.get(geo.get('GEOID')),
            point=[float(geo[k]) for k in ('INTPTLAT','INTPTLONG')] if geo else None,
            guide='/'+guide if Path('src/pages/'+guide+'.astro').exists() else None,
            optIn=None, au=[], med=[], cg=[])
    return towns[slug]

for item in json.loads(Path('src/data/maine-opt-in-towns.json').read_text(encoding='utf8'))['towns']:
    town(item['town'], item['county'])['optIn'] = '2026-07-09'

# Only the independently corroborated adult-use addresses may have a street pin.
locations = json.loads(Path('src/data/tool-storefronts.json').read_text(encoding='utf8'))
if locations['licenses'].keys() & locations['townOnly'].keys():
    raise ValueError('Conflicting location precision')
addresses = locations['licenses'] | locations['townOnly']
coverage = {}
for program, prefix, kind in [('au','Adult_Use','Store'),('med','Maine_Medical_Use_Establishments','Dispensary'),
                              ('cg','Maine_Medical_Use_Caregivers',None)]:
    file, = folder.glob(prefix+'*30_Nov_2026*.csv')
    counts = Counter(rows=0, excluded=0, duplicate=0, active=0)
    seen = {}
    for r in csv.DictReader(file.open(encoding='cp1252')):
        counts['rows'] += 1
        raw = (r.get('RETAIL_TOWN') if program=='cg' else r['LICENSE_CITY']).strip().title()
        if r.get('LICENSE_TYPE')!=kind or r.get('LICENSE_STATUS',r.get('REGISTRATION_STATUS')).lower()!='active' or not raw:
            counts['excluded']+=1
            continue
        key = (r.get('LICENSE') or r['REGISTRATION_NUMBER']).strip()
        # Caregiver names may be individuals. Restrict to trade names and retail towns.
        label = (r.get('REGISTRANT_DBA') if program=='cg' else r['DBA'] or r['LICENSE_NAME']).strip()
        if program == 'au':
            if key not in addresses:
                raise ValueError(f'Review new store {key} before mapping')
            pin = addresses[key]
            place = re.sub(r'[^a-z0-9]+', '-', aliases.get(raw, raw).lower())
            if pin['town'] != place or pin['address'] != r['LICENSE_ADDRESS'].strip():
                raise ValueError(f'Review changed storefront for {key}')
        if key in seen:
            if seen[key]!=(raw,label):
                raise ValueError(f'Review conflicting {key}')
            counts['duplicate']+=1
            continue
        assert key
        seen[key]=(raw,label)
        counts['active']+=1
        town(raw, r.get('RETAIL_COUNTY' if program == 'cg' else 'LICENSE_COUNTY', ''))[program].append([key,label])
    if program == 'au' and addresses.keys() - seen.keys():
        raise ValueError(f'Review inactive storefronts: {sorted(addresses.keys() - seen.keys())}')
    coverage[program] = counts
print(coverage,review)
assert [v['active'] for v in coverage.values()]==[183,101,263]
data = dict(date='2026-11-30',reviewed='2026-12-30',coverage=coverage,aliases=aliases,
            review=review,towns=dict(sorted(towns.items())))
Path('src/data/tool-towns.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
