import { parse } from 'parse5';
import { appendFileSync, readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const skip = new Set(['nav', 'script', 'style', 'svg', 'noscript', 'form', 'button', 'template']);

export function measure(html) {
  const headings = [];
  function visit(node, active = false) {
    const tag = node.tagName;
    const classes = node.attrs?.find(a => a.name === 'class')?.value || '';
    if (skip.has(tag) || /auto-related|related-articles|guide-sidebar|blog-sidebar|related-posts|table-of-contents|breadcrumbs/.test(classes)) return '';
    if (node.nodeName === '#text') return active ? node.value : '';
    const content = (node.childNodes || []).map(child => visit(child, active || tag === 'main'))
      .join(' ').replace(/\s+/g, ' ').trim();
    if (content && ['h2', 'summary'].includes(tag)) headings.push(content);
    return content;
  }
  const words = visit(parse(html)).match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length || 0;
  return { words, headings };
}

export function compare(before, after) {
  const removed = before.words - after.words;
  return {
    flag: removed >= 150 && removed * 10 >= before.words * 3,
    missing: before.headings.filter(h => !after.headings.includes(h))
  };
}

function pages(root) {
  const files = readdirSync(root, { recursive: true }).filter(file => /(^|[\\/])index\.html$/.test(file));
  if (!files.length) throw new Error('Missing built pages in ' + root);
  return new Map(files.map(file => ['/' + file.split(sep).slice(0, -1).join('/'), join(root, file)]));
}

function report(base, candidate) {
  const old = pages(base), next = pages(candidate);
  const lines = ['## Rendered editorial changes', '', 'Path | Words before → after | Missing or renamed headings and questions',
    '--- | --- | ---'];
  const escape = s => s.replaceAll('|', '\\|').replaceAll('<', '&lt;').replaceAll('\n', ' ');
  let flags = 0, measured = 0;
  for (const [path, file] of old) {
    const before = measure(readFileSync(file, 'utf8'));
    if (!before.words) continue;
    measured++;
    const after = next.has(path) ? measure(readFileSync(next.get(path), 'utf8')) : { words: 0, headings: [] };
    const { flag, missing } = compare(before, after);
    if (before.words === after.words && !missing.length) continue;
    const change = path + ' ' + before.words + ' → ' + after.words;
    if (flag) {
      flags++;
      console.warn('::warning::Editorial review required for ' + change.replaceAll('%', '%25').replace(/[\r\n]/g, ' '));
    }
    lines.push([escape(path), (flag ? '**Review** ' : '') + before.words + ' → ' + after.words,
      escape(missing.join(' · ').slice(0, 500)) || '—'].join(' | '));
  }
  if (!measured) throw new Error('No baseline main content found');
  lines.splice(1, 0, '', measured + ' original pages checked. ' + flags + ' substantial cuts. Review omissions before merging.');
  console.log(lines.join('\n'));
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [, , base, candidate] = process.argv;
  if (!base || !candidate) throw new Error('Supply the original and candidate dist directories');
  report(base, candidate);
}
