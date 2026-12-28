import { describe, expect, it } from "vitest";
import { buildNarrativePayload, validateNarrative } from "@/lib/ai/validate";
import { QUESTION_IDS, scoreSelfCheck } from "@/lib/scoring/score";
import type { Answers, NarrativeOutput } from "@/lib/types";

function answers(value: 0 | 1 | 2): Answers {
  return Object.fromEntries(QUESTION_IDS.map((id) => [id, value])) as Answers;
}

const score = scoreSelfCheck(answers(1));
const payload = buildNarrativePayload(score, null, null, null, null);

function validNarrative(): NarrativeOutput {
  const [first, second, third] = score.weakest;
  return {
    headline: "A score of 16 out of 32. Start with the first area below.",
    guest_reasons: {
      international_visitor: "They compare before they book.",
      diaspora_family: "They ask family before they search.",
      expat_resident: "They look for a place that feels settled.",
      business_or_event_buyer: "They need a date and a price quickly.",
      local_leisure_guest: "They choose on a recommendation.",
    },
    pillar_sentences: {
      one_clear_story: "One clear story is partly there.",
      online_first_impression: "The first impression is uneven.",
      reviews_reputation: "Reviews are not yet answered consistently.",
      pricing_bookings: "The booking path asks too many questions.",
      food_menu: "The menu needs one currency and clear allergens.",
      guest_experience: "The service routine is not written down.",
      team_ownership: "Ownership is split between people.",
      systems_numbers: "The numbers are not in one place.",
    },
    burning_issues: [
      {
        pillar: first,
        what: "The basics are not consistent.",
        why_guests_care: "Guests compare what they see with what they are told.",
        action_this_month: "Write one page and use it everywhere.",
      },
      {
        pillar: second,
        what: "The next step is not clear.",
        why_guests_care: "A guest who hesitates rarely comes back.",
        action_this_month: "Put the price and the next step in one place.",
      },
      {
        pillar: third,
        what: "Nobody owns the detail.",
        why_guests_care: "Small gaps are remembered longer than good intentions.",
        action_this_month: "Name one person for each item.",
      },
    ],
    impact_summary: "Of 100 simulated guests, some never heard of the business.",
    next_step_text: "A full assessment looks at the same eight areas in person.",
  };
}

describe("validateNarrative", () => {
  it("accepts a clean narrative", () => {
    expect(validateNarrative(validNarrative(), payload).ok).toBe(true);
  });

  it("rejects a schema failure", () => {
    const result = validateNarrative({ headline: "Only a headline" }, payload);
    expect(result.ok).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("rejects an invented number", () => {
    const narrative = validNarrative();
    narrative.headline = "A score of 16 out of 32, with a 47 percent lift.";
    const result = validateNarrative(narrative, payload);
    expect(result.ok).toBe(false);
    expect(result.errors.join(" ")).toContain("invented number: 47");
  });

  it("rejects a banned phrase", () => {
    const narrative = validNarrative();
    narrative.impact_summary = "This will guarantee more bookings.";
    const result = validateNarrative(narrative, payload);
    expect(result.ok).toBe(false);
    expect(result.errors.join(" ")).toContain("banned phrase: guarantee");
  });

  it("rejects the wrong burning-issue order", () => {
    const narrative = validNarrative();
    narrative.burning_issues.reverse();
    const result = validateNarrative(narrative, payload);
    expect(result.ok).toBe(false);
    expect(result.errors.join(" ")).toContain("three weakest pillars");
  });

  it("rejects an overlong guest reason", () => {
    const narrative = validNarrative();
    narrative.guest_reasons.international_visitor = Array.from({ length: 60 }, () => "word").join(" ");
    const result = validateNarrative(narrative, payload);
    expect(result.ok).toBe(false);
    expect(result.errors.join(" ")).toContain("guest reason too long");
  });

  it("rejects a forbidden business name", () => {
    const narrative = validNarrative();
    narrative.next_step_text = "A comparison with the Hilton would help.";
    const result = validateNarrative(narrative, payload);
    expect(result.ok).toBe(false);
    expect(result.errors.join(" ")).toContain("forbidden business name");
  });
});
