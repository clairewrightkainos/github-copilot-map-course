import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectDirectory = resolve(scriptDirectory, "..");

const result = spawnSync(
  "node",
  ["--import", "tsx", "--test", "tests/api.test.ts"],
  {
    cwd: projectDirectory,
    encoding: "utf8",
  },
);

const output = `${result.stdout ?? ""}\n${result.stderr ?? ""}`;
const getSummaryValue = (label: "tests" | "pass" | "fail"): number => {
  const match = output.match(
    new RegExp(`^\\u2139 ${label} (\\d+)\\s*$`, "m"),
  );
  return match ? Number(match[1]) : 0;
};

const total = getSummaryValue("tests");
const passed = getSummaryValue("pass");
const failed = getSummaryValue("fail");

const failureNames = new Set<string>();

for (const line of output.split(/\r?\n/)) {
  const failureMatch = line.match(/^\s*\u2716\s+(.+?)\s+\([^)]*\)\s*$/);
  if (failureMatch) {
    const name = failureMatch[1].trim();
    if (name !== "failing tests") {
      failureNames.add(name);
    }
  }
}

console.log(`Tests: ${total} total, ${passed} passed, ${failed} failed`);
console.log(`Status: ${failed === 0 ? "ALL PASSED" : "FAILED"}`);

if (failureNames.size > 0) {
  console.log("Failures:");
  for (const name of failureNames) {
    console.log(`- ${name}`);
  }
}

if (failed > 0 || result.status !== 0) {
  process.exitCode = 1;
}
