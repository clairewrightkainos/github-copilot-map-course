import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectDirectory = resolve(scriptDirectory, "..");

const result = spawnSync(
  process.platform === "win32" ? "npm.cmd" : "npm",
  ["test"],
  {
    cwd: projectDirectory,
    encoding: "utf8",
    shell: process.platform === "win32",
  },
);

if (result.error) {
  throw result.error;
}

const output = result.stdout;
const getSummaryValue = (label: "tests" | "pass" | "fail"): number => {
  const match = output.match(new RegExp(`^# ${label} (\\d+)\\s*$`, "m"));
  if (!match) {
    throw new Error(`Could not read ${label} count from test output.\n${output}\n${result.stderr}`);
  }
  return Number(match[1]);
};

const total = getSummaryValue("tests");
const passed = getSummaryValue("pass");
const failed = getSummaryValue("fail");

const failureNames = new Set<string>();

for (const line of output.split(/\r?\n/)) {
  const failureMatch = line.match(/^\s*not ok \d+ - (.+)$/);
  if (failureMatch) {
    failureNames.add(failureMatch[1].trim());
  }
}

console.log(`Tests: ${total} total, ${passed} passed, ${failed} failed`);
console.log(`Status: ${failed === 0 && result.status === 0 ? "ALL PASSED" : "FAILED"}`);

if (failureNames.size > 0) {
  console.log("Failures:");
  for (const name of failureNames) {
    console.log(`- ${name}`);
  }
}

if (failed > 0 || result.status !== 0) {
  process.exitCode = 1;
}
