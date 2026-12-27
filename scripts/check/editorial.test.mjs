import test from 'node:test';
import assert from 'node:assert/strict';
import { measure, compare } from './editorial.mjs';

test('only reader content and useful headings count', () => {
  const html = '<header>Top</header><main><nav>Skip this</nav><h2>Before travel</h2>' +
    '<details><summary>Which ID?</summary>Check both.</details><aside class="auto-related">More</aside>' +
    '<script>ignore()</script></main><footer>Other text</footer>';
  assert.deepEqual(measure(html), { words: 6, headings: ['Before travel', 'Which ID?'] });
  assert.deepEqual(compare(measure(html), measure('<main><h2>Before travel</h2></main>')).missing, ['Which ID?']);
});

test('both limits must be reached, including exact thresholds and removals', () => {
  const flag = (a, b) => compare({ words: a, headings: [] }, { words: b, headings: [] }).flag;
  assert.equal(flag(500, 350), true);
  assert.equal(flag(501, 351), false);
  assert.equal(flag(300, 151), false);
  assert.equal(flag(150, 0), true);
  assert.equal(flag(500, 900), false);
});
