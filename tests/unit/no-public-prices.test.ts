import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const files = [
  "content/pricing.ts",
  "content/copy/faq.ts",
  "app/engagements/page.tsx",
  "components/ScopeBuilder.tsx",
];

const moneyPattern = /(\$\s?\d)|(ETB\s?\d)|(birr\s?\d)|(USD\s?\d)/i;

describe("no public prices", () => {
  for (const file of files) {
    it(`${file} prints no prices`, () => {
      const text = readFileSync(path.join(process.cwd(), file), "utf8");
      expect(text.match(moneyPattern)).toBeNull();
    });
  }
});
