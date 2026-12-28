import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const INPUT_CSV = path.join(ROOT_DIR, 'data', 'companies.csv');
const OUTPUT_JSON = path.join(ROOT_DIR, 'src', 'data', 'companies.json');

const EXPECTED_HEADERS = [
  'company_number',
  'name',
  'old_name',
  'state',
  'incorporated',
  'status',
  'paid_up_capital_inr',
];

const CIN_PATTERN = /^[LU]\d{5}[A-Z]{2}\d{4}(PTC|PLC|OPC|NPL|GAP|GOI|SGC|FLC|ULL|FTC)\d{6}$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Minimal RFC-4180 compliant CSV parser so we need zero runtime/dev CSV packages.
 * Preserves exact field values without mutating source text.
 */
function parseCsvLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];

    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      fields.push(current);
      current = '';
    } else {
      current += ch;
    }
  }

  if (inQuotes) {
    throw new Error(`Unterminated quoted field in CSV line: ${line}`);
  }

  fields.push(current);
  return fields;
}

function main() {
  const raw = fs.readFileSync(INPUT_CSV, 'utf8').replace(/^\uFEFF/, '');
  const lines = raw.split(/\r?\n/).filter((line) => line.length > 0);

  if (lines.length < 2) {
    throw new Error('CSV appears empty or missing data rows.');
  }

  const headers = parseCsvLine(lines[0]);
  if (
    headers.length !== EXPECTED_HEADERS.length ||
    headers.some((h, idx) => h !== EXPECTED_HEADERS[idx])
  ) {
    throw new Error(
      `Unexpected CSV headers.\nExpected: ${EXPECTED_HEADERS.join(', ')}\nActual:   ${headers.join(', ')}`
    );
  }

  const seenCins = new Set();
  const records = [];
  let oldNameCount = 0;

  for (let i = 1; i < lines.length; i += 1) {
    const lineNo = i + 1;
    const values = parseCsvLine(lines[i]);

    if (values.length !== EXPECTED_HEADERS.length) {
      throw new Error(`Row ${lineNo}: expected ${EXPECTED_HEADERS.length} columns, got ${values.length}`);
    }

    const [company_number, name, old_name, state, incorporated, status, paidUpRaw] = values;

    if (!CIN_PATTERN.test(company_number)) {
      throw new Error(`Row ${lineNo}: invalid company_number format "${company_number}"`);
    }
    if (seenCins.has(company_number)) {
      throw new Error(`Row ${lineNo}: duplicate company_number "${company_number}"`);
    }
    seenCins.add(company_number);

    if (!name.trim() || !state.trim() || !status.trim()) {
      throw new Error(`Row ${lineNo}: missing required text field for "${company_number}"`);
    }

    if (!ISO_DATE_PATTERN.test(incorporated) || Number.isNaN(Date.parse(incorporated))) {
      throw new Error(`Row ${lineNo}: invalid incorporated date "${incorporated}"`);
    }

    const paid_up_capital_inr = Number.parseInt(paidUpRaw, 10);
    if (!Number.isInteger(paid_up_capital_inr) || String(paid_up_capital_inr) !== paidUpRaw || paid_up_capital_inr < 0) {
      throw new Error(`Row ${lineNo}: invalid paid_up_capital_inr "${paidUpRaw}"`);
    }

    if (old_name) {
      oldNameCount += 1;
    }

    records.push({
      company_number,
      name,
      old_name: old_name || '',
      state,
      incorporated,
      status,
      paid_up_capital_inr,
    });
  }

  fs.mkdirSync(path.dirname(OUTPUT_JSON), { recursive: true });
  fs.writeFileSync(OUTPUT_JSON, `${JSON.stringify(records, null, 2)}\n`, 'utf8');

  const states = [...new Set(records.map((r) => r.state))].sort();
  const statuses = [...new Set(records.map((r) => r.status))].sort();

  console.log(`Prepared ${records.length} validated records -> src/data/companies.json`);
  console.log(`  Unique CINs:        ${seenCins.size}`);
  console.log(`  With old_name:      ${oldNameCount}`);
  console.log(`  States (${states.length}):       ${states.join(', ')}`);
  console.log(`  Statuses (${statuses.length}):      ${statuses.join(', ')}`);
}

main();
