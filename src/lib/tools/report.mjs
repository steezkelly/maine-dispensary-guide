import { tagReport } from './pdf-tags.mjs';
import { PDFDocument, PDFName, StandardFonts, rgb } from 'pdf-lib';
import {
  project,
  annual,
  percent,
  money,
  options,
  programs,
  lease,
  version,
} from './model.mjs';
import { towns, changed, density } from './files.mjs';
async function fontBytes(url) {
  if (url.protocol === 'file:') {
    const { readFile } = process.getBuiltinModule('fs/promises');
    return readFile(url);
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error('Report font unavailable');
  return response.arrayBuffer();
}

const title = 'Maine Dispensary Guide financial projection';
const metadata = `<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about="" xmlns:pdfuaid="http://www.aiim.org/pdfua/ns/id/" xmlns:dc="http://purl.org/dc/elements/1.1/">
      <pdfuaid:part>1</pdfuaid:part>
      <dc:title><rdf:Alt><rdf:li xml:lang="x-default">${title}</rdf:li></rdf:Alt></dc:title>
    </rdf:Description>
  </rdf:RDF>
</x:xmpmeta>`;

export async function report(stores, personal = false, format = 'pdf') {
  const transcript = [
    'Maine Dispensary Guide | Planning illustration | Model ' + version,
    'mainedispensaryguide.com/roi-calculator',
  ];
  const pdf = await PDFDocument.create();
  // Keep text export independent of font downloads. Subsetting Arimo with
  // fontkit drops visible glyphs in some viewers, so embed the full faces.
  if (format !== 'text')
    pdf.registerFontkit((await import('@pdf-lib/fontkit')).default);
  const [font, bold] =
    format === 'text'
      ? await Promise.all([
          pdf.embedFont(StandardFonts.Helvetica),
          pdf.embedFont(StandardFonts.HelveticaBold),
        ])
      : await Promise.all(
          [
            new URL('./arimo/regular.ttf', import.meta.url),
            new URL('./arimo/bold.ttf', import.meta.url),
          ].map(async (url) =>
            pdf.embedFont(await fontBytes(url), { subset: false }),
          ),
        );
  pdf.setTitle(title);
  const stream = pdf.context.stream(metadata, {
    Type: 'Metadata',
    Subtype: 'XML',
  });
  pdf.catalog.set(PDFName.of('Metadata'), pdf.context.register(stream));
  pdf.setLanguage('en-US');
  const pine = rgb(0.06, 0.24, 0.19),
    rust = rgb(0.65, 0.24, 0.1);
  const tags = tagReport(pdf);
  let page, y;
  function line(text, size = 10, heavy = false, color = pine, role = 'P') {
    const element = role ? tags.node(role) : null;
    const draw = (row, face) =>
      tags.mark(element, () =>
        page.drawText(row, { x: 42, y, size, font: face, color }),
      );
    if (size < 20 && !text.startsWith('MAINE DISPENSARY GUIDE     /'))
      transcript.push(text);
    const ensureSpace = () => {
      if (y < 51 && size < 20) sheet('Projection continued');
    };
    const face = heavy ? bold : font;
    let row = '';
    for (const word of text.split(' ')) {
      if (face.widthOfTextAtSize(row + word, size) > 524) {
        ensureSpace();
        draw(row, face);
        y -= size + 3;
        row = '';
      }
      row += word + ' ';
    }
    ensureSpace();
    draw(row, face);
    y -= size + 4;
  }
  function sheet(title) {
    if (title !== 'Projection continued') transcript.push('', title, '');
    page = pdf.addPage([612, 792]);
    tags.startPage(page);
    y = 746;
    line(
      'MAINE DISPENSARY GUIDE     /     FINANCIAL SIMULATOR                                         ' +
        pdf.getPageCount(),
      10,
      true,
      pine,
      null,
    );
    tags.artifact(() =>
      page.drawLine({
        start: { x: 42, y: y + 3 },
        end: { x: 566, y: y + 3 },
        color: pine,
        thickness: 1.2,
      }),
    );
    y -= 22;
    line(
      title,
      20,
      true,
      pine,
      title === 'Projection continued'
        ? null
        : pdf.getPageCount() === 1
          ? 'H1'
          : 'H2',
    );
    tags.artifact(() =>
      page.drawText(
        'mainedispensaryguide.com/roi-calculator    |    Planning illustration    |    Model ' +
          version,
        { x: 42, y: 24, font, size: 9, color: pine },
      ),
    );
  }
  if (stores.length === 2) {
    sheet('Town comparison');
    const l = lease(...stores);
    line(
      'Monthly lease difference ' +
        money(l.gap) +
        ' at ' +
        money(l.unit) +
        ' per sale after inventory. ' +
        (l.units === null
          ? 'Extra sales cannot close the gap.'
          : l.units + ' additional sales would cover rent alone.'),
      12,
    );
  }
  for (const [i, s] of stores.entries()) {
    const r = project(s),
      f = s.facts,
      title = i + 1 + '. ' + towns[s.town].name + ' / ' + programs[s.program];
    if (stores.length === 1) sheet('Store projection');
    y -= 12;
    tags.artifact(() =>
      page.drawRectangle({
        x: 42,
        y: y - 6,
        width: 524,
        height: 24,
        color: rgb(0.91, 0.95, 0.92),
      }),
    );
    line('  ' + title, 15, true, pine, 'H2');
    y -= 4;
    line(
      s.start +
        ' through ' +
        r.months.at(-1).date +
        '   |   ' +
        f.count +
        ' records as of ' +
        f.date +
        '   |   Residents ' +
        (f.population ?? 'unknown') +
        ' (ACS ' +
        f.populationYear +
        ')   |   ' +
        density(f) +
        ' per 10,000',
    );
    line((changed(s) ? 'Older data. ' : '') + r.warning, 10, true, rust);
    line(
      'Base monthly sales ' +
        money(r.revenue) +
        '   |   Operating surplus before fees and income tax ' +
        money(r.surplus),
    );
    line(
      'Break-even transactions before fees ' +
        (r.units ?? 'unreachable') +
        '   |   Lowest cash ' +
        money(r.low) +
        '   |   Gap ' +
        money(r.gap),
    );
    line(
      'Monthly rent ' +
        money(s.rent) +
        '   |   Month one cash before financing ' +
        money(r.months[0].flow) +
        '   |   Ending cash ' +
        money(r.months.at(-1).closing),
    );
    line(
      'Municipal authorization ' +
        (f.optIn ? 'recorded ' + f.optIn : 'unconfirmed') +
        '. Check the site and applicable fees with the clerk.',
    );
    y -= 6;
    for (const [label, v] of [
      ['Business', r.business],
      ['Combined owners', r.owners],
      ...(personal && s.personal ? [['My share', r.mine]] : []),
    ]) {
      line(
        label +
          '   /   Invested ' +
          money(v.invested) +
          '   /   Returned ' +
          money(v.received) +
          '   /   ROI ' +
          percent(v.roi),
        10,
        true,
      );
      line(
        'Payback ' +
          (v.payback ? 'month ' + v.payback : 'not reached') +
          '   |   Unrecovered ' +
          money(v.remaining),
      );
    }
    y -= 14;
  }
  for (const [i, s] of stores.entries()) {
    const r = project(s),
      years = annual(r.months),
      f = s.facts;
    sheet(i + 1 + '. ' + towns[s.town].name + ' / annual totals');
    line(
      'Closing cash by projection year   /   Negative balances indicate missing funding',
    );
    const peak = Math.max(1, ...years.map((v) => Math.abs(v.closing)));
    tags.figure(
      'Closing cash by year. ' +
        years.map((v) => 'Year ' + v.year + ', ' + money(v.closing)).join('. '),
      () => {
        years.forEach((v, j) => {
          const h = (46 * v.closing) / peak,
            x = 45 + j * (510 / years.length);
          page.drawRectangle({
            x,
            y: y - 45 + Math.min(0, h),
            width: Math.min(72, 360 / years.length),
            height: Math.abs(h),
            color: h < 0 ? rust : pine,
          });
          page.drawText(String(j + 1), { x, y: y - 105, size: 9, font });
        });
        page.drawLine({
          start: { x: 42, y: y - 45 },
          end: { x: 560, y: y - 45 },
          color: pine,
          thickness: 0.6,
        });
      },
    );
    y -= 130;
    const addRow = tags.table();
    let columns;
    function table(values, head = false) {
      if (head) columns = values;
      else
        transcript.push(
          '',
          ...values.map(
            (value, index) => (index ? columns[index] : 'Year') + ': ' + value,
          ),
        );

      if (head || Number(values[0]) % 2 === 0)
        tags.artifact(() =>
          page.drawRectangle({
            x: 40,
            y: y - 4,
            width: 526,
            height: 15,
            color: rgb(0.91, 0.95, 0.92),
          }),
        );
      const cell = addRow();
      values.forEach((v, j) =>
        cell(head ? 'Column' : j === 0 ? 'Row' : null, () =>
          page.drawText(String(v), {
            x: j ? 72 + (j - 1) * 83 : 42,
            y,
            font: head ? bold : font,
            size: Math.min(
              8,
              (79 * 1000) /
                (head ? bold : font).widthOfTextAtSize(String(v), 1000),
            ),
            color: pine,
          }),
        ),
      );
      y -= 15;
    }
    table(
      [
        'Year',
        'Sales',
        'Pretax surplus',
        'Store flow',
        'Tax paid',
        'Distributions',
        'Closing cash',
      ],
      true,
    );
    years.forEach((v) =>
      table([v.year, ...Object.values(v).slice(1).map(money)]),
    );
    y -= 6;
    line('Assumptions', 13, true, pine, 'H3');
    line(
      'Setup ' +
        money(s.setup) +
        '   |   Opening inventory ' +
        money(s.stock) +
        '   |   Working cash ' +
        money(s.working),
    );
    line(
      'Monthly transactions ' +
        s.sales +
        ' at ' +
        money(s.ticket) +
        ' before sales tax. Margin ' +
        s.margin +
        '%. Extra inventory ' +
        money(s.extra) +
        '.',
    );
    line(
      'Rent ' +
        money(s.rent) +
        '   |   Owner payroll ' +
        money(s.wages) +
        '   |   Other expenses ' +
        money(s.other),
    );
    line(
      'Delay ' +
        s.delay +
        ' months. Ramp ' +
        s.ramp +
        ' months. Annual growth ' +
        s.growth +
        '%. Seasonality +/-' +
        s.season +
        '%. Cost growth ' +
        s.inflation +
        '%.',
    );
    line(
      'State application ' +
        money(s.application) +
        '   |   Annual state ' +
        money(s.annual) +
        '   |   State renewal application ' +
        money(s.renewal),
    );
    line(
      'Local first year ' +
        money(s.initialLocal) +
        '   |   Local renewal ' +
        money(s.local),
    );
    line(
      'Loan ' +
        money(s.loan) +
        ' at ' +
        s.rate +
        '% for ' +
        s.term +
        ' months. Reserve ' +
        money(s.reserve) +
        '. Payout ' +
        s.payout +
        '%.',
    );
    line(
      'Sale ' +
        (s.exit
          ? 'month ' +
            s.exit +
            ' at ' +
            money(s.price) +
            ' less ' +
            money(s.selling) +
            ' costs and ' +
            money(r.months.at(-1).payoff) +
            ' payoff.'
          : 'excluded.'),
    );
    if (personal && s.personal)
      line(
        'Personal cash contribution ' +
          money(s.contribution) +
          '   |   Payout ' +
          s.share +
          '%',
      );
    line('Taxes and sources', 12, true, pine, 'H3');
    const tax = (v) =>
      v === null ? 'unknown' : s.tax === 'custom' ? money(v) : v + '%';
    line(
      s.tax === 'none'
        ? 'Before income tax. No tax payments included.'
        : options.tax[s.tax] +
            '   |   ' +
            options.payer[s.payer] +
            '   |   ' +
            options.interval[s.interval] +
            (s.tax === 'none'
              ? ''
              : '   |   Federal ' +
                tax(s.federal) +
                '   |   Maine ' +
                tax(s.maine)),
    );
    line(
      'Pretax business ROI ' +
        percent(
          project({ ...s, tax: 'none', federal: null, maine: null }).business
            .roi,
        ) +
        ' vs selected ' +
        percent(r.business.roi) +
        '. Future treatment assumed. Other personal taxes excluded.',
    );
    line(
      'OCP licensee and registrant searches ' +
        f.date +
        ' / OCP fee FAQ reviewed ' +
        f.feeDate +
        (f.localDate ? ' / municipal rates checked ' + f.localDate : '') +
        ' / confirm local approval and timing.',
      9,
    );
    line(
      'OCP Ch. 10 p. 22 / IRS Notice 2027-6 (transition only) / Maine Title 36 sections 5122 and 5200-A. Verify with an adviser.',
      9,
    );
    line(
      'Sources and definitions: mainedispensaryguide.com/roi-calculator#methodology',
      9,
    );
  }
  if (format === 'text') return transcript.join('\n') + '\n';
  return pdf.save();
}
