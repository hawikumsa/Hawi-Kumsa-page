import { describe, expect, it } from "vitest";
import { buildLocalReport } from "@/lib/report/local";
import { QUESTION_IDS } from "@/lib/scoring/score";
import type { Answers, BusinessInputs } from "@/lib/types";

function answers(value: 0 | 1 | 2): Answers {
  return Object.fromEntries(QUESTION_IDS.map((id) => [id, value])) as Answers;
}

const hotel: BusinessInputs = {
  name: "Sample Hotel A",
  type: "hotel",
  rooms: 40,
  price_or_spend: 90,
  currency: "USD",
  occupancy_band: "60_80",
  nights: 2,
  fb_spend_per_stay: 30,
};

describe("buildLocalReport", () => {
  it("includes the simulation when enabled", () => {
    const report = buildLocalReport(answers(1), hotel, "hotel", true);
    expect(report.simulation_enabled).toBe(true);
    expect(report.simulation?.dots).toHaveLength(100);
    expect(report.sector).toBe("hotel");
  });

  it("omits the simulation when disabled, without losing the score", () => {
    const report = buildLocalReport(answers(1), hotel, "hotel", false);
    expect(report.simulation_enabled).toBe(false);
    expect(report.simulation).toBeNull();
    expect(report.score.total).toBeGreaterThan(0);
    expect(report.narrative).toBeTruthy();
  });
});
