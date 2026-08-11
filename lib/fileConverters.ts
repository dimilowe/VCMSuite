import { XMLBuilder, XMLParser, XMLValidator } from "fast-xml-parser";

export type CsvRow = Record<string, string>;

export function parseCsv(input: string): CsvRow[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    const next = input[index + 1];

    if (char === '"' && quoted && next === '"') {
      field += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(field);
      if (row.some((value) => value.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (quoted) throw new Error("CSV contains an unclosed quoted field.");
  row.push(field);
  if (row.some((value) => value.length > 0)) rows.push(row);
  if (rows.length < 2) throw new Error("CSV must contain a header row and at least one data row.");

  const headers = rows[0].map((header) => header.trim());
  if (headers.some((header) => !header)) throw new Error("Every CSV column needs a header.");
  if (new Set(headers).size !== headers.length) throw new Error("CSV headers must be unique.");

  return rows.slice(1).map((values) =>
    Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]))
  );
}

export function csvToJson(input: string, pretty = true): string {
  return JSON.stringify(parseCsv(input), null, pretty ? 2 : 0);
}

function escapeCsvCell(value: unknown): string {
  const text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function rowsToCsv(rows: CsvRow[]): string {
  if (rows.length === 0) throw new Error("No rows are available to convert.");
  const headers = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  return [
    headers.map(escapeCsvCell).join(","),
    ...rows.map((row) => headers.map((header) => escapeCsvCell(row[header])).join(",")),
  ].join("\n");
}

export function csvToXml(input: string, rootName = "rows", rowName = "row"): string {
  const rows = parseCsv(input);
  for (const name of [rootName, rowName]) {
    if (!/^[A-Za-z_][\w.-]*$/.test(name.trim())) {
      throw new Error("Root and row names must be valid XML element names.");
    }
  }
  const builder = new XMLBuilder({ format: true, ignoreAttributes: false });
  return builder.build({ [rootName.trim()]: { [rowName.trim()]: rows } });
}

export function splitCsv(input: string, rowsPerFile: number): string[] {
  if (!Number.isInteger(rowsPerFile) || rowsPerFile < 1 || rowsPerFile > 100000) {
    throw new Error("Rows per file must be a whole number between 1 and 100,000.");
  }
  const rows = parseCsv(input);
  const chunks: string[] = [];
  for (let index = 0; index < rows.length; index += rowsPerFile) {
    chunks.push(rowsToCsv(rows.slice(index, index + rowsPerFile)));
  }
  return chunks;
}

export function jsonToXml(input: string, rootName = "root"): string {
  const parsed = JSON.parse(input) as unknown;
  const safeRoot = rootName.trim();
  if (!/^[A-Za-z_][\w.-]*$/.test(safeRoot)) {
    throw new Error("Root element must be a valid XML element name.");
  }
  const builder = new XMLBuilder({ format: true, ignoreAttributes: false });
  return builder.build({ [safeRoot]: parsed });
}

export function xmlToJson(input: string, pretty = true): string {
  const validation = XMLValidator.validate(input);
  if (validation !== true) {
    throw new Error(`Invalid XML: ${validation.err.msg}`);
  }
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    trimValues: true,
    parseTagValue: false,
    parseAttributeValue: false,
  });
  const parsed = parser.parse(input) as unknown;
  if (!parsed || typeof parsed !== "object") throw new Error("Enter a valid XML document.");
  return JSON.stringify(parsed, null, pretty ? 2 : 0);
}

export function xmlToCsv(input: string): string {
  const validation = XMLValidator.validate(input);
  if (validation !== true) throw new Error(`Invalid XML: ${validation.err.msg}`);
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    trimValues: true,
    parseTagValue: false,
    parseAttributeValue: false,
  });
  const document = parser.parse(input) as Record<string, unknown>;
  const root = document[Object.keys(document)[0]];
  if (!root || typeof root !== "object") throw new Error("XML must contain a root element with data rows.");

  const rootRecord = root as Record<string, unknown>;
  const repeated = Object.values(rootRecord).find((value) => Array.isArray(value));
  const candidates = repeated ?? Object.values(rootRecord).filter((value) => value && typeof value === "object");
  const rows = (Array.isArray(candidates) ? candidates : [candidates]).filter(
    (value): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value)
  );
  if (rows.length === 0) throw new Error("XML needs one or more child records to create CSV rows.");
  return rowsToCsv(rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [key, value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value)]))));
}
