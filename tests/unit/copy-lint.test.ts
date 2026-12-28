import { describe, expect, it } from "vitest";
import { lintText } from "../../scripts/copy-lint";

describe("copy lint", () => {
  it("passes clean copy", () => {
    expect(lintText("An independent practice led by Hawi Kumsa.")).toEqual([]);
  });

  it("flags a banned phrase", () => {
    const findings = lintText("This will guarantee more bookings.");
    expect(findings.some((finding) => finding.term.includes("guarantee"))).toBe(true);
  });

  it("flags retired prices and promises", () => {
    const findings = lintText("The old price was 95,000 birr, within 24 hours.");
    expect(findings.some((finding) => finding.term.includes("95,000"))).toBe(true);
    expect(findings.some((finding) => finding.term.includes("within 24 hours"))).toBe(true);
  });

  it("flags an empty link", () => {
    const findings = lintText('<a href="#">Read more</a>');
    expect(findings.some((finding) => finding.term.includes('href="#"'))).toBe(true);
  });

  it("flags two em dashes in one sentence", () => {
    const findings = lintText("One thing — then another — and a third");
    expect(findings.some((finding) => finding.term.includes("two em dashes"))).toBe(true);
  });
});
