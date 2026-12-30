// Run with a local veraPDF installation. No report leaves the machine.
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { defaults } from '../../src/lib/tools/model.mjs';
import { fresh } from '../../src/lib/tools/files.mjs';
import { report } from '../../src/lib/tools/report.mjs';

const dir = await mkdtemp(join(tmpdir(), 'mdg-ua-'));
const sample = (inputs) => fresh({ ...defaults, ...inputs });
const scenarios = [
  ['single', [sample({})]],
  [
    'comparison',
    [
      sample({ years: 15 }),
      sample({ years: 15, town: 'south-portland', sales: 0 }),
    ],
  ],
  [
    'personal',
    [
      sample({
        personal: true,
        contribution: 5000,
        share: 5,
        exit: 12,
        price: 500000,
      }),
    ],
  ],
];
try {
  const files = [];
  for (const [name, stores] of scenarios) {
    const path = join(dir, name + '.pdf');
    await writeFile(path, await report(stores, name === 'personal'));
    files.push(path);
  }
  files.push(...process.argv.slice(2));
  const jar = process.env.VERAPDF_JAR;
  const cmd = jar ? process.env.JAVA || 'java' : 'verapdf';
  const args = jar ? ['-jar', jar] : [];
  for (const path of files) {
    const xml = execFileSync(
      cmd,
      [...args, '-f', 'ua1', '--format', 'xml', path],
      { encoding: 'utf8', maxBuffer: 16000000 },
    );
    const result = xml.match(/<validationReport\b[^>]*>/g) ?? [];
    if (result.length !== 1 || !result[0].includes('isCompliant="true"')) {
      console.error(xml);
      throw new Error('PDF/UA-1 validation failed for ' + path);
    }
    console.log(
      'PASS PDF/UA-1 automated checks',
      path,
      xml.match(/<details [^>]*>/)?.[0],
    );
  }
} finally {
  await rm(dir, { recursive: true, force: true });
}
