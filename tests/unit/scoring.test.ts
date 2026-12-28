import { describe, expect, it } from "vitest";
import { bandForTotal, isComplete, scoreSelfCheck, PILLAR_QUESTIONS, QUESTION_IDS } from "@/lib/scoring/score";
import type { Answers } from "@/lib/types";

function answers(value: 0 | 1 | 2): Answers {
  return Object.fromEntries(QUESTION_IDS.map((id) => [id, value])) as Answers;
}

describe("bandForTotal", () => {
  it("places every boundary in the right band", () => {
    expect(bandForTotal(0)).toBe("needs_urgent_attention");
    expect(bandForTotal(10)).toBe("needs_urgent_attention");
    expect(bandForTotal(11)).toBe("uneven");
    expect(bandForTotal(21)).toBe("uneven");
    expect(bandForTotal(22)).toBe("strong_foundations");
    expect(bandForTotal(32)).toBe("strong_foundations");
  });

  it("rejects totals outside 0 to 32", () => {
    expect(() => bandForTotal(-1)).toThrow(RangeError);
    expect(() => bandForTotal(33)).toThrow(RangeError);
  });
});

describe("scoreSelfCheck", () => {
  it("sums every answer into the eight pillars and the total", () => {
    const result = scoreSelfCheck(answers(2));
    expect(result.total).toBe(32);
    expect(result.band).toBe("strong_foundations");
    for (const pillar of Object.values(PILLAR_QUESTIONS)) {
      expect(pillar).toHaveLength(2);
    }
  });

  it("orders the three weakest pillars from lowest to highest", () => {
    const input = answers(2);
    input.q3 = 0;
    input.q4 = 0;
    input.q9 = 1;
    input.q10 = 0;
    const result = scoreSelfCheck(input);
    expect(result.pillars.online_first_impression).toBe(0);
    expect(result.pillars.food_menu).toBe(1);
    expect(result.weakest[0]).toBe("online_first_impression");
    expect(result.weakest).toContain("food_menu");
  });

  it("breaks ties by the pillar order", () => {
    const input = answers(2);
    input.q1 = 0;
    input.q2 = 0;
    input.q3 = 0;
    input.q4 = 0;
    const result = scoreSelfCheck(input);
    expect(result.weakest[0]).toBe("one_clear_story");
    expect(result.weakest[1]).toBe("online_first_impression");
  });

  it("rejects incomplete answers", () => {
    const input = answers(1);
    delete (input as Partial<Answers>).q16;
    expect(isComplete(input)).toBe(false);
    expect(() => scoreSelfCheck(input)).toThrow();
  });
});
