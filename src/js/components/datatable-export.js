/**
 * Data table exports (the `export` option of Ombri.table): the rows in view, as the table shows them
 * (search, filters and sort applied, hidden columns left out), saved as a CSV, Excel or PDF file, or printed.
 * Everything is written in the browser, with no library and no server:
 *
 *   csv     UTF-8 with a byte-order mark, so spreadsheet apps read accents right
 *   xlsx    an Office Open XML workbook: a bold, frozen header row with a filter, numbers kept as numbers and
 *           column widths fitted to the text (a ZIP written here, stored without compression)
 *   pdf     an A4 PDF, turned sideways for wide tables: a title, the date, a shaded header repeated on every
 *           page and "Page n of N" at the foot. It uses the PDF's built-in Helvetica, which covers Western
 *           European letters only; other scripts come out as "?", so tables in Arabic or Bangla print instead
 *   print   the table on its own on paper, in any script, through the browser's print dialog
 *
 *   exportTable(format, { title, file, columns: [{ label, end }], rows: [[value, …]] })
 *
 * A column's value is its csv(row) when it has one, else row[key]; numbers stay numbers in the workbook.
 */
import { html } from '../core/dom.js';
import { printSheets } from '../core/print.js';
import { t, num } from '../core/i18n.js';

/** The export formats a table offers, in the order its menu lists them */
export const FORMATS = ['csv', 'xlsx', 'pdf', 'print'];

