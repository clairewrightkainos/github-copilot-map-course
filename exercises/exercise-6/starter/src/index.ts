/**
 * Exercise 6 — Customisation starter.
 *
 * This project intentionally has NO custom instructions of its own.
 * You will create `.github/copilot-instructions.md` at the repo root,
 * then add a feature below and observe how the instructions shape
 * Copilot's suggestions.
 */

export interface TestSuite {
  name: string;
  ciCostInPence: number;
}

export function totalCiCost(suites: TestSuite[]): number {
  return suites.reduce((sum, s) => sum + s.ciCostInPence, 0);
}
//implement formatCurrency function using instructions in .github/copilot-instructions.md
export function formatCurrency(pence: number): string {
  return `£${(pence / 100).toFixed(2)}`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const suites: TestSuite[] = [
    { name: "smoke", ciCostInPence: 499 },
    { name: "regression", ciCostInPence: 1299 },
  ];
  console.log("Total CI cost (pence):", totalCiCost(suites));
}
