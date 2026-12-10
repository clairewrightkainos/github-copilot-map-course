/**
 * Exercise 2 — Effective Prompting kata.
 *
 * The task is the SAME for all three attempts:
 *   Parse a CSV of test run results and return only the rows where a given
 *   column matches a given value (e.g. status = "failed").
 *
 * Solve it three times with increasing prompt quality, then record your
 * observations in RESULTS.md.
 *
 * A row is represented as a Record<string, string> keyed by the header names.
 */

export type CsvRow = Record<string, string>;

// =====================================================================
// === Attempt 1 — Minimal prompt =====================================
// Write the barest possible comment above the function and let Copilot
// complete it with minimal guidance.
// =====================================================================
// Minimal prompt: Parse a CSV of test run results and return only the rows where a given column matches a given value.
export function filterCsvAttempt1(
  csv: string,
  column: string,
  value: string,
): CsvRow[] 
{
  const lines = csv.split("\n").map(line => line.trim()).filter(line => line.length > 0);
  const headers = lines[0].split(",").map(header => header.trim());
  return lines.slice(1).map(line => {
    const values = line.split(",").map(value => value.trim());
    const row: CsvRow = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    return row;
  }).filter(row => row[column] === value);
}

// =====================================================================
// === Attempt 2 — Add specifics ======================================
// Describe inputs, outputs, and edge cases (headers, empty lines,
// whitespace trimming) before implementing.
// =====================================================================
//Specific prompt: Parse a CSV of test run results, handle headers, empty lines, and trim whitespace, and return only the rows where a given column matches a given value (e.g. status = "failed" or "Passed" or "Not Run").
export function filterCsvAttempt2(
  csv: string,
  column: string,
  value: string,
): CsvRow[] {
  const lines = csv.split("\n").map(line => line.trim()).filter(line => line.length > 0);
  const headers = lines[0].split(",").map(header => header.trim());
  return lines.slice(1).map(line => {
    const values = line.split(",").map(value => value.trim());
    const row: CsvRow = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    return row;
  }).filter(row => row[column] === value);
}

// =====================================================================
// === Attempt 3 — Full signature, types & examples ===================
// Provide a complete JSDoc block with @param, @returns and @example,
// plus explicit types, then implement.
// =====================================================================
/**
 * Parses test results from CSV and returns rows matching a column value.
 *
 * The first non-empty line contains the headers. Trim whitespace around
 * headers and cell values, and ignore blank lines. Match the trimmed cell
 * value exactly and case-sensitively against `value`.
 *
 * Return an empty array if the CSV is empty or the column is not found.
 * Assume fields do not contain quoted commas or embedded newlines.
 *
 * @param csv - CSV text with a header row.
 * @param column - Header name to filter by.
 * @param value - Exact value to match.
 * @returns Matching rows as objects keyed by header name.
 * @example
 * filterCsvAttempt3("testName,status\nlogin,passed\ncheckout,failed\nsearch,not ran", "status", "failed")
 * // => [{ testName: "checkout", status: "failed" }]
 * @example
 * filterCsvAttempt3("testName,status\nlogin,passed\nsearch,not ran", "status", "not ran")
 * // => [{ testName: "search", status: "not ran" }]
 */
export function filterCsvAttempt3(
  csv: string,
  column: string,
  value: string,
): CsvRow[] {
  const lines = csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return [];
  }

  const headers = lines[0].split(",").map((header) => header.trim());
  if (!headers.includes(column)) {
    return [];
  }

  return lines.slice(1).reduce<CsvRow[]>((matches, line) => {
    const values = line.split(",").map((cell) => cell.trim());
    const row: CsvRow = {};

    headers.forEach((header, index) => {
      row[header] = values[index] ?? "";
    });

    if (row[column] === value) {
      matches.push(row);
    }

    return matches;
  }, []);
}
