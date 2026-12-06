// A small .xlsx writer (inline strings, numbers and dates, a bold frozen header row, column widths) and a reader for the
// first sheet of a guest list. The writer skips autofilter and defined names, the usual cause of Excel's "repair" prompt.
(root => {
  'use strict';

  const encoder = new TextEncoder();
  const NAMESPACE = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const RELATIONSHIPS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const PACKAGE_RELATIONSHIPS = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const STYLE = {header: 1, date: 2, text: 3};
  const EXCEL_CELL_LIMIT = 32767;

  const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let index = 0; index < bytes.length; index++) crc = CRC_TABLE[(crc ^ bytes[index]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  function dosTimeAndDate(date) {
    const time = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
    const day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
    return [time, day];
  }

  function storedZip(files, now = new Date()) {
    const [time, day] = dosTimeAndDate(now);
    const chunks = [];
    const directory = [];
    let offset = 0;
    files.forEach(({name, text}) => {
      const nameBytes = encoder.encode(name);
      const data = encoder.encode(text);
      const crc = crc32(data);
      const local = new DataView(new ArrayBuffer(30));
      [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, time, 2], [12, day, 2], [14, crc, 4],
        [18, data.length, 4], [22, data.length, 4], [26, nameBytes.length, 2], [28, 0, 2]]
        .forEach(([at, value, size]) => (size === 4 ? local.setUint32(at, value, true) : local.setUint16(at, value, true)));
      const central = new DataView(new ArrayBuffer(46));
      [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, time, 2], [14, day, 2], [16, crc, 4],
        [20, data.length, 4], [24, data.length, 4], [28, nameBytes.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2],
        [36, 0, 2], [38, 0, 4], [42, offset, 4]]
        .forEach(([at, value, size]) => (size === 4 ? central.setUint32(at, value, true) : central.setUint16(at, value, true)));
      chunks.push(new Uint8Array(local.buffer), nameBytes, data);
      directory.push(new Uint8Array(central.buffer), nameBytes);
      offset += 30 + nameBytes.length + data.length;
    });
    const directorySize = directory.reduce((sum, part) => sum + part.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    [[0, 0x06054b50, 4], [4, 0, 2], [6, 0, 2], [8, files.length, 2], [10, files.length, 2], [12, directorySize, 4],
      [16, offset, 4], [20, 0, 2]]
      .forEach(([at, value, size]) => (size === 4 ? end.setUint32(at, value, true) : end.setUint16(at, value, true)));
    const parts = [...chunks, ...directory, new Uint8Array(end.buffer)];
    const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
    let at = 0;
    parts.forEach(part => { out.set(part, at); at += part.length; });
    return out;
  }

  const INVALID_XML = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g;
  const SURROGATES = /[\ud800-\udbff][\udc00-\udfff]|[\ud800-\udfff]/g;

  function xmlText(value) {
    return String(value).replace(INVALID_XML, '').replace(SURROGATES, pair => (pair.length === 2 ? pair : '')).slice(0, EXCEL_CELL_LIMIT)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function columnName(index) {
    let name = '';
    for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
    return name;
  }

  // Excel dates have no time zone, so the serial number carries the wall-clock time of whoever downloads the file.
  function excelSerial(date) {
    return (date.getTime() - date.getTimezoneOffset() * 60000) / 86400000 + 25569;
  }

  function cellXml(value, type, reference) {
    if (value == null || value === '') return '';
    if (type === 'date') {
      const date = value instanceof Date ? value : new Date(value);
      if (isNaN(date.getTime())) return '';
      return `<c r="${reference}" s="${STYLE.date}"><v>${excelSerial(date)}</v></c>`;
    }
    if (type === 'number' && typeof value === 'number' && isFinite(value)) return `<c r="${reference}"><v>${value}</v></c>`;
    return `<c r="${reference}" t="inlineStr" s="${STYLE.text}"><is><t xml:space="preserve">${xmlText(value)}</t></is></c>`;
  }

  function sheetXml({columns, rows}) {
    const header = `<row r="1">${columns.map((column, index) =>
      `<c r="${columnName(index)}1" t="inlineStr" s="${STYLE.header}"><is><t xml:space="preserve">${xmlText(column.header)}</t></is></c>`).join('')}</row>`;
    const body = rows.map((row, rowIndex) => {
      const number = rowIndex + 2;
      return `<row r="${number}">${columns.map((column, index) => cellXml(row[index], column.type, `${columnName(index)}${number}`)).join('')}</row>`;
    }).join('');
    const widths = columns.map((column, index) =>
      `<col min="${index + 1}" max="${index + 1}" width="${column.width || 14}" customWidth="1"${column.type === 'text' ? ` style="${STYLE.text}"` : ''}/>`).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="${NAMESPACE}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>${widths}</cols><sheetData>${header}${body}</sheetData></worksheet>`;
  }

  function safeSheetNames(sheets) {
    const used = new Set();
    return sheets.map(({name}, index) => {
      let base = String(name || `Sheet ${index + 1}`).replace(/[\[\]:*?/\\]/g, ' ').replace(/^'+|'+$/g, '').trim().slice(0, 31) || `Sheet ${index + 1}`;
      let candidate = base;
      for (let n = 2; used.has(candidate.toLowerCase()); n++) candidate = `${base.slice(0, 31 - String(n).length - 1)} ${n}`;
      used.add(candidate.toLowerCase());
      return candidate;
    });
  }

  const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="${NAMESPACE}"><numFmts count="1"><numFmt numFmtId="164" formatCode="d mmm yyyy, h:mm AM/PM"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><name val="Calibri"/><family val="2"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF7DFD9"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;

  function workbook(sheets, now = new Date()) {
    const names = safeSheetNames(sheets);
    const files = [
      {name: '[Content_Types].xml', text: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, index) =>
        `<Override PartName="/xl/worksheets/sheet${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`},
      {name: '_rels/.rels', text: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${PACKAGE_RELATIONSHIPS}"><Relationship Id="rId1" Type="${RELATIONSHIPS}/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
      {name: 'xl/workbook.xml', text: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="${NAMESPACE}" xmlns:r="${RELATIONSHIPS}"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${names.map((name, index) =>
        `<sheet name="${xmlText(name)}" sheetId="${index + 1}" r:id="rId${index + 1}"/>`).join('')}</sheets></workbook>`},
      {name: 'xl/_rels/workbook.xml.rels', text: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${PACKAGE_RELATIONSHIPS}">${sheets.map((_, index) =>
        `<Relationship Id="rId${index + 1}" Type="${RELATIONSHIPS}/worksheet" Target="worksheets/sheet${index + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="${RELATIONSHIPS}/styles" Target="styles.xml"/></Relationships>`},
      {name: 'xl/styles.xml', text: STYLES},
      ...sheets.map((sheet, index) => ({name: `xl/worksheets/sheet${index + 1}.xml`, text: sheetXml(sheet)}))
    ];
    return storedZip(files, now);
  }

  // ---------- reading ----------

  const decoder = new TextDecoder();

  async function inflateRaw(bytes) {
    if (typeof DecompressionStream !== 'function') throw new Error('This browser can’t open Excel files. Save the list as CSV and upload that.');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  function zipEntries(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let end = -1;
    for (let at = bytes.length - 22; at >= Math.max(0, bytes.length - 65557); at--) {
      if (view.getUint32(at, true) === 0x06054b50) { end = at; break; }
    }
    if (end < 0) throw new Error('That file isn’t an Excel file');
    const entries = new Map();
    let at = view.getUint32(end + 16, true);
    for (let index = view.getUint16(end + 10, true); index > 0; index--) {
      if (view.getUint32(at, true) !== 0x02014b50) throw new Error('That Excel file looks damaged');
      const nameLength = view.getUint16(at + 28, true);
      const localAt = view.getUint32(at + 42, true);
      const dataAt = localAt + 30 + view.getUint16(localAt + 26, true) + view.getUint16(localAt + 28, true);
      entries.set(decoder.decode(bytes.subarray(at + 46, at + 46 + nameLength)), {
        method: view.getUint16(at + 10, true),
        data: bytes.subarray(dataAt, dataAt + view.getUint32(at + 20, true))
      });
      at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
    }
    return entries;
  }

  const XML_ENTITIES = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'"};
  const unescapeXml = text => text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (whole, name) => {
    if (name[0] !== '#') return XML_ENTITIES[name.toLowerCase()];
    const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
    return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
  });
  const attribute = (tag, name) => {
    const found = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
    return found ? unescapeXml(found[1]) : '';
  };
  const textRuns = xml => [...xml.replace(/<rPh\b[\s\S]*?<\/rPh>/g, '').matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)]
    .map(found => unescapeXml(found[1])).join('');
  const columnIndex = letters => [...letters].reduce((total, letter) => total * 26 + letter.charCodeAt(0) - 64, 0) - 1;

  // Rows of the first sheet as arrays of strings; row n of the sheet is at index n - 1.
  async function readTable(bytes, {inflate = inflateRaw} = {}) {
    const entries = zipEntries(bytes);
    const text = async name => {
      const entry = entries.get(name);
      if (!entry) return '';
      if (entry.method === 0) return decoder.decode(entry.data);
      if (entry.method === 8) return decoder.decode(await inflate(entry.data));
      throw new Error('That Excel file uses a packing this page can’t read. Save it as CSV and upload that.');
    };
    const workbookXml = await text('xl/workbook.xml');
    if (!workbookXml) throw new Error('That file isn’t an Excel workbook');
    const firstSheet = /<sheet\b[^>]*>/.exec(workbookXml);
    const relationId = firstSheet ? attribute(firstSheet[0], '[\\w]+:id') : '';
    const relationships = [...(await text('xl/_rels/workbook.xml.rels')).matchAll(/<Relationship\b[^>]*>/g)].map(found => found[0]);
    const relationTag = relationships.find(tag => attribute(tag, 'Id') === relationId);
    const target = relationTag ? attribute(relationTag, 'Target') : 'worksheets/sheet1.xml';
    const sheetPath = target.startsWith('/') ? target.slice(1) : `xl/${target.replace(/^\.\//, '')}`;
    const shared = [...(await text('xl/sharedStrings.xml')).matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>|<si\b[^>]*\/>/g)]
      .map(found => textRuns(found[1] || ''));
    const rows = [];
    let nextRow = 0;
    for (const rowMatch of (await text(sheetPath)).matchAll(/<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)) {
      const rowNumber = Number(attribute(`<row${rowMatch[1]}>`, 'r')) || nextRow + 1;
      nextRow = rowNumber;
      const cells = [];
      let nextColumn = 0;
      for (const cellMatch of (rowMatch[2] || '').matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const tag = `<c${cellMatch[1]}>`;
        const reference = /^([A-Z]+)/.exec(attribute(tag, 'r'));
        const column = reference ? columnIndex(reference[1]) : nextColumn;
        nextColumn = column + 1;
        const inner = cellMatch[2] || '';
        const valueMatch = /<v\b[^>]*>([\s\S]*?)<\/v>/.exec(inner);
        const value = valueMatch ? unescapeXml(valueMatch[1]) : '';
        const type = attribute(tag, 't');
        cells[column] = type === 's' ? shared[Number(value)] || ''
          : type === 'inlineStr' ? textRuns(inner)
            : type === 'b' ? (value === '1' ? 'TRUE' : 'FALSE')
              : value;
      }
      rows[rowNumber - 1] = Array.from(cells, cell => (cell == null ? '' : String(cell)));
    }
    return Array.from(rows, row => row || []);
  }

  function readCsv(text) {
    const clean = String(text).replace(/^﻿/, '');
    const firstLine = clean.split(/\r?\n/, 1)[0];
    const delimiter = [';', '\t', ','].reduce((best, candidate) =>
      (firstLine.split(candidate).length > firstLine.split(best).length ? candidate : best), ',');
    const rows = [[]];
    let field = '';
    let quoted = false;
    for (let index = 0; index < clean.length; index++) {
      const character = clean[index];
      if (quoted) {
        if (character === '"' && clean[index + 1] === '"') { field += '"'; index++; }
        else if (character === '"') quoted = false;
        else field += character;
      } else if (character === '"' && field === '') quoted = true;
      else if (character === delimiter) { rows[rows.length - 1].push(field); field = ''; }
      else if (character === '\n' || character === '\r') {
        if (character === '\r' && clean[index + 1] === '\n') index++;
        rows[rows.length - 1].push(field);
        field = '';
        rows.push([]);
      } else field += character;
    }
    rows[rows.length - 1].push(field);
    return rows.filter((row, index) => index < rows.length - 1 || row.some(cell => cell !== ''));
  }

  const api = {workbook, crc32, columnName, excelSerial, readTable, readCsv};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.WeddingXlsx = api;
})(typeof self !== 'undefined' ? self : this);
