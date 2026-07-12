/* Minimal, dependency-free XLSX writer/reader for CIS Assurance round trips. */
(() => {
  "use strict";

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
      let c = n;
      for (let k = 0; k < 8; k += 1) c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  function concat(chunks) {
    const length = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
    const output = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; }
    return output;
  }

  function littleEndian(size, writer) {
    const bytes = new Uint8Array(size);
    writer(new DataView(bytes.buffer));
    return bytes;
  }

  async function compressRaw(bytes) {
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"));
      return { method: 8, bytes: new Uint8Array(await new Response(stream).arrayBuffer()) };
    } catch {
      return { method: 0, bytes };
    }
  }

  async function decompressRaw(bytes) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  function dosDateTime(date = new Date()) {
    const year = Math.max(1980, date.getFullYear());
    return {
      time: (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2),
      date: ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
    };
  }

  async function createZip(files) {
    const localParts = [];
    const centralParts = [];
    const clock = dosDateTime();
    let localOffset = 0;
    for (const file of files) {
      const name = encoder.encode(file.name);
      const source = typeof file.content === "string" ? encoder.encode(file.content) : file.content;
      const compressed = await compressRaw(source);
      const crc = crc32(source);
      const localHeader = littleEndian(30, (view) => {
        view.setUint32(0, 0x04034b50, true); view.setUint16(4, 20, true); view.setUint16(6, 0x0800, true);
        view.setUint16(8, compressed.method, true); view.setUint16(10, clock.time, true); view.setUint16(12, clock.date, true);
        view.setUint32(14, crc, true); view.setUint32(18, compressed.bytes.length, true); view.setUint32(22, source.length, true);
        view.setUint16(26, name.length, true); view.setUint16(28, 0, true);
      });
      localParts.push(localHeader, name, compressed.bytes);
      const centralHeader = littleEndian(46, (view) => {
        view.setUint32(0, 0x02014b50, true); view.setUint16(4, 20, true); view.setUint16(6, 20, true); view.setUint16(8, 0x0800, true);
        view.setUint16(10, compressed.method, true); view.setUint16(12, clock.time, true); view.setUint16(14, clock.date, true);
        view.setUint32(16, crc, true); view.setUint32(20, compressed.bytes.length, true); view.setUint32(24, source.length, true);
        view.setUint16(28, name.length, true); view.setUint16(30, 0, true); view.setUint16(32, 0, true); view.setUint16(34, 0, true);
        view.setUint16(36, 0, true); view.setUint32(38, 0, true); view.setUint32(42, localOffset, true);
      });
      centralParts.push(centralHeader, name);
      localOffset += localHeader.length + name.length + compressed.bytes.length;
    }
    const central = concat(centralParts);
    const end = littleEndian(22, (view) => {
      view.setUint32(0, 0x06054b50, true); view.setUint16(4, 0, true); view.setUint16(6, 0, true);
      view.setUint16(8, files.length, true); view.setUint16(10, files.length, true); view.setUint32(12, central.length, true);
      view.setUint32(16, localOffset, true); view.setUint16(20, 0, true);
    });
    return concat([...localParts, central, end]);
  }

  async function readZip(input) {
    const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let endOffset = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i -= 1) {
      if (view.getUint32(i, true) === 0x06054b50) { endOffset = i; break; }
    }
    if (endOffset < 0) throw new Error("This file is not a readable .xlsx workbook.");
    const count = view.getUint16(endOffset + 10, true);
    let offset = view.getUint32(endOffset + 16, true);
    const files = new Map();
    for (let i = 0; i < count; i += 1) {
      if (view.getUint32(offset, true) !== 0x02014b50) throw new Error("The workbook ZIP directory is invalid.");
      const method = view.getUint16(offset + 10, true);
      const compressedSize = view.getUint32(offset + 20, true);
      const nameLength = view.getUint16(offset + 28, true);
      const extraLength = view.getUint16(offset + 30, true);
      const commentLength = view.getUint16(offset + 32, true);
      const localOffset = view.getUint32(offset + 42, true);
      const name = decoder.decode(bytes.slice(offset + 46, offset + 46 + nameLength));
      const localNameLength = view.getUint16(localOffset + 26, true);
      const localExtraLength = view.getUint16(localOffset + 28, true);
      const dataStart = localOffset + 30 + localNameLength + localExtraLength;
      const compressed = bytes.slice(dataStart, dataStart + compressedSize);
      const content = method === 0 ? compressed : method === 8 ? await decompressRaw(compressed) : null;
      if (!content) throw new Error(`Unsupported compression method in ${name}.`);
      files.set(name.replace(/^\//, ""), content);
      offset += 46 + nameLength + extraLength + commentLength;
    }
    return files;
  }

  function xmlEscape(value) {
    return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }

  function columnName(index) {
    let name = "";
    for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
    return name;
  }

  function worksheetXml(rows, options = {}) {
    const widths = options.widths || [];
    const columns = widths.length ? `<cols>${widths.map((width, index) => `<col min="${index + 1}" max="${index + 1}" width="${width}" customWidth="1"/>`).join("")}</cols>` : "";
    const sheetRows = rows.map((row, rowIndex) => {
      const cells = row.map((value, columnIndex) => {
        const ref = `${columnName(columnIndex)}${rowIndex + 1}`;
        const style = rowIndex === 0 ? 1 : (options.readonlyColumns || []).includes(columnIndex) ? 2 : 3;
        if (typeof value === "number" && Number.isFinite(value)) return `<c r="${ref}" s="${style}"><v>${value}</v></c>`;
        return `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`;
      }).join("");
      return `<row r="${rowIndex + 1}"${rowIndex === 0 ? ' ht="26" customHeight="1"' : ""}>${cells}</row>`;
    }).join("");
    const maxColumn = columnName(Math.max(0, (rows[0]?.length || 1) - 1));
    const validations = (options.validations || []).length ? `<dataValidations count="${options.validations.length}">${options.validations.map((item) => `<dataValidation type="list" allowBlank="0" showErrorMessage="1" errorTitle="Invalid value" error="Choose a value from the supplied list." sqref="${item.range}"><formula1>${xmlEscape(item.formula)}</formula1></dataValidation>`).join("")}</dataValidations>` : "";
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/>${columns}<sheetData>${sheetRows}</sheetData><autoFilter ref="A1:${maxColumn}${Math.max(1, rows.length)}"/>${validations}</worksheet>`;
  }

  function stylesXml() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="10"/><name val="Aptos"/><color rgb="FF152834"/></font><font><b/><sz val="10"/><name val="Aptos Display"/><color rgb="FFFFFFFF"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF008873"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F6"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border/><border><bottom style="thin"><color rgb="FFDCE5E9"/></bottom></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  }

  async function createWorkbookBlob(config) {
    const sheets = config.sheets;
    const workbookSheets = sheets.map((sheet, index) => `<sheet name="${xmlEscape(sheet.name)}" sheetId="${index + 1}"${sheet.hidden ? ' state="hidden"' : ""} r:id="rId${index + 1}"/>`).join("");
    const workbookRels = sheets.map((sheet, index) => `<Relationship Id="rId${index + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${index + 1}.xml"/>`).join("");
    const overrides = sheets.map((sheet, index) => `<Override PartName="/xl/worksheets/sheet${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("");
    const files = [
      { name: "[Content_Types].xml", content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>${overrides}</Types>` },
      { name: "_rels/.rels", content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>` },
      { name: "docProps/core.xml", content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${xmlEscape(config.title || "CIS Assurance Export")}</dc:title><dc:creator>CIS Assurance</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString()}</dcterms:created></cp:coreProperties>` },
      { name: "docProps/app.xml", content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>CIS Assurance</Application></Properties>` },
      { name: "xl/workbook.xml", content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets>${workbookSheets}</sheets></workbook>` },
      { name: "xl/_rels/workbook.xml.rels", content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${workbookRels}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>` },
      { name: "xl/styles.xml", content: stylesXml() },
      ...sheets.map((sheet, index) => ({ name: `xl/worksheets/sheet${index + 1}.xml`, content: worksheetXml(sheet.rows, sheet) })),
    ];
    const zip = await createZip(files);
    return new Blob([zip], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }

  function xmlUnescape(value) {
    return String(value || "").replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number))).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
  }

  function attribute(source, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return xmlUnescape(source.match(new RegExp(`(?:^|\\s)${escaped}="([^"]*)"`))?.[1] || "");
  }

  function taggedText(source, tagName) {
    const matches = [...String(source).matchAll(new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "gi"))];
    return matches.map((match) => xmlUnescape(match[1].replace(/<[^>]+>/g, ""))).join("");
  }

  function columnIndex(reference) {
    const letters = String(reference).match(/^[A-Z]+/i)?.[0]?.toUpperCase() || "A";
    let index = 0;
    for (const letter of letters) index = index * 26 + letter.charCodeAt(0) - 64;
    return index - 1;
  }

  function parseSheet(bytes, sharedStrings) {
    const xml = decoder.decode(bytes);
    const rows = [];
    for (const match of xml.matchAll(/<c\b([^>]*)>([\s\S]*?)<\/c>/gi)) {
      const attributes = match[1];
      const body = match[2];
      const reference = attribute(attributes, "r") || "A1";
      const rowIndex = Math.max(0, Number(reference.match(/\d+$/)?.[0] || 1) - 1);
      const colIndex = columnIndex(reference);
      const type = attribute(attributes, "t");
      let value = "";
      if (type === "inlineStr") value = taggedText(body, "t");
      else {
        const raw = taggedText(body, "v");
        value = type === "s" ? sharedStrings[Number(raw)] ?? "" : raw;
      }
      if (!rows[rowIndex]) rows[rowIndex] = [];
      rows[rowIndex][colIndex] = value;
    }
    const width = rows.reduce((max, row) => Math.max(max, row?.length || 0), 0);
    return rows.map((row) => Array.from({ length: width }, (_, index) => row?.[index] ?? ""));
  }

  async function readWorkbook(file) {
    const files = await readZip(await file.arrayBuffer());
    const workbookBytes = files.get("xl/workbook.xml");
    const relBytes = files.get("xl/_rels/workbook.xml.rels");
    if (!workbookBytes || !relBytes) throw new Error("The selected file is not a standard .xlsx workbook.");
    const workbook = decoder.decode(workbookBytes);
    const relationships = decoder.decode(relBytes);
    const relationshipMap = new Map([...relationships.matchAll(/<Relationship\b([^>]*)\/?>(?:<\/Relationship>)?/gi)].map((match) => [attribute(match[1], "Id"), attribute(match[1], "Target")]));
    const sharedBytes = files.get("xl/sharedStrings.xml");
    const sharedStrings = sharedBytes ? [...decoder.decode(sharedBytes).matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/gi)].map((match) => taggedText(match[1], "t")) : [];
    const result = {};
    for (const match of workbook.matchAll(/<sheet\b([^>]*)\/?>(?:<\/sheet>)?/gi)) {
      const name = attribute(match[1], "name");
      const id = attribute(match[1], "r:id");
      const target = relationshipMap.get(id);
      if (!name || !target) continue;
      const normalized = target.startsWith("/") ? target.slice(1) : target.startsWith("xl/") ? target : `xl/${target.replace(/^\.\//, "")}`;
      const sheetBytes = files.get(normalized);
      if (sheetBytes) result[name] = parseSheet(sheetBytes, sharedStrings);
    }
    return result;
  }

  window.CISExcelIO = { createWorkbookBlob, readWorkbook };
})();
