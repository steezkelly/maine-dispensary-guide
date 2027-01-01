"""Synthetic public fields only. No state downloads in CI."""
import json
import runpy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

tools = runpy.run_path(str(Path(__file__).resolve().parents[1] / 'data/tool-towns.py'))
compare = tools['compare']
header = 'LICENSE,LICENSE_STATUS,LICENSE_CITY,LICENSE_COUNTY,DBA,LICENSE_NAME,LICENSE_TYPE,LICENSE_ADDRESS\n'
store = 'AMS1,Active,Portland,Cumberland,Example,,Store,1 Test St\n'
base = dict(date='2026-11-30', coverage={}, aliases={}, review=[], towns={
    'portland': dict(name='Portland', au=[['AMS1', 'Example']], med=[], cg=[])})
pins = dict(licenses={'AMS1': dict(town='portland', address='1 Test St', point=[43, -70])}, townOnly={})


def exports(rows=store):
    return dict(au=(header + rows).encode(),
                med=(header + 'MED1,Active,Portland,Cumberland,Shop,,Dispensary,\n').encode(),
                cg=b'REGISTRATION_NUMBER,REGISTRATION_STATUS,RETAIL_TOWN,RETAIL_COUNTY,REGISTRANT_DBA,REGISTRANT_NAME\nCG1,ACTIVE,Portland,Cumberland,Shop,Secret\n')


class Review(unittest.TestCase):
    def run_case(self, rows):
        return compare(base, pins, '2026-12-31', exports(rows))

    def test_new_moved_and_duplicate(self):
        moved = store.replace('Portland', 'Bangor')
        result, sites, _ = self.run_case(moved * 2 + store.replace('AMS1', 'AMS2'))
        self.assertEqual(result['coverage']['au']['duplicate'], 1)
        self.assertEqual(sites['licenses'], {})
        self.assertEqual(set(sites['townOnly']), {'AMS1', 'AMS2'})
        self.assertNotIn('point', sites['townOnly']['AMS1'])
        self.assertNotIn('Secret', json.dumps(result))
        self.assertIn('AMS1', pins['licenses'])

    def test_inactive_and_missing_are_distinct(self):
        for row, status in [(store.replace('Active', 'Inactive'), 'inactive'), ('', 'missing, verify status')]:
            _, sites, changes = self.run_case(row + store.replace('AMS1', 'AMS2'))
            self.assertIn(('au', 'AMS1', status, 'portland'), changes)
            self.assertNotIn('AMS1', sites['licenses'])

    def test_invalid(self):
        for bad in [store + store.replace('1 Test', '2 Test'), store.replace('Active', 'Unknown'), '']:
            with self.assertRaises(ValueError):
                self.run_case(bad)
        with self.assertRaisesRegex(ValueError, 'unexpected loss'):
            compare(json.loads(tools['TOWNS'].read_bytes()), pins, '2026-12-31', exports())
        with tempfile.TemporaryDirectory() as folder:
            with self.assertRaises(ValueError):
                tools['sources'](Path(folder))

    def test_read_only_and_changed_approval(self):
        with tempfile.TemporaryDirectory() as folder:
            town, site = [Path(folder) / name for name in ['towns', 'sites']]
            town.write_text(json.dumps(base))
            site.write_text(json.dumps(pins))
            with patch.dict(tools['main'].__globals__, TOWNS=town, SITES=site,
                            sources=lambda _: ('2026-12-31', exports())):
                with patch('sys.argv', ['review']):
                    tools['main']()
                with patch('sys.argv', ['review', '--apply', 'stale']), self.assertRaises(ValueError):
                    tools['main']()
            self.assertEqual(json.loads(town.read_bytes()), base)
            self.assertEqual(json.loads(site.read_bytes()), pins)


if __name__ == '__main__':
    unittest.main()