/* ---------- Saving a file ---------- */
function save(name, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const asText = (v) => (v === null || v === undefined ? '' : String(v));
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

/* ---------- CSV ---------- */
function csv(tab) {
  const cell = (v) => {
    const s = asText(v);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const text = [tab.columns.map((c) => cell(c.label)), ...tab.rows.map((r) => r.map(cell))].map((l) => l.join(',')).join('\r\n');
  return new Blob([`\ufeff${text}`], { type: 'text/csv;charset=utf-8' });
}

/* ---------- ZIP, stored: enough for an xlsx ---------- */
const CRC = (() => {
  const tab = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    tab[n] = c >>> 0;
  }
  return tab;
})();
const crc32 = (bytes) => {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function zip(files) {
  const enc = new TextEncoder();
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const parts = [];
  const central = [];
  let offset = 0;
  for (const [name, text] of files) {
    const nameB = enc.encode(name);
    const data = enc.encode(text);
    const crc = crc32(data);
    const head = new DataView(new ArrayBuffer(30));
    head.setUint32(0, 0x04034b50, true);
    head.setUint16(4, 20, true);
    head.setUint16(6, 0x0800, true); // names are UTF-8
    head.setUint16(8, 0, true); // stored
    head.setUint16(10, dosTime, true);
    head.setUint16(12, dosDate, true);
    head.setUint32(14, crc, true);
    head.setUint32(18, data.length, true);
    head.setUint32(22, data.length, true);
    head.setUint16(26, nameB.length, true);
    parts.push(new Uint8Array(head.buffer), nameB, data);
    const dir = new DataView(new ArrayBuffer(46));
    dir.setUint32(0, 0x02014b50, true);
    dir.setUint16(4, 20, true);
    dir.setUint16(6, 20, true);
    dir.setUint16(8, 0x0800, true);
    dir.setUint16(10, 0, true);
    dir.setUint16(12, dosTime, true);
    dir.setUint16(14, dosDate, true);
    dir.setUint32(16, crc, true);
    dir.setUint32(20, data.length, true);
    dir.setUint32(24, data.length, true);
    dir.setUint16(28, nameB.length, true);
    dir.setUint32(42, offset, true);
    central.push(new Uint8Array(dir.buffer), nameB);
    offset += 30 + nameB.length + data.length;
  }
  const size = central.reduce((s, b) => s + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, size, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

/* ---------- XLSX ---------- */
// XML text: escaped, and without the control characters XML can't hold
const xml = (v) =>
  [...asText(v)]
    .filter((c) => {
      const n = c.charCodeAt(0);
      return n > 31 || n === 9 || n === 10 || n === 13;
    })
    .join('')
    .replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const colName = (i) => {
  let s = '';
  for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
};
function xlsx(tab) {
  const NS = 'http://schemas.openxmlformats.org';
  const cell = (v0, r, c, bold) => {
    const ref = `${colName(c)}${r}`;
    // a plain number written as text (a price from csv(row)) goes in as a number, so sums work
    const v = !bold && typeof v0 === 'string' && /^-?\d+(\.\d+)?$/.test(v0) ? Number(v0) : v0;
    if (isNum(v)) return `<c r="${ref}"${bold ? ' s="1"' : ''}><v>${v}</v></c>`;
    return `<c r="${ref}" t="inlineStr"${bold ? ' s="1"' : ''}><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
  };
  const all = [tab.columns.map((c) => c.label), ...tab.rows];
  const widths = tab.columns.map((_, c) => Math.min(60, Math.max(8, ...all.map((r) => asText(r[c]).length + 2))));
  const sheet =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="${NS}/spreadsheetml/2006/main">` +
    `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
    `<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols>` +
    `<sheetData>${all.map((row, r) => `<row r="${r + 1}">${row.map((v, c) => cell(v, r + 1, c, r === 0)).join('')}</row>`).join('')}</sheetData>` +
    `<autoFilter ref="A1:${colName(tab.columns.length - 1)}${all.length}"/></worksheet>`;
  // a sheet name has at most 31 characters and none of : \ / ? * [ ]
  const sheetName = xml((tab.title || 'Sheet').replace(/[:\\/?*[\]]/g, ' ').slice(0, 31));
  return zip([
    [
      '[Content_Types].xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="${NS}/package/2006/content-types">` +
        `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>` +
        `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
        `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
        `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
    ],
    [
      '_rels/.rels',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${NS}/package/2006/relationships">` +
        `<Relationship Id="rId1" Type="${NS}/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    ],
    [
      'xl/workbook.xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="${NS}/spreadsheetml/2006/main" xmlns:r="${NS}/officeDocument/2006/relationships">` +
        `<sheets><sheet name="${sheetName}" sheetId="1" r:id="rId1"/></sheets>` +
        `<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'${sheetName.replace(/'/g, "''")}'!$A$1:$${colName(tab.columns.length - 1)}$${all.length}</definedName></definedNames></workbook>`,
    ],
    [
      'xl/_rels/workbook.xml.rels',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${NS}/package/2006/relationships">` +
        `<Relationship Id="rId1" Type="${NS}/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
        `<Relationship Id="rId2" Type="${NS}/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    ],
    [
      'xl/styles.xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="${NS}/spreadsheetml/2006/main">` +
        `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>` +
        `<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>` +
        `<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>` +
        `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
        `<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs>` +
        `<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>` +
        `</styleSheet>`,
    ],
    ['xl/worksheets/sheet1.xml', sheet],
  ]);
}

/* ---------- PDF ---------- */
// Helvetica's WinAnsi letters: Latin-1, plus the typographic marks that sit in 0x80-0x9F
const WIN = {
  '€': 0x80,
  '‚': 0x82,
  '„': 0x84,
  '…': 0x85,
  '‘': 0x91,
  '’': 0x92,
  '“': 0x93,
  '”': 0x94,
  '•': 0x95,
  '–': 0x96,
  '—': 0x97,
  '™': 0x99,
  '−': 0x2d,
  '·': 0xb7,
};
const winCode = (ch) => {
  if (WIN[ch]) return WIN[ch];
  const c = ch.codePointAt(0);
  return c >= 0x20 && c <= 0xff && !(c >= 0x7f && c <= 0x9f) ? c : -1;
};
const writable = (s) => [...s].every((ch) => winCode(ch) > 0);
const pdfText = (s) =>
  `(${[...asText(s)]
    .map((ch) => {
      const c = winCode(ch);
      if (c < 0) return '?';
      if (ch === '(' || ch === ')' || ch === '\\') return `\\${ch}`;
      return c > 126 ? `\\${c.toString(8).padStart(3, '0')}` : ch;
    })
    .join('')})`;
// a rough width for Helvetica: narrow letters, wide ones and the rest
const widthOf = (s, size, bold) =>
  [...asText(s)].reduce(
    (w, ch) => w + (/[iljt.,:;'!|]/.test(ch) ? 0.28 : /[mwMW@]/.test(ch) ? 0.85 : /[A-Z0-9]/.test(ch) ? 0.64 : 0.52),
    0,
  ) *
  size *
  (bold ? 1.06 : 1);
function fit(s, room, size, bold) {
  const text = asText(s);
  if (widthOf(text, size, bold) <= room) return text;
  let out = text;
  while (out.length > 1 && widthOf(`${out}…`, size, bold) > room) out = out.slice(0, -1);
  return `${out}…`;
}

function pdf(tab, when) {
  const wide = tab.columns.length > 5;
  const [W, H] = wide ? [842, 595] : [595, 842];
  const M = 36;
  const ROW = 18;
  const SIZE = 8.5;
  const room = W - M * 2;
  // column widths share the page by how long their text runs, within limits
  const want = tab.columns.map((c, i) =>
    Math.min(220, Math.max(40, ...[c.label, ...tab.rows.slice(0, 200).map((r) => r[i])].map((v) => widthOf(asText(v), SIZE) + 12))),
  );
  const scale = room / want.reduce((a, b) => a + b, 0);
  const widths = want.map((w) => w * scale);
  const xs = widths.reduce((acc, w, i) => [...acc, acc[i] + w], [M]);
  const top = H - M - 44;
  const perPage = Math.max(1, Math.floor((top - M - 24) / ROW) - 1);
  const pages = [];
  for (let i = 0; i < Math.max(1, tab.rows.length); i += perPage) pages.push(tab.rows.slice(i, i + perPage));

  const say = (key, vars, plain) => {
    const s = t(key, vars);
    return writable(s) ? s : plain;
  };
  const cellAt = (v, i, y, bold) => {
    const size = SIZE;
    const pad = 6;
    const s = fit(v, widths[i] - pad * 2, size, bold);
    const x = tab.columns[i].end ? xs[i] + widths[i] - pad - widthOf(s, size, bold) : xs[i] + pad;
    return `BT /${bold ? 'F2' : 'F1'} ${size} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td ${pdfText(s)} Tj ET`;
  };
  const streams = pages.map((rows, p) => {
    const out = [];
    out.push(`0.13 0.15 0.18 rg BT /F2 15 Tf ${M} ${H - M - 14} Td ${pdfText(writable(tab.title) ? tab.title : tab.file)} Tj ET`);
    out.push(
      `0.42 0.45 0.5 rg BT /F1 8.5 Tf ${M} ${H - M - 30} Td ${pdfText(
        `${say('dt.printedOn', { date: when }, when)} · ${say('dt.rows', { n: num(tab.rows.length) }, String(tab.rows.length))}`,
      )} Tj ET`,
    );
    // header band
    out.push(`0.93 0.94 0.95 rg ${M} ${top - 6} ${room} ${ROW} re f`);
    out.push('0.13 0.15 0.18 rg');
    tab.columns.forEach((c, i) => out.push(cellAt(c.label, i, top, true)));
    rows.forEach((r, k) => {
      const y = top - ROW * (k + 1);
      out.push('0.13 0.15 0.18 rg');
      r.forEach((v, i) => out.push(cellAt(v, i, y, false)));
      out.push(`0.86 0.87 0.89 RG 0.5 w ${M} ${y - 6} m ${M + room} ${y - 6} l S`);
    });
    const foot = say('dt.pageOf', { n: p + 1, total: pages.length }, `${p + 1} / ${pages.length}`);
    out.push(`0.42 0.45 0.5 rg BT /F1 8 Tf ${(W / 2 - widthOf(foot, 8) / 2).toFixed(2)} ${M - 12} Td ${pdfText(foot)} Tj ET`);
    return out.join('\n');
  });

  // objects: 1 catalog, 2 page tree, 3 and 4 the fonts, then a page and its content for each page
  const objs = [];
  objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objs[2] = `<< /Type /Pages /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}] /Count ${pages.length} >>`;
  objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objs[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  streams.forEach((s, i) => {
    objs[5 + i * 2] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`;
    objs[6 + i * 2] = `<< /Length ${s.length} >>\nstream\n${s}\nendstream`;
  });
  // every character written is ASCII (others are escaped), so string length is byte length
  let out = '%PDF-1.4\n';
  const at = [];
  for (let i = 1; i < objs.length; i++) {
    at[i] = out.length;
    out += `${i} 0 obj\n${objs[i]}\nendobj\n`;
  }
  const xref = out.length;
  out += `xref\n0 ${objs.length}\n0000000000 65535 f \n${at
    .slice(1)
    .map((o) => `${String(o).padStart(10, '0')} 00000 n \n`)
    .join('')}`;
  out += `trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([out], { type: 'application/pdf' });
}

/* ---------- Print view ---------- */
function printView(tab, when) {
  printSheets([
    html`<div class="dt-print">
      <h1>${tab.title}</h1>
      <p>${t('dt.printedOn', { date: when })} · ${t('dt.rows', { n: num(tab.rows.length) })}</p>
      <table>
        <thead>
          <tr>
            ${tab.columns.map((c) => html`<th scope="col" class="${c.end ? 'end' : ''}">${c.label}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${tab.rows.map(
            (r) =>
              html`<tr>
                ${r.map((v, i) => html`<td class="${tab.columns[i].end ? 'end' : ''}">${asText(v)}</td>`)}
              </tr>`,
          )}
        </tbody>
      </table>
    </div>`,
  ]);
}

/** Write the table in one format: a file download, or the print dialog. Returns the file name (or ''). */
export function exportTable(format, tab) {
  const when = new Date().toLocaleDateString(document.documentElement.lang || 'en', { year: 'numeric', month: 'short', day: 'numeric' });
  const base = (tab.file || tab.title || 'table').replace(/\.(csv|xlsx|pdf)$/i, '');
  if (format === 'print') {
    printView(tab, when);
    return '';
  }
  const file = `${base}.${format}`;
  if (format === 'csv') save(file, csv(tab));
  else if (format === 'xlsx') save(file, xlsx(tab));
  else if (format === 'pdf') save(file, pdf(tab, when));
  return file;
}
