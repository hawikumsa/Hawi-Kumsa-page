import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export interface CopyFinding {
  file: string;
  line: number;
  term: string;
  context: string;
}

const BANNED_TERMS = [
  "guarantee",
  "guaranteed",
  "will earn",
  "will increase revenue",
  "roi",
  "return on investment",
  "best in addis",
  "the best",
  "unlock",
  "elevate",
  "world-class journey",
  "seamless",
  "passionate",
  "our team",
  "we have lived both sides",
  "principal advisor",
  "evaluator bench",
  "evaluator",
  "operators with international experience",
  "international hotel experience",
  "free audit",
  "fabricated",
] as const;

const RETIRED_TERMS = [
  "10 to 14 day",
  "10-day diagnostic",
  "12-week programme",
  "within 24 hours",
  "within one business day",
  "three-minute check",
  "carrd",
  "$950",
  "$2,400",
  "$4,500",
  "$1,600",
  "£2,250",
  "£3,150",
  "£4,050",
  "95,000",
  "185,000",
  "275,000",
  "hospitality and real estate leaders",
] as const;

const SKIP_FILES = new Set([
  "lib/ai/validate.ts",
  "scripts/copy-lint.ts",
  "prompts/narrative.v2.md",
]);

const ROOTS = ["app", "components", "content"];

function isTextFile(file: string): boolean {
  return /\.(ts|tsx|js|jsx|json|md)$/.test(file);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function termPattern(term: string): RegExp {
  return new RegExp(`(?<![a-z])${escapeRegExp(term)}(?![a-z])`, "i");
}

export function lintText(text: string): { term: string; line: number; context: string }[] {
  const findings: { term: string; line: number; context: string }[] = [];
  const lines = text.split(/\r?\n/);

  lines.forEach((line, index) => {
    for (const term of BANNED_TERMS) {
      if (termPattern(term).test(line)) {
        findings.push({
          term: `banned: ${term}`,
          line: index + 1,
          context: line.trim().slice(0, 160),
        });
      }
    }
    for (const term of RETIRED_TERMS) {
      if (termPattern(term).test(line)) {
        findings.push({
          term: `retired: ${term}`,
          line: index + 1,
          context: line.trim().slice(0, 160),
        });
      }
    }
    if (line.includes('href="#"')) {
      findings.push({
        term: 'empty link: href="#"',
        line: index + 1,
        context: line.trim().slice(0, 160),
      });
    }

    const emDashes = (line.match(/—/g) ?? []).length;
    if (emDashes > 1 && /[.!?]/.test(line) === false) {
      findings.push({
        term: "two em dashes in one sentence",
        line: index + 1,
        context: line.trim().slice(0, 160),
      });
    }
  });

  return findings;
}

function walk(directory: string, root: string, findings: CopyFinding[]): void {
  for (const entry of readdirSync(directory)) {
    const absolute = path.join(directory, entry);
    const relative = path.relative(process.cwd(), absolute);
    if (SKIP_FILES.has(relative)) continue;
    if (statSync(absolute).isDirectory()) {
      walk(absolute, root, findings);
      continue;
    }
    if (!isTextFile(absolute)) continue;
    const text = readFileSync(absolute, "utf8");
    for (const finding of lintText(text)) {
      findings.push({ file: relative, ...finding });
    }
  }
}

export function runCopyLint(cwd = process.cwd()): CopyFinding[] {
  const findings: CopyFinding[] = [];
  for (const root of ROOTS) {
    const directory = path.join(cwd, root);
    try {
      if (statSync(directory).isDirectory()) walk(directory, root, findings);
    } catch {
      // A missing optional root is not a failure.
    }
  }
  return findings;
}

function main(): void {
  const findings = runCopyLint();
  if (findings.length === 0) {
    console.log("Copy lint passed.");
    return;
  }

  for (const finding of findings) {
    console.error(`${finding.file}:${finding.line}  ${finding.term}`);
    console.error(`  ${finding.context}`);
  }
  console.error(`\nCopy lint failed with ${findings.length} finding(s).`);
  process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
