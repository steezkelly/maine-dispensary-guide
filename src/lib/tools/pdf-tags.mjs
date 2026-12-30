import {
  PDFName,
  PDFHexString,
  PDFOperator,
  beginMarkedContent,
  endMarkedContent,
} from 'pdf-lib';

// Keep the logical order independent of chart coordinates and printed furniture.
export function tagReport(pdf) {
  const ctx = pdf.context;
  const nums = ctx.obj([]);
  const parentTree = ctx.register(ctx.obj({ Nums: nums }));
  const children = ctx.obj([]);
  const root = ctx.register(
    ctx.obj({ Type: 'StructTreeRoot', K: children, ParentTree: parentTree }),
  );
  pdf.catalog.set(PDFName.of('StructTreeRoot'), root);
  pdf.catalog.set(PDFName.of('MarkInfo'), ctx.obj({ Marked: true }));
  pdf.catalog.getOrCreateViewerPreferences().setDisplayDocTitle(true);
  const document = node('Document', { ref: root, children });

  function node(role, parent = document, properties = {}) {
    const children = ctx.obj([]);
    const ref = ctx.register(
      ctx.obj({
        Type: 'StructElem',
        S: role,
        P: parent.ref,
        K: children,
        ...properties,
      }),
    );
    parent.children.push(ref);
    return { role, ref, children };
  }

  let page, parents;
  function startPage(next) {
    page = next;
    const key = ctx.obj(nums.size() / 2);
    page.node.set(PDFName.of('StructParents'), key);
    page.node.set(PDFName.of('Tabs'), PDFName.of('S'));
    parents = ctx.obj([]);
    nums.push(key);
    nums.push(ctx.register(parents));
  }

  function mark(element, draw) {
    if (!element) page.pushOperators(beginMarkedContent('Artifact'));
    else {
      const MCID = parents.size();
      parents.push(element.ref);
      element.children.push(ctx.obj({ Type: 'MCR', Pg: page.ref, MCID }));
      page.pushOperators(
        PDFOperator.of('BDC', [PDFName.of(element.role), ctx.obj({ MCID })]),
      );
    }
    draw();
    page.pushOperators(endMarkedContent());
  }
  const artifact = (draw) => mark(null, draw);
  const figure = (alt, draw) =>
    mark(node('Figure', document, { Alt: PDFHexString.fromText(alt) }), draw);
  function table() {
    const table = node('Table');
    return () => {
      const row = node('TR', table);
      return (scope, draw) =>
        mark(
          scope
            ? node('TH', row, { A: { O: 'Table', Scope: scope } })
            : node('TD', row),
          draw,
        );
    };
  }
  return { startPage, node, mark, artifact, figure, table };
}
