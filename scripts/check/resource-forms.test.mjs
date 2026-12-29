import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// Run after the static build. These checks never navigate or submit a form.
const paths = [
  'download-checklist', 'market-stats', 'report/q3-2026',
  'download/compliance-self-assessment', 'download/first-timer-field-guide',
  'download/founders-bible', 'download/maine-cannabis-industry-report-q3-2026',
  'download/metrc-reconciliation-checklist',
];

for (const path of paths) {
  test(path + ' offers a draft without posting or qualifying the button', () => {
    const html = readFileSync('dist/' + path + '/index.html', 'utf8');
    const forms = [...html.matchAll(/<form\b[^>]*class="lead-intake-form"[^>]*>[\s\S]*?<\/form>/g)];
    assert.equal(forms.length, 1);
    const form = forms[0][0];
    assert.match(form, /\smethod="dialog"/);
    assert.match(form, /\sdata-endpoint(?:="")?(?=\s|>)/);
    assert.doesNotMatch(form, /data-cta-id|\s(?:form)?action=/);
    assert.doesNotMatch(html, /\/api\/lead\b/);
    assert.match(form, /type="submit"[^>]*>Open email draft</);
    assert.match(form, /name="consent" required/);
    const recipient = (path === 'market-stats' ? 'press' : 'leads') + '@mainedispensaryguide.com';
    assert.ok(form.includes('data-lead-to="' + recipient + '"'));
    assert.ok(html.includes('If no draft opens, email ' + recipient));
    if (path.startsWith('download/')) {
      const pdf = html.match(/href="(\/downloads\/[^"]+\.pdf)"/)?.[1];
      assert.ok(pdf && existsSync('dist' + pdf), 'direct PDF must remain available');
    }
  });
}
