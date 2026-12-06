import assert from 'node:assert/strict';
import { test } from 'node:test';
import notice from '../../data/editorial/testing-rule-notice.json' with { type: 'json' };
import { readTestingRuleNotice } from '../testing-rule-notice.ts';

test('published notice renders the validated date without a time zone shift', () => {
  assert.equal(readTestingRuleNotice(notice).headline, `${notice.headlinePrefix} December 7, 2026.`);
});

test('a single content edit changes the headline', () => {
  const next = readTestingRuleNotice({ ...notice, effectiveDate: '2027-01-01' });
  assert.match(next.headline, /January 1, 2027\.$/);
  assert.deepEqual(next.chapters, notice.chapters);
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
