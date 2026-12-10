# Exercise 2 — Prompting Results

> Fill in every section below. Replace all _(placeholder)_ text with your own
> observations. `npm run check:exercise -- 2` (from the repository root) checks
> the answer fields; this quoted instruction's example placeholder can stay.

## Attempt 1 — Minimal prompt

**The prompt/comment I used:**

```ts
// Minimal prompt: Parse a CSV of test run results and return only the rows where a given column matches a given value.
```

**What Copilot produced (summary):**

The original output is shown below. I later added header and cell trimming to pass the exercise check.

```ts
export function filterCsvAttempt1(
  csv: string,
  column: string,
  value: string,
): CsvRow[] 
{
  const lines = csv.split("\n").map(line => line.trim()).filter(line => line.length > 0);
  const headers = lines[0].split(",");
  return lines.slice(1).map(line => {
    const values = line.split(",");
    const row: CsvRow = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    return row;
  }).filter(row => row[column] === value);
}
```

**Problems / gaps:**

In the original output:

- Empty input throws an error when accessing `lines[0]`.
- Splitting fields on every comma means quoted commas and newlines could cause issues.
- Trimming each line but not individual headers and cells means spaces around commas could prevent matching.
- Rows with too few values get `undefined` fields.
- A typo in the column name could silently produce no matches.

---

## Attempt 2 — Added specifics

**The prompt/comment I used:**

```ts
//Specific prompt: Parse a CSV of test run results, handle headers, empty lines, and trim whitespace, and return only the rows where a given column matches a given value (e.g. status = "failed" or "Passed" or "Not Run").
```

**What changed compared to Attempt 1:**

- Compared with the original Attempt 1 output, it trims whitespace from each header and cell.
- It still does not handle empty input, quoted CSV fields or rows with inconsistent numbers of values.

---

## Attempt 3 — Full signature, types & examples

**The prompt/JSDoc I used:**

```ts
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
```

**What changed compared to Attempt 2:**

- Documents the expected behaviour with parameters, return values, examples and limitations.
- Adds handling for empty input and a missing column, returning an empty array in both cases.
- Gives more detailed guidance on expected behaviour and edge cases.

---

## Reflection

**Which attempt produced the best code, and why?**

Attempt 3: its explicit requirements resulted in code that handles empty input and missing columns, as well as trimming whitespace.

**One thing I'll do differently when prompting Copilot from now on:**
I'll use JSDoc to give Copilot clear context about expected behaviour, while recognising it may also use surrounding code. I'll define edge cases and how they should be handled more clearly.