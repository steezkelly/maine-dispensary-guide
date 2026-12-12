import assert from 'node:assert/strict';
import { test } from 'node:test';
import notice from '../../data/editorial/testing-rule-notice.json' with { type: 'json' };
import { readTestingRuleNotice } from '../testing-rule-notice.ts';

test('the current editable notice passes validation without pinning its date', () => {
  assert.equal(readTestingRuleNotice(notice).effectiveDate, notice.effectiveDate);
});

test('a one-field edit changes the date without shifting time zones or links', () => {
  const fixture = { ...notice, headlinePrefix: 'Rule takes effect', effectiveDate: '2030-01-02' };
  const first = readTestingRuleNotice(fixture);
  const next = readTestingRuleNotice({ ...fixture, effectiveDate: '2030-01-03' });
  assert.equal(first.headline, 'Rule takes effect January 2, 2030.');
  assert.equal(next.headline, 'Rule takes effect January 3, 2030.');
  assert.deepEqual(next.chapters, first.chapters);
});

test('impossible and non-ISO dates fail with an editable-field error', () => {
  for (const effectiveDate of ['2026-02-30', '12/07/2026']) {
    assert.throws(() => readTestingRuleNotice({ ...notice, effectiveDate }), /effectiveDate:/);
  }
});

test('links must be equivalent to public Maine government HTTPS sources', () => {
  for (const url of [
    'http://maine.gov/',
    'https://notmaine.gov/',
    'https://maine.gov.example.com/',
    'https://user@maine.gov/',
    'https://maine.gov:444/',
  ]) {
    assert.throws(() => readTestingRuleNotice({
      ...notice, resources: { ...notice.resources, url },
    }), /resources\.url:/);
  }
});

test('missing references and unexpected fields fail rather than disappearing', () => {
  assert.throws(() => readTestingRuleNotice({ ...notice, chapters: notice.chapters.slice(0, 1) }), /chapters:/);
  assert.throws(() => readTestingRuleNotice({ ...notice, arbitraryHtml: '<h1>unexpected</h1>' }), /arbitraryHtml/);
});
